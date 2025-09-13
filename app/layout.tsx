import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "SnapFlow - 专业在线图片处理工具 | 免费图片压缩、格式转换、滤镜美化",
    template: "%s | SnapFlow"
  },
  description: "SnapFlow是一款免费的在线图片处理工具，支持图片压缩、格式转换、尺寸调整、滤镜美化等功能。支持JPEG、PNG、WebP、SVG等多种格式，本地处理保护隐私，一键搞定所有图片需求。",
  keywords: [
    "图片处理", "图片压缩", "格式转换", "在线工具", "图片优化", "WebP转换", 
    "PNG压缩", "JPEG优化", "SVG处理", "图片滤镜", "免费工具", "本地处理",
    "image processing", "image compression", "format conversion", "online tool"
  ],
  authors: [{ name: "SnapFlow Team" }],
  creator: "SnapFlow",
  publisher: "SnapFlow",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://tool.image.lhqs.ink'),
  alternates: {
    canonical: '/',
    languages: {
      'zh-CN': '/',
      'en': '/en',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'zh_CN',
    url: 'https://tool.image.lhqs.ink',
    siteName: 'SnapFlow',
    title: 'SnapFlow - 专业在线图片处理工具',
    description: '免费的在线图片处理工具，支持图片压缩、格式转换、滤镜美化等功能。本地处理，保护隐私，支持多种图片格式。',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'SnapFlow - 专业图片处理工具',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SnapFlow - 专业在线图片处理工具',
    description: '免费的在线图片处理工具，支持图片压缩、格式转换、滤镜美化等功能。本地处理，保护隐私。',
    images: ['/twitter-image.png'],
    creator: '@snapflow_app',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
