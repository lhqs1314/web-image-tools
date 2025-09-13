export const defaultLocale = 'en'
export const locales = ['en', 'zh'] as const
export type Locale = typeof locales[number]

export const translations = {
  en: {
    // Header
    brand: 'SnapFlow',
    tagline: 'Professional image processing tool',
    features: {
      allFormats: 'All Formats Supported',
      localProcessing: 'Local Processing',
      oneClick: 'One-Click Solution'
    },
    
    // Upload
    uploadTitle: 'Start Processing Images',
    uploadSubtitle: 'Drag & drop to upload instantly',
    dragDropText: 'Drag & drop your image here',
    browseText: 'or click to browse files',
    
    // Preview
    imagePreview: 'Image Preview',
    realTimeComparison: 'Real-time comparison',
    reselect: '🔄 Reselect',
    original: 'Original',
    processed: 'Processed',
    processing: 'Processing...',
    processComplete: '✨ Complete',
    waitingProcess: '⚡ Waiting',
    downloadOriginal: 'Download Original',
    downloadProcessed: 'Download Processed',
    compressed: 'compressed',
    enlarged: 'enlarged',
    clickProcess: '👆 Click "Process Now" to see results',
    
    // Processing Controls
    processingSettings: 'Processing Settings',
    quickPresets: 'Quick Presets',
    presets: {
      highQuality: 'High Quality',
      balanced: 'Balanced',
      smallFile: 'Small File',
      maxCompress: 'Max Compress'
    },
    format: 'Format',
    quality: 'Quality',
    allFormatsSupported: '(All formats supported)',
    smartCompressionNote: '✨ Smart compression algorithm, compatible with all image formats',
    processNow: 'Process Now',
    processingInProgress: 'Processing...',
    advancedSettings: 'Advanced Settings',
    width: 'Width',
    height: 'Height',
    auto: 'Auto',
    maintainAspectRatio: 'Maintain aspect ratio',
    flipHorizontal: 'Flip horizontal',
    flipVertical: 'Flip vertical',
    rotationAngle: 'Rotation angle',
    fileSizeLimit: 'Size limit (KB)',
    noLimit: 'No limit',
    autoOptimize: '💫 Auto optimize, supports size control for all formats',
    
    // Format descriptions
    formats: {
      jpeg: 'Universal format, high compression',
      png: 'Lossless compression, supports transparency',
      webp: 'Modern format, best compression',
      avif: 'New standard, ultra-high compression',
      svg: 'Vector format, infinite scaling',
      bmp: 'Bitmap format, no compression',
      ico: 'Icon format, multi-size',
      tiff: 'Professional format, high quality',
      gif: 'Animation support, limited colors'
    },
    
    // Advanced Features
    filters: 'Filters',
    batchProcessing: 'Batch Processing',
    filterTypes: {
      none: 'Original',
      grayscale: 'Grayscale',
      sepia: 'Sepia',
      vintage: 'Vintage',
      bright: 'Brighten',
      dark: 'Darken',
      warm: 'Warm',
      cool: 'Cool',
      invert: 'Invert',
      blur: 'Blur',
      sharpen: 'Sharpen',
      contrast: 'Contrast'
    },
    
    // File info
    size: 'Size',
    dimensions: 'Dimensions',
    fileSize: 'File Size',
    format: 'Format',
    download: 'Download',
    downloadOriginal: 'Download Original',
    
    // Additional processing text
    processingSettings: 'Processing Settings',
    selectFilter: 'Select a filter and click "Process Now" to see results',
    originalImage: '📷 Original Image',
    downloading: 'Download Original',
    processingStatus: {
      processing: '⏳ Processing',
      complete: '✨ Complete', 
      waiting: '⚡ Waiting'
    },
    downloadProcessedImage: 'Download Processed',
    originalImage: 'Original Image',
    compressed: 'Compressed',
    enlarged: 'Enlarged'
  },
  
  zh: {
    // Header
    brand: 'SnapFlow',
    tagline: '专业图片处理工具',
    features: {
      allFormats: '支持主流图片格式',
      localProcessing: '本地处理',
      oneClick: '一键搞定'
    },
    
    // Upload
    uploadTitle: '开始处理图片 🚀',
    uploadSubtitle: '拖拽上传，即刻处理',
    dragDropText: '拖拽图片到此处',
    browseText: '或点击选择文件',
    
    // Preview
    imagePreview: '图片预览',
    realTimeComparison: '实时对比效果',
    reselect: '重新选择',
    original: '原图',
    processed: '处理后',
    processing: '正在处理',
    processComplete: '处理完成',
    waitingProcess: '等待处理',
    downloadOriginal: '下载原图',
    downloadProcessed: '下载处理后',
    compressed: '压缩了',
    enlarged: '增大了',
    clickProcess: '点击右侧"立即处理"查看效果',
    
    // Processing Controls
    processingSettings: '处理设置',
    quickPresets: '快速预设',
    presets: {
      highQuality: '高质量',
      balanced: '平衡',
      smallFile: '小文件',
      maxCompress: '极限压缩'
    },
    format: '格式',
    quality: '质量',
    allFormatsSupported: '(支持所有格式)',
    smartCompressionNote: '✨ 智能压缩算法，适配所有图片格式',
    processNow: '立即处理',
    processingInProgress: '处理中...',
    advancedSettings: '高级设置',
    width: '宽度',
    height: '高度',
    auto: '自动',
    maintainAspectRatio: '保持宽高比',
    flipHorizontal: '水平翻转',
    flipVertical: '垂直翻转',
    rotationAngle: '旋转角度',
    fileSizeLimit: '大小限制(KB)',
    noLimit: '无限制',
    autoOptimize: '💫 自动优化，支持所有格式的大小控制',
    
    // Format descriptions
    formats: {
      jpeg: '通用格式，压缩率高',
      png: '无损压缩，支持透明',
      webp: '现代格式，最佳压缩',
      avif: '新标准，极高压缩',
      svg: '矢量格式，无限缩放',
      bmp: '位图格式，无压缩',
      ico: '图标格式，多尺寸',
      tiff: '专业格式，高质量',
      gif: '动画支持，有限色彩'
    },
    
    // Advanced Features
    filters: '滤镜',
    batchProcessing: '批量处理',
    filterTypes: {
      none: '原图',
      grayscale: '黑白',
      sepia: '怀旧',
      vintage: '复古',
      bright: '增亮',
      dark: '变暗',
      warm: '暖色',
      cool: '冷色',
      invert: '反色',
      blur: '模糊',
      sharpen: '锐化',
      contrast: '对比'
    },
    
    // File info
    size: '大小', 
    dimensions: '尺寸',
    fileSize: '大小',
    format: '格式',
    download: '下载',
    downloadOriginal: '下载原图',
    
    // Additional processing text
    processingSettings: '处理设置',
    selectFilter: '选择滤镜后点击"立即处理"查看效果',
    originalImage: '📷 原始图片',
    downloading: '下载原图',
    processingStatus: {
      processing: '⏳ 正在处理',
      complete: '✨ 处理完成',
      waiting: '⚡ 等待处理'
    },
    downloadProcessedImage: '💾 下载处理后',
    originalImage: '📷 原始图片',
    compressed: '📉 压缩了',
    enlarged: '📈 增大了'
  }
}

export function getTranslation(locale: Locale) {
  return translations[locale]
}