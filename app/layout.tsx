import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { LanguageProvider } from "@/contexts/LanguageContext";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next"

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
    default: "SnapFlow - Professional Image Processing Tool | Free Image Compression, Format Conversion & Filters",
    template: "%s | SnapFlow"
  },
  description: "SnapFlow is a free online image processing tool that supports image compression, format conversion, resizing, and filter effects. Supports JPEG, PNG, WebP, SVG and more formats with local processing to protect privacy. One-click solution for all your image needs.",
  keywords: [
    "image processing", "image compression", "format conversion", "online tool", "image optimization", "WebP converter", 
    "PNG compression", "JPEG optimization", "SVG processing", "image filters", "free tool", "local processing",
    "图片处理", "图片压缩", "格式转换", "在线工具"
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
    title: 'SnapFlow - Professional Image Processing Tool',
    description: 'Free online image processing tool that supports image compression, format conversion, and filter effects. Local processing protects privacy, supports multiple image formats.',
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
    title: 'SnapFlow - Professional Image Processing Tool',
    description: 'Free online image processing tool that supports image compression, format conversion, and filter effects. Local processing protects privacy.',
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
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        suppressHydrationWarning
      >
        <LanguageProvider>
          {children}
        </LanguageProvider>
         <Analytics />
      </body>
    </html>
  );
}
