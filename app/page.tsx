'use client'

import ImageProcessor from '@/components/ImageProcessor'

export default function Home() {
  return (
    <div className="h-screen relative overflow-hidden flex flex-col">
      {/* 特别的动态背景 */}
      <div className="absolute inset-0">
        {/* 主背景渐变 */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-pink-50 via-blue-50 to-cyan-50 dark:from-gray-950 dark:via-purple-950 dark:to-blue-950"></div>
        
        {/* 浮动的几何形状 - 更加细腻的动画 */}
        <div className="absolute top-16 left-12 w-32 h-32 bg-gradient-to-br from-violet-200/25 to-purple-300/25 dark:from-violet-800/15 dark:to-purple-900/15 rounded-full blur-xl animate-gentle-float"></div>
        <div className="absolute top-1/4 right-20 w-48 h-48 bg-gradient-to-br from-cyan-200/20 to-blue-300/20 dark:from-cyan-800/12 dark:to-blue-900/12 rounded-full blur-2xl animate-slow-drift"></div>
        <div className="absolute bottom-24 left-1/4 w-40 h-40 bg-gradient-to-br from-pink-200/18 to-rose-300/18 dark:from-pink-800/8 dark:to-rose-900/8 rounded-full blur-xl animate-subtle-pulse"></div>
        <div className="absolute bottom-36 right-1/3 w-28 h-28 bg-gradient-to-br from-emerald-200/22 to-teal-300/22 dark:from-emerald-800/12 dark:to-teal-900/12 rounded-full blur-lg animate-gentle-float" style={{animationDelay: '3s'}}></div>
        <div className="absolute top-1/2 left-1/6 w-20 h-20 bg-gradient-to-br from-amber-200/20 to-orange-300/20 dark:from-amber-800/10 dark:to-orange-900/10 rounded-full blur-md animate-slow-drift" style={{animationDelay: '8s'}}></div>
        <div className="absolute top-3/4 right-1/4 w-36 h-36 bg-gradient-to-br from-indigo-200/16 to-purple-300/16 dark:from-indigo-800/8 dark:to-purple-900/8 rounded-full blur-xl animate-subtle-pulse" style={{animationDelay: '5s'}}></div>
        
        {/* 细微的纹理层 */}
        <div className="absolute inset-0 opacity-[0.03] bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGRlZnM+CjxwYXR0ZXJuIGlkPSJncmlkIiB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiPgo8cGF0aCBkPSJNIDYwIDAgTCAwIDAgMCA2MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMDAwIiBzdHJva2Utd2lkdGg9IjEiLz4KPC9wYXR0ZXJuPgo8L2RlZnM+CjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz4KPC9zdmc+')] dark:opacity-[0.02]"></div>
        
        {/* 多层次光晕效果 */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-gradient-radial from-white/8 via-white/3 to-transparent dark:from-white/3 dark:via-white/1 dark:to-transparent blur-3xl"></div>
        <div className="absolute top-1/3 right-0 w-80 h-80 bg-gradient-radial from-violet-100/6 via-violet-50/3 to-transparent dark:from-violet-900/4 dark:via-violet-950/2 dark:to-transparent blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-gradient-radial from-cyan-100/5 via-cyan-50/2 to-transparent dark:from-cyan-900/3 dark:via-cyan-950/1 dark:to-transparent blur-3xl"></div>
      </div>
      {/* 固定高度的标题栏 */}
      <header className="relative z-10 flex-shrink-0 text-center py-6 px-4 backdrop-blur-sm border-b border-white/30 dark:border-white/10">
        <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-violet-700 via-purple-600 to-cyan-600 dark:from-violet-400 dark:via-purple-400 dark:to-cyan-400 bg-clip-text text-transparent drop-shadow-sm">
          PixelCraft ✨
        </h1>
        <p className="text-gray-700 dark:text-gray-300 text-sm mt-2 font-medium">
          专业图片处理，一屏搞定
        </p>
      </header>
      
      {/* 主要内容区域 */}
      <div className="relative z-10 flex-1 overflow-hidden">
        <ImageProcessor />
      </div>
    </div>
  );
}
