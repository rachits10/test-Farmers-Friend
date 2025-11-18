# Quick Start Guide

## Installation & Running

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run development server:**
   ```bash
   npm run dev
   ```

3. **Open in browser:**
   ```
   http://localhost:3000
   ```

## Example Coordinates to Try

- **Mumbai, India**: 19.07, 72.88
- **New York, USA**: 40.71, -74.00
- **London, UK**: 51.51, -0.13
- **São Paulo, Brazil**: -23.55, -46.63
- **Nairobi, Kenya**: -1.29, 36.82
- **Sydney, Australia**: -33.87, 151.21

## Workflow

1. Start at landing page
2. Click "Start Farm Assessment"
3. Fill in farm details (use example coordinates above)
4. Submit to get recommendations
5. View crop suggestions and weather forecast

## Testing Different Scenarios

Try these combinations to see different recommendations:

**High Risk Scenario:**
- Latitude: 25.0, Longitude: 55.0 (Desert climate)
- Soil: Sandy
- Equipment: Manual tools only
- Budget: Low
- Risk Tolerance: Low

**Low Risk Scenario:**
- Latitude: 52.5, Longitude: 13.4 (Temperate climate)
- Soil: Loam
- Equipment: All selected
- Budget: High
- Risk Tolerance: High

**Moderate Scenario:**
- Latitude: 19.07, Longitude: 72.88 (Tropical)
- Soil: Clay
- Equipment: Tractor, Irrigation
- Budget: Medium
- Risk Tolerance: Medium
