'use client'

import React from 'react'
import { useLanguage } from '@/contexts/LanguageContext'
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
  const { t } = useLanguage()
  
  const updateOption = (key: keyof ProcessingOptions, value: ProcessingOptions[keyof ProcessingOptions]) => {
    onOptionsChange({ ...options, [key]: value })
  }

  const formatOptions = [
    { value: 'jpeg', label: 'JPEG', desc: t.formats.jpeg },
    { value: 'png', label: 'PNG', desc: t.formats.png },
    { value: 'webp', label: 'WebP', desc: t.formats.webp },
    { value: 'avif', label: 'AVIF', desc: t.formats.avif },
    { value: 'svg', label: 'SVG', desc: t.formats.svg },
    { value: 'bmp', label: 'BMP', desc: t.formats.bmp },
    { value: 'ico', label: 'ICO', desc: t.formats.ico },
    { value: 'tiff', label: 'TIFF', desc: t.formats.tiff },
    { value: 'gif', label: 'GIF', desc: t.formats.gif }
  ]

  const quickPresets = [
    { name: t.presets.highQuality, icon: '⭐', quality: 95, maxFileSize: 0 },
    { name: t.presets.balanced, icon: '⚖️', quality: 80, maxFileSize: 0 },
    { name: t.presets.smallFile, icon: '📱', quality: 60, maxFileSize: 500 },
    { name: t.presets.maxCompress, icon: '🗜️', quality: 40, maxFileSize: 200 }
  ]

  const applyPreset = (preset: { name: string; icon: string; quality: number; maxFileSize: number }) => {
    onOptionsChange({
      ...options,
      quality: preset.quality,
      maxFileSize: preset.maxFileSize
    })
  }

  return (
    <div className="space-y-4">
      {/* 快速预设 - 横向排列 */}
      <div>
        <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          {t.quickPresets}
        </h4>
        <div className="grid grid-cols-2 gap-1">
          {quickPresets.map((preset, index) => (
            <button
              key={index}
              onClick={() => applyPreset(preset)}
              className="p-2 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-700 hover:bg-blue-100 dark:hover:bg-blue-800/30 transition-all text-xs"
            >
              <div className="text-center">
                <div className="text-sm mb-1">{preset.icon}</div>
                <div className="font-medium text-blue-800 dark:text-blue-200">{preset.name}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* 格式选择 */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          {t.format}
        </label>
        <select
          value={options.format}
          onChange={(e) => updateOption('format', e.target.value)}
          className="w-full p-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
        >
          {formatOptions.map((format) => (
            <option key={format.value} value={format.value}>
              {format.label} - {format.desc}
            </option>
          ))}
        </select>
      </div>

      {/* 质量调节 */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          {t.quality}: {options.quality}%
          <span className="text-xs text-green-600 dark:text-green-400 ml-2">
            {t.allFormatsSupported}
          </span>
        </label>
        <input
          type="range"
          min="10"
          max="100"
          value={options.quality}
          onChange={(e) => updateOption('quality', parseInt(e.target.value))}
          className="w-full h-2 bg-gray-200 dark:bg-gray-600 rounded-lg appearance-none cursor-pointer slider"
        />
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
          {t.smartCompressionNote}
        </p>
      </div>

      {/* 处理按钮 - 放在高级设置之前，确保始终可见 */}
      <button
        onClick={onProcess}
        disabled={isProcessing}
        className="w-full py-3 px-4 bg-gradient-to-r from-violet-500 to-cyan-500 text-white font-semibold rounded-xl hover:from-violet-600 hover:to-cyan-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98]"
      >
        {isProcessing ? (
          <div className="flex items-center justify-center space-x-2">
            <div className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full"></div>
            <span>{t.processingInProgress}</span>
          </div>
        ) : (
          <div className="flex items-center justify-center space-x-2">
            <span>🚀</span>
            <span>{t.processNow}</span>
          </div>
        )}
      </button>

      {/* 高级设置 - 折叠显示 */}
      <details className="bg-gray-50 dark:bg-gray-700/30 rounded-lg">
        <summary className="p-2 cursor-pointer text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600/30 rounded-lg">
          {t.advancedSettings}
        </summary>
        <div className="p-3 space-y-3 text-sm">
          {/* 尺寸设置 */}
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">{t.width}</label>
              <input
                type="number"
                value={options.width || ''}
                onChange={(e) => updateOption('width', parseInt(e.target.value) || 0)}
                className="w-full p-1 text-xs border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                placeholder={t.auto}
              />
            </div>
            <div>
              <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">{t.height}</label>
              <input
                type="number"
                value={options.height || ''}
                onChange={(e) => updateOption('height', parseInt(e.target.value) || 0)}
                className="w-full p-1 text-xs border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                placeholder={t.auto}
              />
            </div>
          </div>

          {/* 变换选项 */}
          <div className="space-y-2">
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={options.maintainAspectRatio}
                onChange={(e) => updateOption('maintainAspectRatio', e.target.checked)}
                className="w-3 h-3 text-violet-600 rounded"
              />
              <span className="text-xs text-gray-700 dark:text-gray-300">{t.maintainAspectRatio}</span>
            </label>
            
            <div className="flex space-x-3">
              <label className="flex items-center space-x-1">
                <input
                  type="checkbox"
                  checked={options.flipHorizontal}
                  onChange={(e) => updateOption('flipHorizontal', e.target.checked)}
                  className="w-3 h-3 text-violet-600 rounded"
                />
                <span className="text-xs text-gray-700 dark:text-gray-300">{t.flipHorizontal}</span>
              </label>
              <label className="flex items-center space-x-1">
                <input
                  type="checkbox"
                  checked={options.flipVertical}
                  onChange={(e) => updateOption('flipVertical', e.target.checked)}
                  className="w-3 h-3 text-violet-600 rounded"
                />
                <span className="text-xs text-gray-700 dark:text-gray-300">{t.flipVertical}</span>
              </label>
            </div>
          </div>

          {/* 旋转 */}
          <div>
            <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">{t.rotationAngle}</label>
            <div className="grid grid-cols-4 gap-1">
              {[0, 90, 180, 270].map(angle => (
                <button
                  key={angle}
                  onClick={() => updateOption('rotation', angle)}
                  className={`px-2 py-1 text-xs rounded ${
                    options.rotation === angle
                      ? 'bg-violet-500 text-white'
                      : 'bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-300'
                  }`}
                >
                  {angle}°
                </button>
              ))}
            </div>
          </div>

          {/* 文件大小限制 */}
          <div>
            <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">
              {t.fileSizeLimit}
              <span className="text-green-500 ml-1">✓</span>
            </label>
            <input
              type="number"
              value={options.maxFileSize || ''}
              onChange={(e) => updateOption('maxFileSize', parseInt(e.target.value) || 0)}
              className="w-full p-1 text-xs border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
              placeholder={t.noLimit}
            />
            <p className="text-xs text-green-600 dark:text-green-400 mt-1">
              {t.autoOptimize}
            </p>
          </div>
        </div>
      </details>
    </div>
  )
}