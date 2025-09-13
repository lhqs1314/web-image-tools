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
    { value: 'jpeg', label: 'JPEG', desc: '通用格式，压缩率高' },
    { value: 'png', label: 'PNG', desc: '无损压缩，支持透明' },
    { value: 'webp', label: 'WebP', desc: '现代格式，最佳压缩' },
    { value: 'avif', label: 'AVIF', desc: '新标准，极高压缩' },
    { value: 'bmp', label: 'BMP', desc: '位图格式，无压缩' },
    { value: 'ico', label: 'ICO', desc: '图标格式，多尺寸' },
    { value: 'tiff', label: 'TIFF', desc: '专业格式，高质量' },
    { value: 'gif', label: 'GIF', desc: '动画支持，有限色彩' }
  ]

  const quickPresets = [
    { name: '高质量', icon: '⭐', quality: 95, maxFileSize: 0 },
    { name: '平衡', icon: '⚖️', quality: 80, maxFileSize: 0 },
    { name: '小文件', icon: '📱', quality: 60, maxFileSize: 500 },
    { name: '极限压缩', icon: '🗜️', quality: 40, maxFileSize: 200 }
  ]

  const applyPreset = (preset: any) => {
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
          快速预设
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
          格式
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
          质量: {options.quality}%
          {!['jpeg', 'webp', 'avif'].includes(options.format) && (
            <span className="text-xs text-orange-600 dark:text-orange-400 ml-2">
              ({options.format.toUpperCase()}格式无质量控制)
            </span>
          )}
        </label>
        <input
          type="range"
          min="10"
          max="100"
          value={options.quality}
          onChange={(e) => updateOption('quality', parseInt(e.target.value))}
          disabled={!['jpeg', 'webp', 'avif'].includes(options.format)}
          className="w-full h-2 bg-gray-200 dark:bg-gray-600 rounded-lg appearance-none cursor-pointer slider disabled:opacity-50"
        />
        {!['jpeg', 'webp', 'avif'].includes(options.format) && (
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            💡 如需压缩，建议选择JPEG或WebP格式
          </p>
        )}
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
            <span>处理中...</span>
          </div>
        ) : (
          <div className="flex items-center justify-center space-x-2">
            <span>🚀</span>
            <span>立即处理</span>
          </div>
        )}
      </button>

      {/* 高级设置 - 折叠显示 */}
      <details className="bg-gray-50 dark:bg-gray-700/30 rounded-lg">
        <summary className="p-2 cursor-pointer text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600/30 rounded-lg">
          高级设置 ⚙️
        </summary>
        <div className="p-3 space-y-3 text-sm">
          {/* 尺寸设置 */}
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">宽度</label>
              <input
                type="number"
                value={options.width || ''}
                onChange={(e) => updateOption('width', parseInt(e.target.value) || 0)}
                className="w-full p-1 text-xs border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                placeholder="自动"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">高度</label>
              <input
                type="number"
                value={options.height || ''}
                onChange={(e) => updateOption('height', parseInt(e.target.value) || 0)}
                className="w-full p-1 text-xs border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                placeholder="自动"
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
              <span className="text-xs text-gray-700 dark:text-gray-300">保持宽高比</span>
            </label>
            
            <div className="flex space-x-3">
              <label className="flex items-center space-x-1">
                <input
                  type="checkbox"
                  checked={options.flipHorizontal}
                  onChange={(e) => updateOption('flipHorizontal', e.target.checked)}
                  className="w-3 h-3 text-violet-600 rounded"
                />
                <span className="text-xs text-gray-700 dark:text-gray-300">水平翻转</span>
              </label>
              <label className="flex items-center space-x-1">
                <input
                  type="checkbox"
                  checked={options.flipVertical}
                  onChange={(e) => updateOption('flipVertical', e.target.checked)}
                  className="w-3 h-3 text-violet-600 rounded"
                />
                <span className="text-xs text-gray-700 dark:text-gray-300">垂直翻转</span>
              </label>
            </div>
          </div>

          {/* 旋转 */}
          <div>
            <label className="block text-xs text-gray-600 dark:text-gray-400 mb-1">旋转角度</label>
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
              大小限制(KB)
              {!['jpeg', 'webp', 'avif'].includes(options.format) && (
                <span className="text-orange-500 ml-1">⚠️</span>
              )}
            </label>
            <input
              type="number"
              value={options.maxFileSize || ''}
              onChange={(e) => updateOption('maxFileSize', parseInt(e.target.value) || 0)}
              className="w-full p-1 text-xs border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
              placeholder="无限制"
            />
            {!['jpeg', 'webp', 'avif'].includes(options.format) && options.maxFileSize > 0 && (
              <p className="text-xs text-orange-600 dark:text-orange-400 mt-1">
                当前格式不支持大小控制，建议使用JPEG/WebP
              </p>
            )}
          </div>
        </div>
      </details>
    </div>
  )
}