import { NextRequest, NextResponse } from 'next/server'
import type { FarmData, Recommendation, DailyWeather } from '@/types'

// Crop mappings by category
const CROP_CATEGORIES = {
  'Cereals': ['Maize', 'Wheat', 'Millet', 'Sorghum', 'Rice', 'Barley'],
  'Legumes': ['Soybean', 'Chickpea', 'Lentil', 'Peanut', 'Peas', 'Beans'],
  'Vegetables': ['Tomato', 'Onion', 'Cabbage', 'Potato', 'Carrot', 'Pepper'],
  'Cash crops': ['Cotton', 'Sugarcane', 'Sunflower', 'Tobacco', 'Coffee', 'Tea'],
}

// Drought-tolerant crops
const DROUGHT_TOLERANT = ['Millet', 'Sorghum', 'Chickpea', 'Peanut', 'Sunflower', 'Cotton']

// Flood-tolerant crops
const FLOOD_TOLERANT = ['Rice', 'Sugarcane', 'Cabbage', 'Onion']

export async function POST(request: NextRequest) {
  try {
    const farmData: FarmData = await request.json()

    // Validate required fields
    if (!farmData.farmName || !farmData.latitude || !farmData.longitude || !farmData.farmSize) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Validate coordinates
    if (farmData.latitude < -90 || farmData.latitude > 90) {
      return NextResponse.json(
        { error: 'Latitude must be between -90 and 90' },
        { status: 400 }
      )
    }

    if (farmData.longitude < -180 || farmData.longitude > 180) {
      return NextResponse.json(
        { error: 'Longitude must be between -180 and 180' },
        { status: 400 }
      )
    }

    // Fetch weather data from Open-Meteo API
    const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${farmData.latitude}&longitude=${farmData.longitude}&daily=temperature_2m_max,temperature_2m_min,precipitation_sum&forecast_days=7&timezone=auto`
    
    const weatherResponse = await fetch(weatherUrl)
    
    if (!weatherResponse.ok) {
      return NextResponse.json(
        { error: 'Failed to fetch weather data. Please check your coordinates and try again.' },
        { status: 500 }
      )
    }

    const weatherData = await weatherResponse.json()

    // Process weather data
    const daily = weatherData.daily
    const dailyWeather: DailyWeather[] = daily.time.map((date: string, index: number) => ({
      date,
      maxTemp: daily.temperature_2m_max[index],
      minTemp: daily.temperature_2m_min[index],
      precip: daily.precipitation_sum[index] || 0,
    }))

    // Calculate averages
    const avgMaxTemp = daily.temperature_2m_max.reduce((a: number, b: number) => a + b, 0) / daily.temperature_2m_max.length
    const totalPrecip = daily.precipitation_sum.reduce((a: number, b: number) => a + (b || 0), 0)

    const weatherSummary = {
      avgMaxTemp: Math.round(avgMaxTemp * 10) / 10,
      totalPrecip: Math.round(totalPrecip * 10) / 10,
      daily: dailyWeather,
    }

    // Generate recommendation using rules-based engine
    const recommendation = generateRecommendation(farmData, weatherSummary)

    return NextResponse.json(recommendation)
  } catch (error) {
    console.error('Error processing recommendation:', error)
    return NextResponse.json(
      { error: 'An error occurred while processing your request. Please try again.' },
      { status: 500 }
    )
  }
}

function generateRecommendation(
  farmData: FarmData,
  weatherSummary: { avgMaxTemp: number; totalPrecip: number; daily: DailyWeather[] }
): Recommendation {
  const { avgMaxTemp, totalPrecip } = weatherSummary
  let recommendedCrops: string[] = []
  let riskLevel: 'Low' | 'Medium' | 'High' = 'Medium'
  let explanationParts: string[] = []

  // Analyze climate conditions
  const isHot = avgMaxTemp > 32
  const isWarm = avgMaxTemp >= 24 && avgMaxTemp <= 32
  const isCool = avgMaxTemp < 24
  const isVeryDry = totalPrecip < 10
  const isDry = totalPrecip >= 10 && totalPrecip < 30
  const isModerate = totalPrecip >= 30 && totalPrecip < 50
  const isWet = totalPrecip >= 50 && totalPrecip < 100
  const isVeryWet = totalPrecip >= 100

  // Weather analysis
  explanationParts.push(
    `Over the next 7 days, your area will experience an average maximum temperature of ${weatherSummary.avgMaxTemp}°C with a total precipitation of ${weatherSummary.totalPrecip}mm.`
  )

  // Determine base risk level from climate
  if ((isHot && isVeryDry) || isVeryWet) {
    riskLevel = 'High'
  } else if ((isHot && isDry) || (isWarm && isVeryDry) || isWet) {
    riskLevel = 'Medium'
  } else {
    riskLevel = 'Low'
  }

  // Get preferred crop category
  type CropCategory = 'Cereals' | 'Legumes' | 'Vegetables' | 'Cash crops'
  const preferredCategory: CropCategory | null = farmData.preferredCropCategory === 'No preference' 
    ? null 
    : farmData.preferredCropCategory as CropCategory

  // Climate-based crop selection
  if (isHot && isVeryDry) {
    // Extreme heat and drought
    recommendedCrops = DROUGHT_TOLERANT.slice(0, 3)
    explanationParts.push(
      `Due to high temperatures and very low rainfall, we recommend drought-tolerant crops that can withstand heat stress and water scarcity.`
    )
  } else if (isHot && isDry) {
    // Hot and dry
    recommendedCrops = DROUGHT_TOLERANT.slice(0, 2)
    if (preferredCategory) {
      const categoryOptions = CROP_CATEGORIES[preferredCategory].filter(c => 
        DROUGHT_TOLERANT.includes(c)
      )
      if (categoryOptions.length > 0) {
        recommendedCrops = [...recommendedCrops, ...categoryOptions].slice(0, 3)
      }
    }
    explanationParts.push(
      `With high temperatures and limited rainfall expected, drought-resistant varieties are safer choices. Consider ensuring irrigation is available.`
    )
  } else if (isVeryWet) {
    // Very wet conditions
    recommendedCrops = FLOOD_TOLERANT.slice(0, 3)
    explanationParts.push(
      `Heavy rainfall is expected, which poses a risk of waterlogging and flooding. We recommend crops that can tolerate excess moisture or have shorter growing cycles.`
    )
    riskLevel = 'High'
  } else if (isWet) {
    // Wet conditions
    recommendedCrops = FLOOD_TOLERANT.slice(0, 2)
    if (preferredCategory) {
      const categoryOptions = CROP_CATEGORIES[preferredCategory].filter(c => 
        FLOOD_TOLERANT.includes(c)
      )
      if (categoryOptions.length > 0) {
        recommendedCrops = [...new Set([...recommendedCrops, ...categoryOptions])].slice(0, 3)
      }
    }
    explanationParts.push(
      `Significant rainfall is forecast. Choose crops that can handle wet conditions and ensure proper drainage systems are in place.`
    )
  } else if (isWarm && (isModerate || isDry)) {
    // Favorable conditions
    if (preferredCategory) {
      recommendedCrops = CROP_CATEGORIES[preferredCategory].slice(0, 3)
    } else {
      recommendedCrops = ['Maize', 'Soybean', 'Wheat']
    }
    explanationParts.push(
      `Conditions are generally favorable for crop growth with moderate temperatures and ${isModerate ? 'adequate' : 'some'} rainfall expected.`
    )
    riskLevel = 'Low'
  } else if (isCool) {
    // Cool conditions
    if (preferredCategory === 'Cereals') {
      recommendedCrops = ['Wheat', 'Barley']
    } else if (preferredCategory === 'Vegetables') {
      recommendedCrops = ['Cabbage', 'Carrot', 'Peas']
    } else {
      recommendedCrops = ['Wheat', 'Cabbage', 'Peas']
    }
    explanationParts.push(
      `Cooler temperatures are expected. Cool-season crops like wheat and certain vegetables will perform better under these conditions.`
    )
  } else {
    // Default moderate conditions
    if (preferredCategory) {
      recommendedCrops = CROP_CATEGORIES[preferredCategory].slice(0, 3)
    } else {
      recommendedCrops = ['Maize', 'Soybean', 'Tomato']
    }
    explanationParts.push(
      `Weather conditions are moderate and suitable for a variety of crops.`
    )
  }

  // Soil type considerations
  if (farmData.soilType === 'Sandy') {
    explanationParts.push(
      `Your sandy soil has good drainage but poor water retention. ${isVeryDry || isDry ? 'With low rainfall expected, irrigation will be essential.' : 'Ensure adequate irrigation and consider mulching to retain moisture.'}`
    )
    if (isVeryDry && !farmData.equipment.includes('Irrigation system')) {
      riskLevel = riskLevel === 'Low' ? 'Medium' : 'High'
    }
  } else if (farmData.soilType === 'Clay') {
    explanationParts.push(
      `Your clay soil retains water well but drains slowly. ${isWet || isVeryWet ? 'With high rainfall expected, there is a significant risk of waterlogging. Ensure proper drainage.' : 'This soil type works well for the current conditions.'}`
    )
    if (isVeryWet) {
      riskLevel = 'High'
    }
  } else if (farmData.soilType === 'Loam') {
    explanationParts.push(
      `Your loam soil is well-balanced with good drainage and water retention, making it suitable for a wide variety of crops.`
    )
  } else if (farmData.soilType === 'Silt') {
    explanationParts.push(
      `Your silt soil has good fertility and moisture retention. ${isWet || isVeryWet ? 'Be cautious of erosion with heavy rainfall expected.' : 'This is favorable for most crops.'}`
    )
  } else if (farmData.soilType === 'Peaty') {
    explanationParts.push(
      `Your peaty soil is rich in organic matter and retains moisture well. This is excellent for vegetables and certain root crops.`
    )
  }

  // Equipment considerations
  if (!farmData.equipment.includes('Irrigation system') && (isVeryDry || isDry)) {
    explanationParts.push(
      `⚠️ Without an irrigation system and with low rainfall expected, crop failure risk is elevated. Consider installing drip irrigation or focusing on highly drought-resistant varieties.`
    )
    if (riskLevel === 'Low') riskLevel = 'Medium'
    else if (riskLevel === 'Medium') riskLevel = 'High'
  }

  // Risk tolerance adjustment
  if (farmData.riskTolerance === 'Low') {
    if (riskLevel === 'Medium') {
      explanationParts.push(
        `Given your low risk tolerance, we recommend being extra cautious and possibly diversifying with multiple crop varieties.`
      )
    } else if (riskLevel === 'High') {
      explanationParts.push(
        `⚠️ With your low risk tolerance and current high-risk conditions, consider delaying planting until conditions improve or investing in risk mitigation measures like irrigation and weather insurance.`
      )
    }
  } else if (farmData.riskTolerance === 'High' && riskLevel === 'Medium') {
    explanationParts.push(
      `With your high risk tolerance, you may also consider alternative crops with higher potential returns, though they may be more sensitive to weather variations.`
    )
  }

  // Budget considerations
  if (farmData.budget === 'Low' && riskLevel === 'High') {
    explanationParts.push(
      `With a limited budget and high-risk conditions, focus on lower-cost, proven varieties and minimize input costs where possible.`
    )
  } else if (farmData.budget === 'High' && riskLevel !== 'Low') {
    explanationParts.push(
      `Your higher budget allows for investments in risk mitigation such as improved irrigation, quality seeds, and crop insurance.`
    )
  }

  // Remove duplicates from recommended crops
  recommendedCrops = [...new Set(recommendedCrops)]

  return {
    recommendedCrops,
    riskLevel,
    recommendationExplanation: explanationParts.join(' '),
    weatherSummary,
  }
}
