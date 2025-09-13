'use client'

import React, { useState } from 'react'

interface AdvancedFeaturesProps {
  onFilterApply: (filter: string) => void
  onBatchMode: () => void
}

export default function AdvancedFeatures({ onFilterApply, onBatchMode }: AdvancedFeaturesProps) {
  const [activeFilter, setActiveFilter] = useState('')

  const filters = [
    { id: 'none', name: 'Original', icon: '🔄' },
    { id: 'grayscale', name: 'Grayscale', icon: '⚫' },
    { id: 'sepia', name: 'Sepia', icon: '🟫' },
    { id: 'vintage', name: 'Vintage', icon: '📸' },
    { id: 'blur', name: 'Blur', icon: '🌫️' },
    { id: 'sharpen', name: 'Sharpen', icon: '🔪' },
    { id: 'invert', name: 'Invert', icon: '🔄' },
    { id: 'bright', name: 'Brighten', icon: '☀️' }
  ]

  const handleFilterClick = (filter: string) => {
    setActiveFilter(filter)
    onFilterApply(filter)
  }

  return (
    <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-xl p-6 mt-6">
      <h3 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">
        Advanced Features ✨
      </h3>
      
      <div className="space-y-6">
        <div>
          <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
            Quick Filters
          </h4>
          <div className="grid grid-cols-2 gap-2">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => handleFilterClick(filter.id)}
                className={`p-3 rounded-lg text-sm font-medium transition-all duration-200 transform hover:scale-105 ${
                  activeFilter === filter.id
                    ? 'bg-gradient-to-r from-violet-500 to-cyan-500 text-white shadow-lg'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
              >
                <div className="flex items-center justify-center space-x-2">
                  <span className="text-lg">{filter.icon}</span>
                  <span>{filter.name}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="border-t border-gray-200 dark:border-gray-600 pt-4">
          <button
            onClick={onBatchMode}
            className="w-full p-3 bg-gradient-to-r from-orange-500 to-pink-500 text-white font-medium rounded-lg hover:from-orange-600 hover:to-pink-600 transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98]"
          >
            <div className="flex items-center justify-center space-x-2">
              <span className="text-lg">⚡</span>
              <span>Batch Processing Mode</span>
            </div>
          </button>
        </div>

        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-lg p-4">
          <h4 className="text-sm font-semibold text-blue-800 dark:text-blue-200 mb-2">
            💡 Pro Tips
          </h4>
          <ul className="text-xs text-blue-700 dark:text-blue-300 space-y-1">
            <li>• Use WebP format for best compression</li>
            <li>• Keep quality above 70% for photos</li>
            <li>• PNG is best for graphics with transparency</li>
            <li>• Batch mode allows processing multiple images</li>
          </ul>
        </div>
      </div>
    </div>
  )
}