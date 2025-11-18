'use client'

import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 dark:from-slate-900 dark:to-slate-800">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <div className="inline-block mb-6">
              <div className="flex items-center justify-center w-20 h-20 bg-farm-green rounded-full mb-4 mx-auto">
                <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-4">
              Farmers Friend
            </h1>
            <h2 className="text-2xl md:text-3xl font-semibold text-farm-green mb-6">
              Climate-Smart Crop Planner
            </h2>
            <p className="text-xl text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
              Prototype decision tool helping farmers navigate climate risk using AI-style rules and real weather data.
            </p>
          </div>

          {/* Features */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8 md:p-12 mb-8">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">How It Works</h3>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 bg-farm-green text-white rounded-full flex items-center justify-center font-bold">
                  1
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                    Enter your farm details
                  </h4>
                  <p className="text-gray-600 dark:text-gray-400">
                    Provide information about your farm location, soil type, equipment, and preferences
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 bg-farm-green text-white rounded-full flex items-center justify-center font-bold">
                  2
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                    We pull real 7-day weather forecast
                  </h4>
                  <p className="text-gray-600 dark:text-gray-400">
                    Using your coordinates, we fetch live weather data to understand upcoming conditions
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 bg-farm-green text-white rounded-full flex items-center justify-center font-bold">
                  3
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                    Get crop and risk recommendations
                  </h4>
                  <p className="text-gray-600 dark:text-gray-400">
                    Receive tailored crop suggestions with climate risk assessment based on current data
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <div className="text-center">
            <Link 
              href="/assessment"
              className="inline-block bg-farm-green hover:bg-green-600 text-white text-xl font-bold py-4 px-12 rounded-full shadow-lg transform transition hover:scale-105 focus:outline-none focus:ring-4 focus:ring-green-300"
            >
              Start Farm Assessment
            </Link>
          </div>

          {/* Disclaimer */}
          <div className="mt-12 text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              <strong>Academic Prototype</strong> – For MBA sustainability project demonstration purposes.
              <br />
              Recommendations are based on simplified rules and should not replace professional agricultural advice.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
