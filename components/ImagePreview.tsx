'use client'

import React, { useState } from 'react'
import { ImageData } from '@/types/image'

interface ImagePreviewProps {
  originalImage: ImageData | null
  processedImage: ImageData | null
  isProcessing: boolean
}

export default function ImagePreview({ originalImage, processedImage, isProcessing }: ImagePreviewProps) {
  const [activeTab, setActiveTab] = useState<'original' | 'processed'>('original')

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const downloadImage = (imageData: ImageData, filename: string) => {
    const link = document.createElement('a')
    link.href = imageData.dataUrl
    link.download = filename
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  if (!originalImage) {
    return (
      <div className="flex items-center justify-center h-96 bg-gray-50 dark:bg-gray-700 rounded-xl">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-gray-300 to-gray-400 rounded-full flex items-center justify-center">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <p className="text-gray-500 dark:text-gray-400">Upload an image to see the preview</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex space-x-1 bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
        <button
          onClick={() => setActiveTab('original')}
          className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'original'
              ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-gray-100 shadow-sm'
              : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'
          }`}
        >
          Original
        </button>
        <button
          onClick={() => setActiveTab('processed')}
          className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
            activeTab === 'processed'
              ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-gray-100 shadow-sm'
              : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'
          }`}
          disabled={!processedImage && !isProcessing}
        >
          Processed
        </button>
      </div>

      <div className="relative">
        {activeTab === 'original' && (
          <div className="space-y-4">
            <div className="relative bg-gray-50 dark:bg-gray-700 rounded-xl overflow-hidden">
              <img
                src={originalImage.dataUrl}
                alt="Original"
                className="w-full h-auto max-h-96 object-contain mx-auto"
              />
            </div>
            <div className="flex justify-between items-center">
              <div className="text-sm text-gray-600 dark:text-gray-400">
                <p>{originalImage.width} × {originalImage.height}px</p>
                <p>{formatFileSize(originalImage.size)}</p>
                <p>{originalImage.format.toUpperCase()}</p>
              </div>
              <button
                onClick={() => downloadImage(originalImage, `original.${originalImage.format}`)}
                className="px-4 py-2 bg-gradient-to-r from-violet-500 to-cyan-500 text-white rounded-lg hover:from-violet-600 hover:to-cyan-600 transition-colors"
              >
                Download
              </button>
            </div>
          </div>
        )}

        {activeTab === 'processed' && (
          <div className="space-y-4">
            {isProcessing ? (
              <div className="flex items-center justify-center h-96 bg-gray-50 dark:bg-gray-700 rounded-xl">
                <div className="text-center">
                  <div className="animate-spin w-16 h-16 mx-auto mb-4 border-4 border-violet-200 border-t-violet-500 rounded-full"></div>
                  <p className="text-gray-600 dark:text-gray-400">Processing image...</p>
                </div>
              </div>
            ) : processedImage ? (
              <>
                <div className="relative bg-gray-50 dark:bg-gray-700 rounded-xl overflow-hidden">
                  <img
                    src={processedImage.dataUrl}
                    alt="Processed"
                    className="w-full h-auto max-h-96 object-contain mx-auto"
                  />
                </div>
                <div className="flex justify-between items-center">
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    <p>{processedImage.width} × {processedImage.height}px</p>
                    <p>{formatFileSize(processedImage.size)}</p>
                    <p>{processedImage.format.toUpperCase()}</p>
                    <p className="text-green-600 dark:text-green-400">
                      {originalImage.size > processedImage.size ? '↓' : '↑'} 
                      {Math.abs(((processedImage.size - originalImage.size) / originalImage.size * 100)).toFixed(1)}%
                    </p>
                  </div>
                  <button
                    onClick={() => downloadImage(processedImage, `processed.${processedImage.format}`)}
                    className="px-4 py-2 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-lg hover:from-green-600 hover:to-blue-600 transition-colors"
                  >
                    Download
                  </button>
                </div>
              </>
            ) : (
              <div className="flex items-center justify-center h-96 bg-gray-50 dark:bg-gray-700 rounded-xl">
                <p className="text-gray-500 dark:text-gray-400">Process the image to see the result</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}