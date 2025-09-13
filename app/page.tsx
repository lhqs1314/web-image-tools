'use client'

import ImageProcessor from '@/components/ImageProcessor'
import ClientOnly from '@/components/ClientOnly'

export default function Home() {
  return (
    <div className="h-screen relative overflow-hidden flex flex-col">
      {/* 特别的动态背景 */}
      <div className="absolute inset-0">
        {/* 主背景渐变 */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-pink-50 via-blue-50 to-cyan-50 dark:from-gray-950 dark:via-purple-950 dark:to-blue-950"></div>
        
        {/* 浮动的几何形状 - 更加细腻的动画 */}
        <div className="absolute top-16 left-12 w-32 h-32 bg-gradient-to-br from-violet-200/25 to-purple-300/25 dark:from-violet-800/15 dark:to-purple-900/15 rounded-full blur-xl animate-gentle-float" style={{ animationDelay: '0s' }}></div>
        <div className="absolute top-1/4 right-20 w-48 h-48 bg-gradient-to-br from-cyan-200/20 to-blue-300/20 dark:from-cyan-800/12 dark:to-blue-900/12 rounded-full blur-2xl animate-slow-drift" style={{ animationDelay: '0s' }}></div>
        <div className="absolute bottom-24 left-1/4 w-40 h-40 bg-gradient-to-br from-pink-200/18 to-rose-300/18 dark:from-pink-800/8 dark:to-rose-900/8 rounded-full blur-xl animate-subtle-pulse" style={{ animationDelay: '0s' }}></div>
        <div className="absolute bottom-36 right-1/3 w-28 h-28 bg-gradient-to-br from-emerald-200/22 to-teal-300/22 dark:from-emerald-800/12 dark:to-teal-900/12 rounded-full blur-lg animate-gentle-float" style={{ animationDelay: '3s' }}></div>
        <div className="absolute top-1/2 left-1/6 w-20 h-20 bg-gradient-to-br from-amber-200/20 to-orange-300/20 dark:from-amber-800/10 dark:to-orange-900/10 rounded-full blur-md animate-slow-drift" style={{ animationDelay: '8s' }}></div>
        <div className="absolute top-3/4 right-1/4 w-36 h-36 bg-gradient-to-br from-indigo-200/16 to-purple-300/16 dark:from-indigo-800/8 dark:to-purple-900/8 rounded-full blur-xl animate-subtle-pulse" style={{ animationDelay: '5s' }}></div>
        
        {/* 细微的纹理层 */}
        <div className="absolute inset-0 opacity-[0.03] bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGRlZnM+CjxwYXR0ZXJuIGlkPSJncmlkIiB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiPgo8cGF0aCBkPSJNIDYwIDAgTCAwIDAgMCA2MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMDAwIiBzdHJva2Utd2lkdGg9IjEiLz4KPC9wYXR0ZXJuPgo8L2RlZnM+CjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz4KPC9zdmc+')] dark:opacity-[0.02]"></div>
        
        {/* 多层次光晕效果 */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-gradient-radial from-white/8 via-white/3 to-transparent dark:from-white/3 dark:via-white/1 dark:to-transparent blur-3xl"></div>
        <div className="absolute top-1/3 right-0 w-80 h-80 bg-gradient-radial from-violet-100/6 via-violet-50/3 to-transparent dark:from-violet-900/4 dark:via-violet-950/2 dark:to-transparent blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-gradient-radial from-cyan-100/5 via-cyan-50/2 to-transparent dark:from-cyan-900/3 dark:via-cyan-950/1 dark:to-transparent blur-3xl"></div>
      </div>
      {/* 精简高效的标题栏 */}
      <header className="relative z-10 flex-shrink-0 px-4 py-3 bg-white/10 dark:bg-white/5 backdrop-blur-xl border-b border-white/20 dark:border-white/10">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center space-x-3">
            <h1 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-violet-700 via-purple-600 to-cyan-600 dark:from-violet-400 dark:via-purple-400 dark:to-cyan-400 bg-clip-text text-transparent">
              SnapFlow
            </h1>
            <span className="text-lg">✨</span>
          </div>
          
          {/* 亮点标签 */}
          <div className="hidden md:flex items-center space-x-3">
            <div className="flex items-center space-x-2 px-3 py-1.5 bg-gradient-to-r from-green-100 to-emerald-100 dark:from-green-900/30 dark:to-emerald-900/30 rounded-full border border-green-200 dark:border-green-700">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              <span className="text-xs font-medium text-green-700 dark:text-green-300">支持主流图片格式</span>
            </div>
            <div className="flex items-center space-x-2 px-3 py-1.5 bg-gradient-to-r from-blue-100 to-cyan-100 dark:from-blue-900/30 dark:to-cyan-900/30 rounded-full border border-blue-200 dark:border-blue-700">
              <span className="text-xs">🛡️</span>
              <span className="text-xs font-medium text-blue-700 dark:text-blue-300">本地处理</span>
            </div>
            <div className="flex items-center space-x-2 px-3 py-1.5 bg-gradient-to-r from-violet-100 to-purple-100 dark:from-violet-900/30 dark:to-purple-900/30 rounded-full border border-violet-200 dark:border-violet-700">
              <span className="text-xs">⚡</span>
              <span className="text-xs font-medium text-violet-700 dark:text-violet-300">一键搞定</span>
            </div>
          </div>
          
          {/* 移动端简化显示 */}
          <div className="md:hidden text-right">
            <div className="text-xs text-gray-600 dark:text-gray-400 font-medium">专业图片处理</div>
            <div className="flex items-center justify-end mt-1 space-x-1">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
              <span className="text-xs text-green-600 dark:text-green-400">本地安全</span>
            </div>
          </div>
        </div>
      </header>
      
      {/* 主要内容区域 */}
      <div className="relative z-10 flex-1 overflow-hidden">
        <ClientOnly>
          <ImageProcessor />
        </ClientOnly>
      </div>
    </div>
  );
}
