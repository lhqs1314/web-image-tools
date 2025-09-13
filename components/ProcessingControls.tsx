'use client'

import React from 'react'
import { ProcessingOptions } from '@/types/image'

interface ProcessingControlsProps {
  options: ProcessingOptions
  onOptionsChange: (options: ProcessingOptions) => void
  onProcess: () => void
  isProcessing: boolean
}

export default function ProcessingControls({ 
  options, 
  onOptionsChange, 
  onProcess, 
  isProcessing 
}: ProcessingControlsProps) {
  
  const updateOption = (key: keyof ProcessingOptions, value: any) => {
    onOptionsChange({ ...options, [key]: value })
  }

  const formatOptions = [
    { value: 'jpeg', label: 'JPEG' },
    { value: 'png', label: 'PNG' },
    { value: 'webp', label: 'WebP' },
    { value: 'avif', label: 'AVIF' }
  ]

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Output Format
        </label>
        <div className="grid grid-cols-2 gap-2">
          {formatOptions.map((format) => (
            <button
              key={format.value}
              onClick={() => updateOption('format', format.value)}
              className={`p-2 text-sm rounded-lg border transition-colors ${
                options.format === format.value
                  ? 'bg-violet-500 text-white border-violet-500'
                  : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600 hover:border-violet-400'
              }`}
            >
              {format.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Quality: {options.quality}%
        </label>
        <input
          type="range"
          min="1"
          max="100"
          value={options.quality}
          onChange={(e) => updateOption('quality', parseInt(e.target.value))}
          className="w-full h-2 bg-gray-200 dark:bg-gray-600 rounded-lg appearance-none cursor-pointer slider"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Width (px)
          </label>
          <input
            type="number"
            value={options.width || ''}
            onChange={(e) => updateOption('width', parseInt(e.target.value) || 0)}
            className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
            placeholder="Auto"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Height (px)
          </label>
          <input
            type="number"
            value={options.height || ''}
            onChange={(e) => updateOption('height', parseInt(e.target.value) || 0)}
            className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
            placeholder="Auto"
          />
        </div>
      </div>

      <div>
        <label className="flex items-center space-x-2">
          <input
            type="checkbox"
            checked={options.maintainAspectRatio}
            onChange={(e) => updateOption('maintainAspectRatio', e.target.checked)}
            className="w-4 h-4 text-violet-600 bg-gray-100 border-gray-300 rounded focus:ring-violet-500 dark:focus:ring-violet-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
          />
          <span className="text-sm text-gray-700 dark:text-gray-300">Maintain aspect ratio</span>
        </label>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Rotation: {options.rotation}°
        </label>
        <input
          type="range"
          min="0"
          max="360"
          step="90"
          value={options.rotation}
          onChange={(e) => updateOption('rotation', parseInt(e.target.value))}
          className="w-full h-2 bg-gray-200 dark:bg-gray-600 rounded-lg appearance-none cursor-pointer slider"
        />
        <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
          <span>0°</span>
          <span>90°</span>
          <span>180°</span>
          <span>270°</span>
          <span>360°</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <label className="flex items-center space-x-2">
          <input
            type="checkbox"
            checked={options.flipHorizontal}
            onChange={(e) => updateOption('flipHorizontal', e.target.checked)}
            className="w-4 h-4 text-violet-600 bg-gray-100 border-gray-300 rounded focus:ring-violet-500 dark:focus:ring-violet-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
          />
          <span className="text-sm text-gray-700 dark:text-gray-300">Flip H</span>
        </label>
        <label className="flex items-center space-x-2">
          <input
            type="checkbox"
            checked={options.flipVertical}
            onChange={(e) => updateOption('flipVertical', e.target.checked)}
            className="w-4 h-4 text-violet-600 bg-gray-100 border-gray-300 rounded focus:ring-violet-500 dark:focus:ring-violet-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
          />
          <span className="text-sm text-gray-700 dark:text-gray-300">Flip V</span>
        </label>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Max File Size (KB)
        </label>
        <input
          type="number"
          value={options.maxFileSize || ''}
          onChange={(e) => updateOption('maxFileSize', parseInt(e.target.value) || 0)}
          className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
          placeholder="No limit"
        />
      </div>

      <button
        onClick={onProcess}
        disabled={isProcessing}
        className="w-full py-3 px-4 bg-gradient-to-r from-violet-500 to-cyan-500 text-white font-medium rounded-lg hover:from-violet-600 hover:to-cyan-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98]"
      >
        {isProcessing ? (
          <div className="flex items-center justify-center space-x-2">
            <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full"></div>
            <span>Processing...</span>
          </div>
        ) : (
          'Process Image'
        )}
      </button>
    </div>
  )
}