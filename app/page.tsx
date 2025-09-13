'use client'

import ImageProcessor from '@/components/ImageProcessor'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-orange-50 to-cyan-50 dark:from-slate-900 dark:via-purple-900 dark:to-slate-900">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-violet-600 via-orange-500 to-cyan-600 animated-gradient bg-clip-text text-transparent mb-2 float-animation">
            PixelCraft ✨
          </h1>
          <p className="text-gray-600 dark:text-gray-300 text-lg mb-4">
            Professional image processing made simple
          </p>
          <div className="flex justify-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
            <span className="flex items-center space-x-1">
              <span>🚀</span>
              <span>Fast Processing</span>
            </span>
            <span className="flex items-center space-x-1">
              <span>🎨</span>
              <span>Creative Filters</span>
            </span>
            <span className="flex items-center space-x-1">
              <span>📱</span>
              <span>Responsive Design</span>
            </span>
          </div>
        </header>
        <ImageProcessor />
      </div>
    </div>
  );
}
