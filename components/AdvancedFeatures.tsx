'use client'

import React, { useState } from 'react'

interface AdvancedFeaturesProps {
  onFilterApply: (filter: string) => void
  onBatchMode: () => void
}

export default function AdvancedFeatures({ onFilterApply, onBatchMode }: AdvancedFeaturesProps) {
  const [activeFilter, setActiveFilter] = useState('')

  const filters = [
    { id: 'none', name: '原图', icon: '🔄' },
    { id: 'grayscale', name: '黑白', icon: '⚫' },
    { id: 'sepia', name: '怀旧', icon: '🟫' },
    { id: 'vintage', name: '复古', icon: '📸' },
    { id: 'bright', name: '增亮', icon: '☀️' },
    { id: 'dark', name: '变暗', icon: '🌙' },
    { id: 'warm', name: '暖色', icon: '🔥' },
    { id: 'cool', name: '冷色', icon: '❄️' },
    { id: 'invert', name: '反色', icon: '🔄' },
    { id: 'blur', name: '模糊', icon: '🌫️' },
    { id: 'sharpen', name: '锐化', icon: '🔪' },
    { id: 'contrast', name: '对比', icon: '📊' }
  ]

  const handleFilterClick = (filter: string) => {
    setActiveFilter(filter)
    onFilterApply(filter)
  }

  return (
    <div className="space-y-3">
      {/* 滤镜选择 */}
      <div>
        <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          滤镜效果
        </h4>
        <select
          value={activeFilter}
          onChange={(e) => handleFilterClick(e.target.value)}
          className="w-full p-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
        >
          {filters.map((filter) => (
            <option key={filter.id} value={filter.id}>
              {filter.icon} {filter.name}
            </option>
          ))}
        </select>
      </div>

      {/* 常用滤镜快捷按钮 */}
      <div>
        <div className="grid grid-cols-4 gap-1">
          {filters.slice(0, 8).map((filter) => (
            <button
              key={filter.id}
              onClick={() => handleFilterClick(filter.id)}
              className={`p-1 rounded text-xs transition-all ${
                activeFilter === filter.id
                  ? 'bg-violet-500 text-white scale-105'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
              title={filter.name}
            >
              <div className="flex flex-col items-center">
                <span className="text-sm">{filter.icon}</span>
                <span className="text-xs leading-none">{filter.name}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* 使用提示 */}
      <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-2">
        <p className="text-xs text-blue-700 dark:text-blue-300">
          💡 选择滤镜后点击"立即处理"查看效果
        </p>
      </div>
    </div>
  )
}