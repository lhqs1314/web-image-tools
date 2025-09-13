'use client'

import ImageProcessor from '@/components/ImageProcessor'

export default function Home() {
  return (
    <div className="h-screen bg-gradient-to-br from-violet-50 via-orange-50 to-cyan-50 dark:from-slate-900 dark:via-purple-900 dark:to-slate-900 flex flex-col">
      {/* 固定高度的标题栏 */}
      <header className="flex-shrink-0 text-center py-4 px-4 border-b border-white/20">
        <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-violet-600 via-orange-500 to-cyan-600 animated-gradient bg-clip-text text-transparent">
          PixelCraft ✨
        </h1>
        <p className="text-gray-600 dark:text-gray-300 text-sm">
          专业图片处理，一屏搞定
        </p>
      </header>
      
      {/* 主要内容区域 */}
      <div className="flex-1 overflow-hidden">
        <ImageProcessor />
      </div>
    </div>
  );
}
