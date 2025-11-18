# Farmers Friend – Climate-Smart Crop Planner

An academic prototype web application for an MBA sustainability project. This app helps farmers make informed decisions about crop selection by combining farm data with real-time weather forecasts.

## Features

- **Farm Assessment Form**: Collect detailed information about the farm including location, soil type, equipment, and preferences
- **Real-Time Weather Data**: Fetches 7-day weather forecasts using the Open-Meteo API
- **Climate-Smart Recommendations**: Rule-based engine that suggests appropriate crops based on weather conditions, soil type, and farm capabilities
- **Risk Assessment**: Provides risk level analysis (Low, Medium, High) based on climate conditions
- **Interactive Dashboard**: Clean, responsive UI showing recommendations and weather forecasts

## Technology Stack

- **Frontend**: React with Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Backend**: Next.js API Routes
- **Weather Data**: Open-Meteo API (free, no authentication required)

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm or yarn

### Installation

1. Clone or extract the project:
```bash
cd farmers-friend
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:3000
```

## Usage

1. **Landing Page**: Start by clicking "Start Farm Assessment"
2. **Assessment Form**: Fill in your farm details including:
   - Farm name and location (latitude/longitude)
   - Farm size and soil type
   - Available equipment
   - Budget and risk tolerance
   - Preferred crop category
3. **Submit**: Click "Get Climate-Smart Recommendations"
4. **Results**: View your personalized crop recommendations with:
   - Recommended crops based on climate and farm conditions
   - Risk level assessment
   - Detailed explanation
   - 7-day weather forecast
   - Next steps and tips

## Project Structure

```
farmers-friend/
├── app/
│   ├── api/
│   │   └── recommendation/
│   │       └── route.ts          # Backend API endpoint
│   ├── assessment/
│   │   └── page.tsx               # Farm assessment form
│   ├── results/
│   │   └── page.tsx               # Results dashboard
│   ├── globals.css                # Global styles
│   ├── layout.tsx                 # Root layout
│   └── page.tsx                   # Landing page
├── types/
│   └── index.ts                   # TypeScript type definitions
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── README.md
```

## API Endpoints

### POST /api/recommendation

Accepts farm data and returns crop recommendations with weather data.

**Request Body:**
```json
{
  "farmName": "Green Valley Farm",
  "latitude": 19.07,
  "longitude": 72.88,
  "farmSize": 5,
  "soilType": "Loam",
  "equipment": ["Tractor", "Irrigation system"],
  "budget": "Medium",
  "preferredCropCategory": "Cereals",
  "riskTolerance": "Medium"
}
```

**Response:**
```json
{
  "recommendedCrops": ["Maize", "Wheat"],
  "riskLevel": "Low",
  "recommendationExplanation": "...",
  "weatherSummary": {
    "avgMaxTemp": 28.5,
    "totalPrecip": 35.2,
    "daily": [...]
  }
}
```

## Recommendation Logic

The app uses a rules-based engine that considers:

1. **Climate Conditions**:
   - Temperature ranges (hot, warm, cool)
   - Precipitation levels (very dry, dry, moderate, wet, very wet)

2. **Soil Type**:
   - Sandy: Good drainage, poor water retention
   - Clay: Poor drainage, good water retention
   - Loam: Balanced, suitable for most crops
   - Silt: Good fertility, erosion risk
   - Peaty: High organic matter, good for vegetables

3. **Farm Capabilities**:
   - Available equipment (especially irrigation)
   - Budget constraints
   - Risk tolerance

4. **Crop Categories**:
   - Cereals: Maize, Wheat, Millet, Sorghum, Rice, Barley
   - Legumes: Soybean, Chickpea, Lentil, Peanut, Peas, Beans
   - Vegetables: Tomato, Onion, Cabbage, Potato, Carrot, Pepper
   - Cash crops: Cotton, Sugarcane, Sunflower, Tobacco, Coffee, Tea

## Limitations & Disclaimers

- **Academic Prototype**: This is a demonstration project for educational purposes
- **Simplified Logic**: Recommendations are based on basic rules, not advanced ML models
- **No Database**: Uses sessionStorage for temporary data persistence
- **No Authentication**: Open access for demonstration purposes
- **Professional Advice**: Recommendations should not replace consultation with agricultural experts

## Future Enhancements

- Historical weather data analysis
- Machine learning-based predictions
- User accounts and farm portfolio management
- Crop yield estimation
- Market price integration
- Pest and disease risk assessment
- Multi-language support

## Credits

- Weather data: [Open-Meteo API](https://open-meteo.com/)
- Icons: Heroicons (via Tailwind CSS)
- Framework: Next.js
- Styling: Tailwind CSS

## License

This project is created for academic purposes as part of an MBA sustainability project.

---

**Note**: Coordinate examples in the forms use Mumbai, India (19.07°N, 72.88°E) as a default reference. You can use any valid global coordinates.
