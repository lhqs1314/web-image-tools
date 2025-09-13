export interface ImageData {
  dataUrl: string
  width: number
  height: number
  size: number
  format: string
}

export interface ProcessingOptions {
  quality: number
  format: 'jpeg' | 'png' | 'webp' | 'avif' | 'bmp' | 'ico' | 'tiff' | 'gif' | 'svg'
  width: number
  height: number
  maintainAspectRatio: boolean
  rotation: number
  flipHorizontal: boolean
  flipVertical: boolean
  maxFileSize: number
  filter?: string
}