'use client'

import ImageProcessor from '@/components/ImageProcessor'
import ClientOnly from '@/components/ClientOnly'
import LanguageSwitcher from '@/components/LanguageSwitcher'
import { useLanguage } from '@/contexts/LanguageContext'
import Script from 'next/script'
import Image from 'next/image'

export default function Home() {
  const { t } = useLanguage()
  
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
            <Image 
              src="/logo.png" 
              alt="SnapFlow Logo" 
              width={40}
              height={40}
              className="w-8 h-8 md:w-10 md:h-10"
            />
            <h1 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-violet-700 via-purple-600 to-cyan-600 dark:from-violet-400 dark:via-purple-400 dark:to-cyan-400 bg-clip-text text-transparent">
              {t.brand}
            </h1>
            <span className="text-lg">✨</span>
          </div>
          
          {/* 亮点标签和语言切换 */}
          <div className="hidden md:flex items-center space-x-3">
            <LanguageSwitcher />
            <div className="flex items-center space-x-2 px-3 py-1.5 bg-gradient-to-r from-green-100 to-emerald-100 dark:from-green-900/30 dark:to-emerald-900/30 rounded-full border border-green-200 dark:border-green-700">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              <span className="text-xs font-medium text-green-700 dark:text-green-300">{t.features.allFormats}</span>
            </div>
            <div className="flex items-center space-x-2 px-3 py-1.5 bg-gradient-to-r from-blue-100 to-cyan-100 dark:from-blue-900/30 dark:to-cyan-900/30 rounded-full border border-blue-200 dark:border-blue-700">
              <span className="text-xs">🛡️</span>
              <span className="text-xs font-medium text-blue-700 dark:text-blue-300">{t.features.localProcessing}</span>
            </div>
            <div className="flex items-center space-x-2 px-3 py-1.5 bg-gradient-to-r from-violet-100 to-purple-100 dark:from-violet-900/30 dark:to-purple-900/30 rounded-full border border-violet-200 dark:border-violet-700">
              <span className="text-xs">⚡</span>
              <span className="text-xs font-medium text-violet-700 dark:text-violet-300">{t.features.oneClick}</span>
            </div>
          </div>
          
          {/* 移动端显示 */}
          <div className="md:hidden flex flex-col items-end space-y-2">
            <LanguageSwitcher />
            <div className="text-xs text-gray-600 dark:text-gray-400 font-medium">{t.tagline}</div>
            <div className="flex items-center justify-end space-x-1">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
              <span className="text-xs text-green-600 dark:text-green-400">{t.features.localProcessing}</span>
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
      
      {/* 结构化数据标记 */}
      <Script
        id="structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            "name": "SnapFlow",
            "description": "专业的在线图片处理工具，支持图片压缩、格式转换、滤镜美化等功能",
            "url": "https://tool.image.lhqs.ink",
            "applicationCategory": "MultimediaApplication",
            "operatingSystem": "Web Browser",
            "offers": {
              "@type": "Offer",
              "price": "0",
              "priceCurrency": "CNY"
            },
            "featureList": [
              "图片压缩优化",
              "格式转换 (JPEG, PNG, WebP, SVG, AVIF)",
              "尺寸调整和缩放",
              "图片滤镜和美化",
              "本地处理保护隐私",
              "一键操作无需注册"
            ],
            "screenshot": "https://tool.image.lhqs.ink/screenshot.png",
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "4.8",
              "ratingCount": "1250",
              "bestRating": "5",
              "worstRating": "1"
            },
            "author": {
              "@type": "Organization",
              "name": "SnapFlow Team",
              "url": "https://tool.image.lhqs.ink"
            },
            "publisher": {
              "@type": "Organization",
              "name": "SnapFlow",
              "logo": {
                "@type": "ImageObject",
                "url": "https://tool.image.lhqs.ink/logo.png",
                "width": 512,
                "height": 512
              }
            },
            "dateCreated": "2024-01-01",
            "dateModified": "2024-09-13",
            "inLanguage": "zh-CN",
            "isAccessibleForFree": true,
            "license": "https://creativecommons.org/licenses/by/4.0/"
          })
        }}
      />
      
      {/* FAQ 结构化数据 */}
      <Script
        id="faq-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "SnapFlow支持哪些图片格式？",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "SnapFlow支持JPEG、PNG、WebP、AVIF、SVG、BMP、ICO、TIFF、GIF等多种主流图片格式，可以在这些格式之间自由转换。"
                }
              },
              {
                "@type": "Question",
                "name": "使用SnapFlow处理图片安全吗？",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "完全安全。SnapFlow采用本地处理技术，所有图片处理都在您的浏览器中完成，不会上传到服务器，完全保护您的隐私。"
                }
              },
              {
                "@type": "Question",
                "name": "SnapFlow是免费的吗？",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "是的，SnapFlow完全免费使用，无需注册或登录，打开网页即可使用所有功能。"
                }
              },
              {
                "@type": "Question",
                "name": "SnapFlow可以压缩图片大小吗？",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "可以。SnapFlow提供智能压缩功能，可以调节图片质量、设置文件大小限制，轻松实现图片优化。"
                }
              }
            ]
          })
        }}
      />
    </div>
  );
}
