export interface FarmData {
  farmName: string;
  latitude: number;
  longitude: number;
  farmSize: number;
  soilType: 'Sandy' | 'Clay' | 'Loam' | 'Silt' | 'Peaty';
  equipment: string[];
  budget: 'Low' | 'Medium' | 'High';
  preferredCropCategory: 'No preference' | 'Cereals' | 'Legumes' | 'Vegetables' | 'Cash crops';
  riskTolerance: 'Low' | 'Medium' | 'High';
}

export interface DailyWeather {
  date: string;
  maxTemp: number;
  minTemp: number;
  precip: number;
}

export interface WeatherSummary {
  avgMaxTemp: number;
  totalPrecip: number;
  daily: DailyWeather[];
}

export interface Recommendation {
  recommendedCrops: string[];
  riskLevel: 'Low' | 'Medium' | 'High';
  recommendationExplanation: string;
  weatherSummary: WeatherSummary;
}
