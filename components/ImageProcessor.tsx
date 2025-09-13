'use client'

import React, { useState, useCallback } from 'react'
import ImageUpload from './ImageUpload'
import ImagePreview from './ImagePreview'
import ProcessingControls from './ProcessingControls'
import AdvancedFeatures from './AdvancedFeatures'
import { ProcessingOptions, ImageData } from '@/types/image'

export default function ImageProcessor() {
  const [originalImage, setOriginalImage] = useState<ImageData | null>(null)
  const [processedImage, setProcessedImage] = useState<ImageData | null>(null)
  const [processingOptions, setProcessingOptions] = useState<ProcessingOptions>({
    quality: 80,
    format: 'jpeg',
    width: 0,
    height: 0,
    maintainAspectRatio: true,
    rotation: 0,
    flipHorizontal: false,
    flipVertical: false,
    maxFileSize: 0,
    filter: 'none'
  })
  const [isProcessing, setIsProcessing] = useState(false)

  const handleImageUpload = useCallback((imageData: ImageData) => {
    setOriginalImage(imageData)
    setProcessedImage(null)
    setProcessingOptions(prev => ({
      ...prev,
      width: imageData.width,
      height: imageData.height
    }))
  }, [])

  const handleProcessImage = useCallback(async () => {
    if (!originalImage) return

    setIsProcessing(true)
    try {
      const processed = await processImage(originalImage, processingOptions)
      setProcessedImage(processed)
    } catch (error) {
      console.error('Image processing failed:', error)
    } finally {
      setIsProcessing(false)
    }
  }, [originalImage, processingOptions])

  const handleFilterApply = useCallback((filter: string) => {
    setProcessingOptions(prev => ({ ...prev, filter }))
  }, [])

  const handleBatchMode = useCallback(() => {
    alert('Batch processing feature coming soon! 🚀')
  }, [])

  return (
    <div className="h-full flex flex-col">
      {/* 固定高度容器，避免滚动 */}
      <div className="flex-1 flex overflow-hidden">
        {!originalImage ? (
          /* 上传状态：居中显示上传区域 */
          <div className="flex-1 flex items-center justify-center p-8">
            <div className="max-w-2xl w-full">
              <div className="text-center mb-8">
                <h2 className="text-4xl font-bold text-gray-800 dark:text-gray-200 mb-4">
                  开始处理图片 🚀
                </h2>
                <p className="text-xl text-gray-600 dark:text-gray-400">
                  拖拽上传，即刻处理
                </p>
              </div>
              <ImageUpload onImageUpload={handleImageUpload} />
            </div>
          </div>
        ) : (
          /* 处理状态：左右分栏布局 */
          <>
            {/* 左侧：图片预览区域 */}
            <div className="flex-1 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm border-r border-gray-200 dark:border-gray-700 flex flex-col">
              <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
                  图片预览
                </h3>
                <button
                  onClick={() => {
                    setOriginalImage(null)
                    setProcessedImage(null)
                  }}
                  className="text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 px-3 py-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  重新选择
                </button>
              </div>
              
              <div className="flex-1 overflow-hidden">
                {!processedImage && !isProcessing ? (
                  /* 只显示原图 */
                  <div className="h-full flex items-center justify-center p-6">
                    <div className="max-w-full max-h-full">
                      <img
                        src={originalImage.dataUrl}
                        alt="原图"
                        className="max-w-full max-h-full object-contain rounded-lg shadow-lg"
                      />
                      <div className="text-center mt-4 text-sm text-gray-600 dark:text-gray-400">
                        <p>{originalImage.width} × {originalImage.height}px</p>
                        <p>{formatFileSize(originalImage.size)}</p>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* 显示对比图 */
                  <div className="h-full flex flex-col">
                    {/* 原图 */}
                    <div className="flex-1 flex items-center justify-center p-3 border-b border-gray-200 dark:border-gray-700">
                      <div className="max-w-full max-h-full">
                        <div className="text-xs text-gray-500 dark:text-gray-400 mb-2 text-center">
                          原图
                        </div>
                        <img
                          src={originalImage.dataUrl}
                          alt="原图"
                          className="max-w-full max-h-full object-contain rounded-lg shadow-sm"
                        />
                      </div>
                    </div>
                    
                    {/* 处理后图片 */}
                    <div className="flex-1 flex items-center justify-center p-3">
                      <div className="max-w-full max-h-full">
                        <div className="text-xs text-gray-500 dark:text-gray-400 mb-2 text-center">
                          处理后
                        </div>
                        {isProcessing ? (
                          <div className="flex items-center justify-center h-32">
                            <div className="text-center">
                              <div className="animate-spin w-8 h-8 mx-auto mb-2 border-2 border-violet-200 border-t-violet-500 rounded-full"></div>
                              <p className="text-sm text-gray-600 dark:text-gray-400">处理中...</p>
                            </div>
                          </div>
                        ) : processedImage ? (
                          <>
                            <img
                              src={processedImage.dataUrl}
                              alt="处理后"
                              className="max-w-full max-h-full object-contain rounded-lg shadow-sm"
                            />
                            <div className="text-center mt-2 text-xs text-gray-600 dark:text-gray-400">
                              <p>{processedImage.width} × {processedImage.height}px</p>
                              <p className="flex items-center justify-center space-x-2">
                                <span>{formatFileSize(processedImage.size)}</span>
                                <span className={`${originalImage.size > processedImage.size ? 'text-green-600' : 'text-orange-600'}`}>
                                  {originalImage.size > processedImage.size ? '↓' : '↑'} 
                                  {Math.abs(((processedImage.size - originalImage.size) / originalImage.size * 100)).toFixed(1)}%
                                </span>
                              </p>
                              <button
                                onClick={() => downloadImage(processedImage, `processed.${processedImage.format}`)}
                                className="mt-2 px-4 py-1 bg-gradient-to-r from-green-500 to-blue-500 text-white text-xs rounded-lg hover:from-green-600 hover:to-blue-600 transition-colors"
                              >
                                下载图片
                              </button>
                            </div>
                          </>
                        ) : null}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* 右侧：控制面板 */}
            <div className="w-80 bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm flex flex-col">
              <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
                  处理设置 ⚙️
                </h3>
              </div>
              
              <div className="flex-1 overflow-y-auto p-4">
                <ProcessingControls
                  options={processingOptions}
                  onOptionsChange={setProcessingOptions}
                  onProcess={handleProcessImage}
                  isProcessing={isProcessing}
                />
                <AdvancedFeatures
                  onFilterApply={handleFilterApply}
                  onBatchMode={handleBatchMode}
                />
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )

  function formatFileSize(bytes: number) {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  function downloadImage(imageData: ImageData, filename: string) {
    const link = document.createElement('a')
    link.href = imageData.dataUrl
    link.download = filename
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }
}

async function processImage(original: ImageData, options: ProcessingOptions): Promise<ImageData> {
  return new Promise((resolve) => {
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')!
    const img = new Image()
    
    img.onload = () => {
      let { width, height } = options
      
      if (options.maintainAspectRatio && (width || height)) {
        const aspectRatio = original.width / original.height
        if (width && !height) {
          height = width / aspectRatio
        } else if (height && !width) {
          width = height * aspectRatio
        }
      }
      
      canvas.width = width || original.width
      canvas.height = height || original.height
      
      ctx.save()
      ctx.translate(canvas.width / 2, canvas.height / 2)
      
      if (options.rotation) {
        ctx.rotate((options.rotation * Math.PI) / 180)
      }
      
      const scaleX = options.flipHorizontal ? -1 : 1
      const scaleY = options.flipVertical ? -1 : 1
      ctx.scale(scaleX, scaleY)
      
      ctx.drawImage(img, -canvas.width / 2, -canvas.height / 2, canvas.width, canvas.height)
      ctx.restore()
      
      applyFilter(ctx, canvas, options.filter || 'none')
      
      const processWithMaxFileSize = (quality: number): string => {
        const mimeType = 
          options.format === 'jpeg' ? 'image/jpeg' : 
          options.format === 'png' ? 'image/png' :
          options.format === 'webp' ? 'image/webp' :
          options.format === 'avif' ? 'image/avif' :
          options.format === 'bmp' ? 'image/bmp' :
          options.format === 'ico' ? 'image/x-icon' :
          options.format === 'tiff' ? 'image/tiff' :
          options.format === 'gif' ? 'image/gif' :
          'image/jpeg'
        
        return canvas.toDataURL(mimeType, quality / 100)
      }
      
      let finalQuality = options.quality
      let dataUrl = processWithMaxFileSize(finalQuality)
      
      if (options.maxFileSize > 0) {
        let currentSize = Math.round((dataUrl.length * 3) / 4)
        const targetSize = options.maxFileSize * 1024
        
        while (currentSize > targetSize && finalQuality > 10) {
          finalQuality -= 5
          dataUrl = processWithMaxFileSize(finalQuality)
          currentSize = Math.round((dataUrl.length * 3) / 4)
        }
      }
      
      resolve({
        dataUrl,
        width: canvas.width,
        height: canvas.height,
        size: Math.round((dataUrl.length * 3) / 4),
        format: options.format
      })
    }
    
    img.src = original.dataUrl
  })
}

function applyFilter(ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, filter: string) {
  if (filter === 'none') return
  
  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
  const data = imageData.data
  
  switch (filter) {
    case 'grayscale':
      for (let i = 0; i < data.length; i += 4) {
        const gray = data[i] * 0.299 + data[i + 1] * 0.587 + data[i + 2] * 0.114
        data[i] = gray
        data[i + 1] = gray
        data[i + 2] = gray
      }
      break
      
    case 'sepia':
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i], g = data[i + 1], b = data[i + 2]
        data[i] = Math.min(255, r * 0.393 + g * 0.769 + b * 0.189)
        data[i + 1] = Math.min(255, r * 0.349 + g * 0.686 + b * 0.168)
        data[i + 2] = Math.min(255, r * 0.272 + g * 0.534 + b * 0.131)
      }
      break
      
    case 'vintage':
      for (let i = 0; i < data.length; i += 4) {
        data[i] = Math.min(255, data[i] * 1.2)
        data[i + 1] = Math.min(255, data[i + 1] * 1.1)
        data[i + 2] = Math.max(0, data[i + 2] * 0.8)
      }
      break
      
    case 'invert':
      for (let i = 0; i < data.length; i += 4) {
        data[i] = 255 - data[i]
        data[i + 1] = 255 - data[i + 1]
        data[i + 2] = 255 - data[i + 2]
      }
      break
      
    case 'bright':
      for (let i = 0; i < data.length; i += 4) {
        data[i] = Math.min(255, data[i] + 30)
        data[i + 1] = Math.min(255, data[i + 1] + 30)
        data[i + 2] = Math.min(255, data[i + 2] + 30)
      }
      break
      
    case 'dark':
      for (let i = 0; i < data.length; i += 4) {
        data[i] = Math.max(0, data[i] - 30)
        data[i + 1] = Math.max(0, data[i + 1] - 30)
        data[i + 2] = Math.max(0, data[i + 2] - 30)
      }
      break
      
    case 'warm':
      for (let i = 0; i < data.length; i += 4) {
        data[i] = Math.min(255, data[i] * 1.1)
        data[i + 1] = Math.min(255, data[i + 1] * 1.05)
        data[i + 2] = Math.max(0, data[i + 2] * 0.9)
      }
      break
      
    case 'cool':
      for (let i = 0; i < data.length; i += 4) {
        data[i] = Math.max(0, data[i] * 0.9)
        data[i + 1] = Math.min(255, data[i + 1] * 1.05)
        data[i + 2] = Math.min(255, data[i + 2] * 1.1)
      }
      break
      
    case 'contrast':
      const factor = 1.5
      for (let i = 0; i < data.length; i += 4) {
        data[i] = Math.min(255, Math.max(0, (data[i] - 128) * factor + 128))
        data[i + 1] = Math.min(255, Math.max(0, (data[i + 1] - 128) * factor + 128))
        data[i + 2] = Math.min(255, Math.max(0, (data[i + 2] - 128) * factor + 128))
      }
      break
  }
  
  if (filter === 'blur') {
    ctx.filter = 'blur(2px)'
  } else if (filter === 'sharpen') {
    ctx.filter = 'contrast(1.5) brightness(1.1)'
  } else {
    ctx.putImageData(imageData, 0, 0)
  }
}