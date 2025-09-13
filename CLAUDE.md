# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

### Development
- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build production version with Turbopack  
- `npm start` - Start production server
- `npm run lint` - Run ESLint for code linting

### Package Management
- `npm install` - Install dependencies

## Architecture Overview

This is a Next.js 15 application called "SnapFlow" - a modern image processing web tool that performs all operations client-side for privacy protection.

### Core Technologies
- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript with strict mode
- **Styling**: Tailwind CSS 4
- **Image Processing**: Canvas API + browser-image-compression library
- **Internationalization**: Custom LanguageContext for Chinese/English support

### Project Structure
```
app/                    # Next.js App Router pages
├── layout.tsx         # Root layout with metadata and font configuration
├── page.tsx          # Main application page
├── globals.css       # Global Tailwind styles
└── [seo files]       # manifest.ts, sitemap.ts, robots.ts

components/            # React components
├── ImageProcessor.tsx    # Main orchestrator component
├── ImageUpload.tsx      # File upload with drag-and-drop
├── ProcessingControls.tsx # Quality, format, preset controls
├── AdvancedFeatures.tsx  # Rotation, flip, resize controls
├── ImagePreview.tsx     # Before/after image display
├── LanguageSwitcher.tsx # Language toggle component
└── ClientOnly.tsx       # Client-side rendering wrapper

contexts/
└── LanguageContext.tsx  # Internationalization context

types/
└── image.ts            # TypeScript interfaces for ImageData and ProcessingOptions
```

### Key Features
- **Image Compression**: Quality-based compression with intelligent file size targeting
- **Format Conversion**: Support for JPEG, PNG, WebP, AVIF, BMP, ICO, TIFF, GIF, SVG
- **Image Transformations**: Resize, rotate (0°/90°/180°/270°), horizontal/vertical flip
- **Filter Effects**: 12 built-in filters (B&W, vintage, warm/cold tones, blur, sharpen, etc.)
- **Client-side Processing**: All operations performed locally using Canvas API
- **Responsive Design**: Mobile-first with glass morphism UI effects

### Important Implementation Details

#### Path Aliases
- Uses `@/*` alias pointing to project root (configured in tsconfig.json)

#### Image Processing Pipeline
1. File upload via drag-drop or file picker
2. Canvas-based transformation (rotation, flip, resize)
3. Filter application using pixel manipulation
4. Format conversion and compression via browser-image-compression
5. Quality/size optimization with automatic format switching if needed

#### State Management
- Component-level state using React hooks
- Global language state via Context API
- No external state management library

#### TypeScript Configuration
- Strict mode enabled
- ES2017 target with modern library support
- Incremental compilation for faster builds

### SEO & Metadata
The application includes comprehensive SEO optimization:
- Open Graph and Twitter Card metadata
- Multi-language support (zh-CN, en)
- Sitemap and robots.txt generation
- Canonical URLs and structured data

### Development Notes
- Uses Turbopack for faster development builds
- Client-side only rendering for image processing components
- Suppresses hydration warnings where necessary for client-side features
- Custom fonts: Geist Sans and Geist Mono from Next.js font optimization