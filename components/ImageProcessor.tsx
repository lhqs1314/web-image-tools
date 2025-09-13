'use client'

import React, { useState, useCallback } from 'react'
import imageCompression from 'browser-image-compression'
import ImageUpload from './ImageUpload'
import ProcessingControls from './ProcessingControls'
import AdvancedFeatures from './AdvancedFeatures'
import { useLanguage } from '@/contexts/LanguageContext'
import { ProcessingOptions, ImageData } from '@/types/image'

export default function ImageProcessor() {
  const { t } = useLanguage()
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
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden p-2 sm:p-4 gap-2 sm:gap-4 min-h-0">
        {!originalImage ? (
          /* 上传状态：居中显示上传区域 */
          <div className="flex-1 flex items-center justify-center p-8">
            <div className="max-w-2xl w-full">
              <div className="text-center mb-8">
                <h2 className="text-4xl font-bold text-gray-800 dark:text-gray-200 mb-4">
                  {t.uploadTitle}
                </h2>
                <p className="text-xl text-gray-600 dark:text-gray-400">
                  {t.uploadSubtitle}
                </p>
              </div>
              <ImageUpload onImageUpload={handleImageUpload} />
            </div>
          </div>
        ) : (
          /* 处理状态：左右分栏布局 */
          <>
            {/* 左侧：图片预览区域 - 玻璃拟态风格 */}
            <div className="flex-1 min-h-0 h-full lg:h-auto bg-white/20 dark:bg-gray-900/30 backdrop-blur-xl border border-white/30 dark:border-white/10 shadow-2xl shadow-purple-500/10 dark:shadow-purple-400/5 rounded-3xl flex flex-col overflow-hidden">
              <div className="p-5 border-b border-white/20 dark:border-white/10 bg-gradient-to-r from-white/30 to-white/10 dark:from-white/5 dark:to-transparent backdrop-blur-sm flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200 flex items-center">
                    <span className="mr-2">🖼️</span>
                    {t.imagePreview}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{t.realTimeComparison}</p>
                </div>
                <button
                  onClick={() => {
                    setOriginalImage(null)
                    setProcessedImage(null)
                  }}
                  className="text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 px-4 py-2 rounded-lg hover:bg-white dark:hover:bg-gray-600 border border-gray-300 dark:border-gray-600 transition-all"
                >
                  {t.reselect}
                </button>
              </div>
              
              <div className="flex-1 overflow-y-auto">
                {!processedImage && !isProcessing ? (
                  /* 只显示原图 */
                  <div className="p-6 flex flex-col items-center justify-center min-h-0 flex-1">
                    <div className="w-full max-w-4xl">
                      <div className="bg-white/30 dark:bg-white/5 backdrop-blur-lg rounded-2xl p-6 text-center border border-white/40 dark:border-white/10 shadow-lg shadow-white/20">
                        <div className="mb-4">
                          <span className="inline-block px-3 py-1 bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300 text-sm rounded-full font-medium">
                            {t.originalImage}
                          </span>
                        </div>
                        <img
                          src={originalImage.dataUrl}
                          alt="原图"
                          className="max-w-full h-auto rounded-xl shadow-xl mx-auto border-2 border-white dark:border-gray-700"
                          style={{ maxHeight: '60vh' }}
                        />
                        <div className="mt-6 grid grid-cols-3 gap-4 text-sm">
                          <div className="bg-white/40 dark:bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/30 dark:border-white/20">
                            <p className="text-gray-500 dark:text-gray-400 text-xs">{t.dimensions}</p>
                            <p className="font-semibold text-gray-800 dark:text-gray-200">{originalImage.width} × {originalImage.height}px</p>
                          </div>
                          <div className="bg-white/40 dark:bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/30 dark:border-white/20">
                            <p className="text-gray-500 dark:text-gray-400 text-xs">{t.fileSize}</p>
                            <p className="font-semibold text-gray-800 dark:text-gray-200">{formatFileSize(originalImage.size)}</p>
                          </div>
                          <div className="bg-white/40 dark:bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/30 dark:border-white/20">
                            <p className="text-gray-500 dark:text-gray-400 text-xs">{t.format}</p>
                            <p className="font-semibold text-gray-800 dark:text-gray-200">{originalImage.format.toUpperCase()}</p>
                          </div>
                        </div>
                        <button
                          onClick={() => downloadImage(originalImage, `original.${originalImage.format}`)}
                          className="mt-6 px-6 py-3 bg-gradient-to-r from-violet-500 to-cyan-500 text-white font-medium rounded-xl hover:from-violet-600 hover:to-cyan-600 transition-all duration-200 transform hover:scale-105 shadow-lg"
                        >
                          💾 {t.downloadOriginal}
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* 显示对比图 - 优化左右布局 */
                  <div className="h-full flex flex-col p-4">
                    {/* 统一的状态条 */}
                    <div className="flex items-center justify-center mb-4">
                      <div className="flex-1 border-t border-gray-300 dark:border-gray-600"></div>
                      <div className="px-4 py-2 bg-white dark:bg-gray-800 rounded-full border border-gray-200 dark:border-gray-600 text-sm font-medium">
                        {isProcessing ? (
                          <span className="text-violet-600 dark:text-violet-400">{t.processingStatus.processing}</span>
                        ) : processedImage ? (
                          <span className="text-green-600 dark:text-green-400">{t.processingStatus.complete}</span>
                        ) : (
                          <span className="text-gray-500 dark:text-gray-400">{t.processingStatus.waiting}</span>
                        )}
                      </div>
                      <div className="flex-1 border-t border-gray-300 dark:border-gray-600"></div>
                    </div>

                    {/* 图片对比区域 - 左右布局 */}
                    <div className="flex-1 grid grid-cols-2 gap-4 min-h-0">
                      {/* 原图区域 */}
                      <div className="flex flex-col bg-white/20 dark:bg-white/5 backdrop-blur-md rounded-xl p-4 border border-white/30 dark:border-white/10">
                        <div className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3 text-center">
                          📷 原图
                        </div>
                        <div className="flex-1 flex items-center justify-center min-h-0">
                          <img
                            src={originalImage.dataUrl}
                            alt="原图"
                            className="max-w-full max-h-full object-contain rounded-lg shadow-sm border border-gray-200 dark:border-gray-600"
                          />
                        </div>
                        <div className="mt-3 text-xs text-gray-500 dark:text-gray-400 text-center">
                          <p>{originalImage.width} × {originalImage.height}px</p>
                          <p className="font-medium">{formatFileSize(originalImage.size)}</p>
                          <p className="text-gray-400 dark:text-gray-500">{originalImage.format.toUpperCase()}</p>
                        </div>
                        <button
                          onClick={() => downloadImage(originalImage, `original.${originalImage.format}`)}
                          className="mt-2 px-3 py-1.5 bg-gray-600 hover:bg-gray-700 text-white text-xs rounded-lg transition-colors"
                        >
                          {t.downloadOriginal}
                        </button>
                      </div>

                      {/* 处理后图片区域 */}
                      <div className="flex flex-col bg-white/20 dark:bg-white/5 backdrop-blur-md rounded-xl p-4 border border-white/30 dark:border-white/10">
                        <div className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3 text-center">
                          🎨 处理后
                        </div>
                        <div className="flex-1 flex items-center justify-center min-h-0">
                          {isProcessing ? (
                            <div className="text-center">
                              <div className="animate-spin w-12 h-12 mx-auto mb-3 border-3 border-violet-200 border-t-violet-500 rounded-full"></div>
                              <p className="text-sm text-gray-600 dark:text-gray-400">{t.processingInProgress}</p>
                            </div>
                          ) : processedImage ? (
                            <img
                              src={processedImage.dataUrl}
                              alt="处理后"
                              className="max-w-full max-h-full object-contain rounded-lg shadow-sm border border-gray-200 dark:border-gray-600"
                            />
                          ) : (
                            <div className="text-center p-8">
                              <div className="w-16 h-16 mx-auto mb-3 bg-gradient-to-br from-violet-100 to-cyan-100 dark:from-violet-900/30 dark:to-cyan-900/30 rounded-full flex items-center justify-center">
                                <span className="text-2xl">🚀</span>
                              </div>
                              <p className="text-sm text-gray-500 dark:text-gray-400">点击右侧&ldquo;立即处理&rdquo;</p>
                            </div>
                          )}
                        </div>
                        {processedImage && (
                          <>
                            <div className="mt-3 text-xs text-gray-500 dark:text-gray-400 text-center">
                              <p>{processedImage.width} × {processedImage.height}px</p>
                              <p className="font-medium">{formatFileSize(processedImage.size)}</p>
                              <p className={`font-medium ${
                                originalImage.size > processedImage.size 
                                  ? 'text-green-600 dark:text-green-400' 
                                  : 'text-orange-600 dark:text-orange-400'
                              }`}>
                                {originalImage.size > processedImage.size ? t.compressed : t.enlarged} 
                                {Math.abs(((processedImage.size - originalImage.size) / originalImage.size * 100)).toFixed(1)}%
                              </p>
                            </div>
                            <button
                              onClick={() => downloadImage(processedImage, `processed.${processedImage.format}`)}
                              className="mt-2 px-3 py-1.5 bg-gradient-to-r from-green-500 to-blue-500 text-white text-xs font-medium rounded-lg hover:from-green-600 hover:to-blue-600 transition-colors"
                            >
                              {t.downloadProcessedImage}
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* 右侧：控制面板 - 玻璃拟态风格 */}
            <div className="w-full lg:w-96 lg:min-w-96 min-h-96 lg:min-h-0 bg-white/20 dark:bg-gray-900/30 backdrop-blur-xl border border-white/30 dark:border-white/10 shadow-2xl shadow-cyan-500/10 dark:shadow-cyan-400/5 rounded-3xl flex flex-col overflow-hidden">
              <div className="p-5 border-b border-white/20 dark:border-white/10 bg-gradient-to-r from-white/30 to-white/10 dark:from-white/5 dark:to-transparent backdrop-blur-sm">
                <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200 flex items-center">
                  <span className="mr-2">⚙️</span>
                  {t.processingSettings}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{t.tagline}</p>
              </div>
              
              <div className="flex-1 overflow-y-auto p-5">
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

// 更精确的文件大小计算
function getDataUrlSize(dataUrl: string): number {
  // 移除data:image/jpeg;base64, 前缀
  const base64String = dataUrl.split(',')[1]
  if (!base64String) return 0
  
  // 计算padding
  const padding = (base64String.match(/=/g) || []).length
  
  // 精确计算字节数
  return Math.floor((base64String.length * 3) / 4) - padding
}

async function processImage(original: ImageData, options: ProcessingOptions): Promise<ImageData> {
  try {
    // 将dataURL转换为File对象
    const response = await fetch(original.dataUrl)
    const blob = await response.blob()
    const file = new File([blob], 'image', { type: blob.type })

    // 计算目标尺寸
    let targetWidth = options.width || original.width
    let targetHeight = options.height || original.height
    
    if (options.maintainAspectRatio && (options.width || options.height)) {
      const aspectRatio = original.width / original.height
      if (options.width && !options.height) {
        targetHeight = options.width / aspectRatio
      } else if (options.height && !options.width) {
        targetWidth = options.height * aspectRatio
      }
    }

    // 第一步：使用专业库进行基础压缩
    const compressionOptions: {
      maxSizeMB?: number
      maxWidthOrHeight?: number
      useWebWorker?: boolean
      fileType?: string
      initialQuality?: number
    } = {
      maxSizeMB: options.maxFileSize > 0 ? options.maxFileSize / 1024 : undefined,
      maxWidthOrHeight: Math.max(targetWidth, targetHeight),
      useWebWorker: false,
      fileType: getMimeTypeFromFormat(options.format),
      initialQuality: options.quality / 100
    }

    // 移除undefined值
    Object.keys(compressionOptions).forEach((key) => {
      const typedKey = key as keyof typeof compressionOptions
      if (compressionOptions[typedKey] === undefined) {
        delete compressionOptions[typedKey]
      }
    })

    let compressedFile = file
    
    // 对于所有格式都尝试压缩
    try {
      compressedFile = await imageCompression(file, compressionOptions)
    } catch (error) {
      console.warn('Primary compression failed, using fallback:', error)
    }

    // 第二步：应用变换和滤镜
    const processedImageData = await applyTransformsAndFilters(
      compressedFile, 
      original,
      options,
      targetWidth,
      targetHeight
    )

    return processedImageData
  } catch (error) {
    console.error('Image processing failed:', error)
    throw error
  }
}

function getMimeTypeFromFormat(format: string): string {
  const mimeTypes: Record<string, string> = {
    'jpeg': 'image/jpeg',
    'png': 'image/png', 
    'webp': 'image/webp',
    'avif': 'image/avif',
    'bmp': 'image/bmp',
    'gif': 'image/gif',
    'tiff': 'image/tiff',
    'ico': 'image/x-icon',
    'svg': 'image/svg+xml'
  }
  return mimeTypes[format] || 'image/jpeg'
}

async function applyTransformsAndFilters(
  file: File,
  originalImageData: ImageData,
  options: ProcessingOptions,
  targetWidth: number,
  targetHeight: number
): Promise<ImageData> {
  // 特殊处理SVG格式
  if (options.format === 'svg') {
    return handleSVGProcessing(file, originalImageData, options, targetWidth, targetHeight)
  }

  return new Promise((resolve, reject) => {
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')!
    const img = new Image()

    img.onload = () => {
      canvas.width = targetWidth
      canvas.height = targetHeight

      ctx.save()
      ctx.translate(canvas.width / 2, canvas.height / 2)

      // 应用旋转
      if (options.rotation) {
        ctx.rotate((options.rotation * Math.PI) / 180)
      }

      // 应用翻转
      const scaleX = options.flipHorizontal ? -1 : 1
      const scaleY = options.flipVertical ? -1 : 1
      ctx.scale(scaleX, scaleY)

      // 绘制图片
      ctx.drawImage(img, -canvas.width / 2, -canvas.height / 2, canvas.width, canvas.height)
      ctx.restore()

      // 应用滤镜
      applyFilter(ctx, canvas, options.filter || 'none')

      // 最终输出
      const mimeType = getMimeTypeFromFormat(options.format)
      let dataUrl: string

      if (['jpeg', 'webp'].includes(options.format)) {
        dataUrl = canvas.toDataURL(mimeType, options.quality / 100)
      } else {
        dataUrl = canvas.toDataURL(mimeType)
      }

      // 如果有文件大小限制且当前格式不支持质量控制，尝试转换为JPEG
      if (options.maxFileSize > 0 && !['jpeg', 'webp', 'avif'].includes(options.format)) {
        const currentSize = getDataUrlSize(dataUrl)
        const targetSize = options.maxFileSize * 1024

        if (currentSize > targetSize) {
          // 自动转换为JPEG以支持压缩
          dataUrl = canvas.toDataURL('image/jpeg', options.quality / 100)
          
          // 如果仍然太大，进一步降低质量
          let quality = options.quality
          while (getDataUrlSize(dataUrl) > targetSize && quality > 10) {
            quality -= 10
            dataUrl = canvas.toDataURL('image/jpeg', quality / 100)
          }
        }
      }

      resolve({
        dataUrl,
        width: canvas.width,
        height: canvas.height,
        size: getDataUrlSize(dataUrl),
        format: options.format
      })
    }

    img.onerror = () => reject(new Error('Failed to load image'))
    
    // 从压缩后的文件创建URL
    const url = URL.createObjectURL(file)
    img.src = url
  })
}

async function handleSVGProcessing(
  file: File,
  originalImageData: ImageData,
  options: ProcessingOptions,
  targetWidth: number,
  targetHeight: number
): Promise<ImageData> {
  try {
    // 如果原图本身就是SVG，尝试保持矢量特性
    if (file.type === 'image/svg+xml' || originalImageData.format === 'svg') {
      return await processSVGDirectly(file, options, targetWidth, targetHeight)
    } else {
      // 如果原图不是SVG但用户选择输出SVG格式，将栅格图像嵌入SVG
      return await convertToSVGWrapper(originalImageData, options, targetWidth, targetHeight)
    }
  } catch (error) {
    console.error('SVG processing failed:', error)
    throw error
  }
}

async function processSVGDirectly(
  file: File,
  options: ProcessingOptions,
  targetWidth: number,
  targetHeight: number
): Promise<ImageData> {
  const svgText = await file.text()
  const parser = new DOMParser()
  const svgDoc = parser.parseFromString(svgText, 'image/svg+xml')
  const svgElement = svgDoc.querySelector('svg')
  
  if (!svgElement) {
    throw new Error('Invalid SVG format')
  }

  // 设置新的尺寸
  svgElement.setAttribute('width', targetWidth.toString())
  svgElement.setAttribute('height', targetHeight.toString())
  
  // 应用变换
  let transformString = ''
  
  if (options.rotation) {
    const centerX = targetWidth / 2
    const centerY = targetHeight / 2
    transformString += ` rotate(${options.rotation} ${centerX} ${centerY})`
  }
  
  if (options.flipHorizontal) {
    transformString += ` scale(-1 1) translate(-${targetWidth} 0)`
  }
  
  if (options.flipVertical) {
    transformString += ` scale(1 -1) translate(0 -${targetHeight})`
  }
  
  if (transformString) {
    const existingTransform = svgElement.getAttribute('transform') || ''
    svgElement.setAttribute('transform', existingTransform + transformString)
  }

  // 应用滤镜（SVG滤镜）
  if (options.filter && options.filter !== 'none') {
    applySVGFilter(svgElement, options.filter)
  }

  const serializer = new XMLSerializer()
  const modifiedSVG = serializer.serializeToString(svgElement)
  const dataUrl = `data:image/svg+xml;base64,${btoa(modifiedSVG)}`

  return {
    dataUrl,
    width: targetWidth,
    height: targetHeight,
    size: new Blob([modifiedSVG]).size,
    format: 'svg'
  }
}

async function convertToSVGWrapper(
  originalImageData: ImageData,
  options: ProcessingOptions,
  targetWidth: number,
  targetHeight: number
): Promise<ImageData> {
  // 构建transform属性
  let transformString = ''
  
  if (options.rotation) {
    const centerX = targetWidth / 2
    const centerY = targetHeight / 2
    transformString += `rotate(${options.rotation} ${centerX} ${centerY})`
  }
  
  if (options.flipHorizontal || options.flipVertical) {
    const scaleX = options.flipHorizontal ? -1 : 1
    const scaleY = options.flipVertical ? -1 : 1
    const translateX = options.flipHorizontal ? -targetWidth : 0
    const translateY = options.flipVertical ? -targetHeight : 0
    
    if (transformString) transformString += ' '
    transformString += `scale(${scaleX} ${scaleY}) translate(${translateX} ${translateY})`
  }

  // 创建一个包含栅格图像的SVG包装器
  const svgContent = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${targetWidth}" height="${targetHeight}" viewBox="0 0 ${targetWidth} ${targetHeight}">
      <image href="${originalImageData.dataUrl}" 
             x="0" y="0" 
             width="${targetWidth}" 
             height="${targetHeight}"
             ${transformString ? `transform="${transformString}"` : ''} />
    </svg>
  `.trim()

  const dataUrl = `data:image/svg+xml;base64,${btoa(svgContent)}`

  return {
    dataUrl,
    width: targetWidth,
    height: targetHeight,
    size: new Blob([svgContent]).size,
    format: 'svg'
  }
}

function applySVGFilter(svgElement: SVGElement, filter: string) {
  // 创建SVG滤镜定义
  let defsElement = svgElement.querySelector('defs')
  if (!defsElement) {
    defsElement = document.createElementNS('http://www.w3.org/2000/svg', 'defs')
    svgElement.insertBefore(defsElement, svgElement.firstChild)
  }

  const filterId = `filter-${filter}-${Date.now()}`
  const filterElement = document.createElementNS('http://www.w3.org/2000/svg', 'filter')
  filterElement.setAttribute('id', filterId)

  switch (filter) {
    case 'grayscale':
      filterElement.innerHTML = `
        <feColorMatrix type="saturate" values="0"/>
      `
      break
    case 'sepia':
      filterElement.innerHTML = `
        <feColorMatrix type="matrix" values="0.393 0.769 0.189 0 0  0.349 0.686 0.168 0 0  0.272 0.534 0.131 0 0  0 0 0 1 0"/>
      `
      break
    case 'invert':
      filterElement.innerHTML = `
        <feComponentTransfer>
          <feFuncR type="table" tableValues="1 0"/>
          <feFuncG type="table" tableValues="1 0"/>
          <feFuncB type="table" tableValues="1 0"/>
        </feComponentTransfer>
      `
      break
    case 'blur':
      filterElement.innerHTML = `
        <feGaussianBlur stdDeviation="2"/>
      `
      break
    case 'bright':
      filterElement.innerHTML = `
        <feComponentTransfer>
          <feFuncR type="linear" slope="1" intercept="0.1"/>
          <feFuncG type="linear" slope="1" intercept="0.1"/>
          <feFuncB type="linear" slope="1" intercept="0.1"/>
        </feComponentTransfer>
      `
      break
    default:
      return // 不支持的滤镜
  }

  defsElement.appendChild(filterElement)
  
  // 应用滤镜到所有子元素
  const allElements = svgElement.querySelectorAll('*')
  allElements.forEach(element => {
    element.setAttribute('filter', `url(#${filterId})`)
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