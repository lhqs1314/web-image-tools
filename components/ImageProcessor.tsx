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
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-1">
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-xl p-6 h-fit">
          <h2 className="text-2xl font-semibold mb-6 text-gray-800 dark:text-gray-200">
            Upload & Process
          </h2>
          <ImageUpload onImageUpload={handleImageUpload} />
          {originalImage && (
            <ProcessingControls
              options={processingOptions}
              onOptionsChange={setProcessingOptions}
              onProcess={handleProcessImage}
              isProcessing={isProcessing}
            />
          )}
          {originalImage && (
            <AdvancedFeatures
              onFilterApply={handleFilterApply}
              onBatchMode={handleBatchMode}
            />
          )}
        </div>
      </div>
      
      <div className="lg:col-span-2">
        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-xl p-6">
          <h2 className="text-2xl font-semibold mb-6 text-gray-800 dark:text-gray-200">
            Preview
          </h2>
          <ImagePreview
            originalImage={originalImage}
            processedImage={processedImage}
            isProcessing={isProcessing}
          />
        </div>
      </div>
    </div>
  )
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
        const mimeType = options.format === 'jpeg' ? 'image/jpeg' : 
                        options.format === 'png' ? 'image/png' :
                        options.format === 'webp' ? 'image/webp' : 'image/jpeg'
        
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
  }
  
  if (filter === 'blur') {
    ctx.filter = 'blur(2px)'
  } else if (filter === 'sharpen') {
    ctx.filter = 'contrast(1.5) brightness(1.1)'
  } else {
    ctx.putImageData(imageData, 0, 0)
  }
}