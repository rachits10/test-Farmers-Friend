'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import type { FarmData } from '@/types'

export default function Assessment() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  
  const [formData, setFormData] = useState<FarmData>({
    farmName: '',
    latitude: 0,
    longitude: 0,
    farmSize: 0,
    soilType: 'Loam',
    equipment: [],
    budget: 'Medium',
    preferredCropCategory: 'No preference',
    riskTolerance: 'Medium',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    // Validation
    if (!formData.farmName) {
      setError('Please enter your farm name')
      return
    }
    if (formData.latitude < -90 || formData.latitude > 90) {
      setError('Latitude must be between -90 and 90')
      return
    }
    if (formData.longitude < -180 || formData.longitude > 180) {
      setError('Longitude must be between -180 and 180')
      return
    }
    if (formData.farmSize <= 0) {
      setError('Farm size must be greater than 0')
      return
    }

    setLoading(true)

    try {
      const response = await fetch('/api/recommendation', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to get recommendations')
      }

      // Store the result and farm data in sessionStorage
      sessionStorage.setItem('farmData', JSON.stringify(formData))
      sessionStorage.setItem('recommendation', JSON.stringify(data))
      
      router.push('/results')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  const handleEquipmentChange = (equipment: string) => {
    setFormData(prev => ({
      ...prev,
      equipment: prev.equipment.includes(equipment)
        ? prev.equipment.filter(e => e !== equipment)
        : [...prev.equipment, equipment]
    }))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 dark:from-slate-900 dark:to-slate-800 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
              Farm Assessment
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Tell us about your farm to get personalized recommendations
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8">
            {error && (
              <div className="mb-6 p-4 bg-red-100 dark:bg-red-900/30 border border-red-400 text-red-700 dark:text-red-400 rounded-lg">
                {error}
              </div>
            )}

            <div className="space-y-6">
              {/* Farm Name */}
              <div>
                <label htmlFor="farmName" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Farm Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="farmName"
                  required
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-farm-green focus:border-transparent dark:bg-slate-700 dark:text-white"
                  value={formData.farmName}
                  onChange={(e) => setFormData({ ...formData, farmName: e.target.value })}
                />
              </div>

              {/* Location */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="latitude" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Latitude <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    id="latitude"
                    required
                    step="any"
                    placeholder="e.g. 19.07"
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-farm-green focus:border-transparent dark:bg-slate-700 dark:text-white"
                    value={formData.latitude || ''}
                    onChange={(e) => setFormData({ ...formData, latitude: parseFloat(e.target.value) || 0 })}
                  />
                </div>
                <div>
                  <label htmlFor="longitude" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Longitude <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    id="longitude"
                    required
                    step="any"
                    placeholder="e.g. 72.88"
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-farm-green focus:border-transparent dark:bg-slate-700 dark:text-white"
                    value={formData.longitude || ''}
                    onChange={(e) => setFormData({ ...formData, longitude: parseFloat(e.target.value) || 0 })}
                  />
                </div>
              </div>

              {/* Farm Size */}
              <div>
                <label htmlFor="farmSize" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Farm Size (hectares) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  id="farmSize"
                  required
                  min="0.1"
                  step="0.1"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-farm-green focus:border-transparent dark:bg-slate-700 dark:text-white"
                  value={formData.farmSize || ''}
                  onChange={(e) => setFormData({ ...formData, farmSize: parseFloat(e.target.value) || 0 })}
                />
              </div>

              {/* Soil Type */}
              <div>
                <label htmlFor="soilType" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Soil Type <span className="text-red-500">*</span>
                </label>
                <select
                  id="soilType"
                  required
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-farm-green focus:border-transparent dark:bg-slate-700 dark:text-white"
                  value={formData.soilType}
                  onChange={(e) => setFormData({ ...formData, soilType: e.target.value as FarmData['soilType'] })}
                >
                  <option value="Sandy">Sandy</option>
                  <option value="Clay">Clay</option>
                  <option value="Loam">Loam</option>
                  <option value="Silt">Silt</option>
                  <option value="Peaty">Peaty</option>
                </select>
              </div>

              {/* Equipment */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Available Equipment
                </label>
                <div className="space-y-2">
                  {['Tractor', 'Irrigation system', 'Sprayer', 'Manual tools', 'Other'].map((eq) => (
                    <label key={eq} className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        checked={formData.equipment.includes(eq)}
                        onChange={() => handleEquipmentChange(eq)}
                        className="w-4 h-4 text-farm-green border-gray-300 rounded focus:ring-farm-green"
                      />
                      <span className="text-gray-700 dark:text-gray-300">{eq}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Budget */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Budget for this season <span className="text-red-500">*</span>
                </label>
                <div className="space-y-2">
                  {['Low', 'Medium', 'High'].map((b) => (
                    <label key={b} className="flex items-center space-x-2">
                      <input
                        type="radio"
                        name="budget"
                        value={b}
                        checked={formData.budget === b}
                        onChange={(e) => setFormData({ ...formData, budget: e.target.value as FarmData['budget'] })}
                        className="w-4 h-4 text-farm-green border-gray-300 focus:ring-farm-green"
                      />
                      <span className="text-gray-700 dark:text-gray-300">{b}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Preferred Crop Category */}
              <div>
                <label htmlFor="preferredCropCategory" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Preferred Crop Category <span className="text-red-500">*</span>
                </label>
                <select
                  id="preferredCropCategory"
                  required
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-farm-green focus:border-transparent dark:bg-slate-700 dark:text-white"
                  value={formData.preferredCropCategory}
                  onChange={(e) => setFormData({ ...formData, preferredCropCategory: e.target.value as FarmData['preferredCropCategory'] })}
                >
                  <option value="No preference">No preference</option>
                  <option value="Cereals">Cereals</option>
                  <option value="Legumes">Legumes</option>
                  <option value="Vegetables">Vegetables</option>
                  <option value="Cash crops">Cash crops</option>
                </select>
              </div>

              {/* Risk Tolerance */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Risk Tolerance <span className="text-red-500">*</span>
                </label>
                <div className="space-y-2">
                  {['Low', 'Medium', 'High'].map((r) => (
                    <label key={r} className="flex items-center space-x-2">
                      <input
                        type="radio"
                        name="riskTolerance"
                        value={r}
                        checked={formData.riskTolerance === r}
                        onChange={(e) => setFormData({ ...formData, riskTolerance: e.target.value as FarmData['riskTolerance'] })}
                        className="w-4 h-4 text-farm-green border-gray-300 focus:ring-farm-green"
                      />
                      <span className="text-gray-700 dark:text-gray-300">{r}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="mt-8">
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-farm-green hover:bg-green-600 disabled:bg-gray-400 text-white font-bold py-4 px-8 rounded-lg shadow-lg transform transition hover:scale-105 disabled:hover:scale-100 focus:outline-none focus:ring-4 focus:ring-green-300"
              >
                {loading ? (
                  <span className="flex items-center justify-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Analyzing...
                  </span>
                ) : (
                  'Get Climate-Smart Recommendations'
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
