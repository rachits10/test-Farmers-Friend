'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import type { Recommendation, FarmData } from '@/types'

export default function Results() {
  const router = useRouter()
  const [recommendation, setRecommendation] = useState<Recommendation | null>(null)
  const [farmData, setFarmData] = useState<FarmData | null>(null)
  const [alternativeCropCategory, setAlternativeCropCategory] = useState<string>('')
  const [alternativeRiskTolerance, setAlternativeRiskTolerance] = useState<string>('')

  useEffect(() => {
    // Load data from sessionStorage
    const storedRecommendation = sessionStorage.getItem('recommendation')
    const storedFarmData = sessionStorage.getItem('farmData')

    if (!storedRecommendation || !storedFarmData) {
      router.push('/assessment')
      return
    }

    const rec = JSON.parse(storedRecommendation)
    const farm = JSON.parse(storedFarmData)
    
    setRecommendation(rec)
    setFarmData(farm)
    setAlternativeCropCategory(farm.preferredCropCategory)
    setAlternativeRiskTolerance(farm.riskTolerance)
  }, [router])

  if (!recommendation || !farmData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-farm-green"></div>
      </div>
    )
  }

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'Low':
        return 'bg-risk-low text-white'
      case 'Medium':
        return 'bg-risk-medium text-white'
      case 'High':
        return 'bg-risk-high text-white'
      default:
        return 'bg-gray-500 text-white'
    }
  }

  const getRiskIcon = (risk: string) => {
    switch (risk) {
      case 'Low':
        return (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        )
      case 'Medium':
        return (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        )
      case 'High':
        return (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        )
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 dark:from-slate-900 dark:to-slate-800 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
              Your Climate-Smart Recommendations
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Based on real-time weather data for {farmData.farmName}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Recommendations */}
            <div className="lg:col-span-2 space-y-6">
              {/* Recommended Crops Card */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                  <svg className="w-8 h-8 mr-3 text-farm-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                  </svg>
                  Recommended Crops
                </h2>
                <div className="flex flex-wrap gap-3 mb-6">
                  {recommendation.recommendedCrops.map((crop) => (
                    <span
                      key={crop}
                      className="px-4 py-2 bg-farm-green text-white rounded-full font-semibold text-lg"
                    >
                      {crop}
                    </span>
                  ))}
                </div>

                {/* Risk Level Badge */}
                <div className="mb-6">
                  <div className="flex items-center space-x-3">
                    <span className="text-gray-700 dark:text-gray-300 font-medium">Risk Level:</span>
                    <span className={`flex items-center space-x-2 px-4 py-2 rounded-full font-bold ${getRiskColor(recommendation.riskLevel)}`}>
                      {getRiskIcon(recommendation.riskLevel)}
                      <span>{recommendation.riskLevel}</span>
                    </span>
                  </div>
                </div>

                {/* Explanation */}
                <div className="bg-blue-50 dark:bg-slate-700 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Why These Recommendations?</h3>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    {recommendation.recommendationExplanation}
                  </p>
                </div>
              </div>

              {/* Weather Summary Card */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                  <svg className="w-8 h-8 mr-3 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                  </svg>
                  7-Day Weather Forecast
                </h2>
                
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg p-4">
                    <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Avg. Max Temperature</div>
                    <div className="text-3xl font-bold text-orange-600 dark:text-orange-400">
                      {recommendation.weatherSummary.avgMaxTemp}°C
                    </div>
                  </div>
                  <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
                    <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Precipitation</div>
                    <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                      {recommendation.weatherSummary.totalPrecip}mm
                    </div>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b dark:border-gray-700">
                        <th className="text-left py-3 px-2 text-gray-700 dark:text-gray-300 font-semibold">Date</th>
                        <th className="text-right py-3 px-2 text-gray-700 dark:text-gray-300 font-semibold">Max (°C)</th>
                        <th className="text-right py-3 px-2 text-gray-700 dark:text-gray-300 font-semibold">Min (°C)</th>
                        <th className="text-right py-3 px-2 text-gray-700 dark:text-gray-300 font-semibold">Rain (mm)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recommendation.weatherSummary.daily.map((day, index) => (
                        <tr key={index} className="border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-slate-700">
                          <td className="py-3 px-2 text-gray-900 dark:text-white">
                            {new Date(day.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                          </td>
                          <td className="text-right py-3 px-2 text-orange-600 dark:text-orange-400 font-semibold">
                            {day.maxTemp.toFixed(1)}
                          </td>
                          <td className="text-right py-3 px-2 text-blue-600 dark:text-blue-400 font-semibold">
                            {day.minTemp.toFixed(1)}
                          </td>
                          <td className="text-right py-3 px-2 text-gray-900 dark:text-white">
                            {day.precip.toFixed(1)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              {/* Farm Details */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Farm Details</h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <span className="text-gray-600 dark:text-gray-400">Farm Name:</span>
                    <p className="font-semibold text-gray-900 dark:text-white">{farmData.farmName}</p>
                  </div>
                  <div>
                    <span className="text-gray-600 dark:text-gray-400">Location:</span>
                    <p className="font-semibold text-gray-900 dark:text-white">
                      {farmData.latitude.toFixed(2)}°, {farmData.longitude.toFixed(2)}°
                    </p>
                  </div>
                  <div>
                    <span className="text-gray-600 dark:text-gray-400">Size:</span>
                    <p className="font-semibold text-gray-900 dark:text-white">{farmData.farmSize} hectares</p>
                  </div>
                  <div>
                    <span className="text-gray-600 dark:text-gray-400">Soil Type:</span>
                    <p className="font-semibold text-gray-900 dark:text-white">{farmData.soilType}</p>
                  </div>
                  <div>
                    <span className="text-gray-600 dark:text-gray-400">Budget:</span>
                    <p className="font-semibold text-gray-900 dark:text-white">{farmData.budget}</p>
                  </div>
                  <div>
                    <span className="text-gray-600 dark:text-gray-400">Risk Tolerance:</span>
                    <p className="font-semibold text-gray-900 dark:text-white">{farmData.riskTolerance}</p>
                  </div>
                </div>
              </div>

              {/* Quick Tips */}
              <div className="bg-gradient-to-br from-green-100 to-blue-100 dark:from-green-900/30 dark:to-blue-900/30 rounded-2xl shadow-xl p-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                  <svg className="w-6 h-6 mr-2 text-farm-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                  Next Steps
                </h3>
                <ul className="space-y-3 text-sm text-gray-700 dark:text-gray-300">
                  <li className="flex items-start">
                    <span className="text-farm-green mr-2">•</span>
                    <span>Monitor weather updates regularly during the planting season</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-farm-green mr-2">•</span>
                    <span>Consult with local agricultural extension services</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-farm-green mr-2">•</span>
                    <span>Consider crop insurance for high-risk conditions</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-farm-green mr-2">•</span>
                    <span>Prepare soil and equipment based on recommendations</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-farm-green mr-2">•</span>
                    <span>Diversify crops to spread risk across different varieties</span>
                  </li>
                </ul>
              </div>

              {/* Actions */}
              <div className="space-y-3">
                <Link
                  href="/assessment"
                  className="block w-full text-center bg-farm-green hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg shadow-lg transform transition hover:scale-105"
                >
                  New Assessment
                </Link>
                <Link
                  href="/"
                  className="block w-full text-center bg-gray-200 hover:bg-gray-300 dark:bg-slate-700 dark:hover:bg-slate-600 text-gray-900 dark:text-white font-bold py-3 px-6 rounded-lg shadow transform transition hover:scale-105"
                >
                  Back to Home
                </Link>
              </div>
            </div>
          </div>

          {/* Data Source Attribution */}
          <div className="mt-8 text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Weather data provided by <a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer" className="text-farm-green hover:underline">Open-Meteo API</a>
              {' '}&middot;{' '}
              Academic prototype for sustainability research
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
