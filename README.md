# PixelCraft ✨

一个现代化的在线图片处理工具，基于 Next.js 和 Canvas API 构建，提供专业的图片处理功能。

![PixelCraft Preview](https://img.shields.io/badge/PixelCraft-图片处理工具-violet?style=for-the-badge&logo=image)

## 🌟 核心特性

### 📸 图片压缩
- **质量压缩**: 10-100% 质量调节
- **尺寸压缩**: 自定义宽高尺寸
- **智能压缩**: 自动调整质量以达到目标文件大小
- **快速预设**: 高质量、平衡、小文件、极限压缩模式

### 🎨 格式转换
支持主流图片格式互转：
- **JPEG** - 通用格式，高压缩率
- **PNG** - 无损压缩，支持透明
- **WebP** - 现代格式，最佳压缩比
- **AVIF** - 新标准，极高压缩率
- **BMP** - 位图格式，无压缩
- **ICO** - 图标格式，多尺寸支持
- **TIFF** - 专业格式，高质量
- **GIF** - 动画支持，有限色彩

### 🔄 图片变换
- **智能缩放**: 按比例或自定义尺寸
- **角度旋转**: 0°、90°、180°、270° 精确旋转
- **翻转操作**: 水平/垂直翻转

### 🎭 创意滤镜
12种专业滤镜效果：
- 🔄 **原图** - 保持原始效果
- ⚫ **黑白** - 经典黑白效果
- 🟫 **怀旧** - 复古怀旧色调
- 📸 **复古** - 胶片复古风格
- ☀️ **增亮** - 提升图片亮度
- 🌙 **变暗** - 降低图片亮度
- 🔥 **暖色** - 温暖色调效果
- ❄️ **冷色** - 清冷色调效果
- 🔄 **反色** - 颜色反转效果
- 🌫️ **模糊** - 柔化模糊效果
- 🔪 **锐化** - 增强图片锐度
- 📊 **对比** - 提升对比度

## 🚀 快速开始

### 环境要求
- Node.js 18.x 或更高版本
- npm/yarn/pnpm

### 安装依赖
```bash
npm install
# 或
yarn install
# 或
pnpm install
```

### 启动开发服务器
```bash
npm run dev
# 或
yarn dev
# 或
pnpm dev
```

打开浏览器访问 [http://localhost:3000](http://localhost:3000) 查看应用。

### 构建生产版本
```bash
npm run build
npm start
```

## 💡 使用指南

### 基础操作
1. **上传图片**: 拖拽图片到上传区域或点击选择文件
2. **选择预设**: 选择高质量、平衡、小文件或极限压缩模式
3. **调整参数**: 根据需要调整格式、质量等参数
4. **应用滤镜**: 选择喜欢的滤镜效果
5. **处理图片**: 点击"开始处理"按钮
6. **下载结果**: 处理完成后下载优化后的图片

### 高级设置
- **自定义尺寸**: 设置具体的宽度和高度
- **保持比例**: 自动维持图片宽高比
- **旋转角度**: 精确控制旋转角度
- **翻转操作**: 水平或垂直翻转图片
- **文件大小限制**: 设置最大文件大小自动压缩

## 🛠 技术栈

- **前端框架**: Next.js 15
- **开发语言**: TypeScript
- **样式框架**: Tailwind CSS 4
- **图片处理**: Canvas API + browser-image-compression
- **压缩引擎**: 专业图片压缩库
- **UI 组件**: React Hooks
- **部署平台**: Vercel (推荐)

## 📁 项目结构

```
web-image-tools/
├── app/                    # Next.js App Router
│   ├── globals.css        # 全局样式
│   ├── layout.tsx         # 布局组件
│   └── page.tsx          # 主页面
├── components/            # React 组件
│   ├── ImageProcessor.tsx # 主处理组件
│   ├── ImageUpload.tsx   # 上传组件
│   ├── ImagePreview.tsx  # 预览组件
│   ├── ProcessingControls.tsx # 控制面板
│   └── AdvancedFeatures.tsx   # 高级功能
├── types/                 # TypeScript 类型
│   └── image.ts          # 图片相关类型
└── public/               # 静态资源
```

## 🎯 设计理念

### 用户友好
- **直观操作**: 拖拽上传，一键处理
- **实时预览**: 处理前后对比显示
- **智能预设**: 快速选择常用配置
- **渐进式**: 基础功能简单，高级功能可选

### 性能优化
- **客户端处理**: 保护用户隐私，无需上传服务器
- **响应式设计**: 完美适配移动端和桌面端
- **现代技术**: 使用最新的Web标准和API

### 视觉设计
- **现代UI**: 玻璃拟态效果，渐变色彩
- **流畅动画**: 平滑的交互动画
- **暗色模式**: 自动适配系统主题

## 🔧 自定义配置

### 添加新滤镜
在 `components/ImageProcessor.tsx` 的 `applyFilter` 函数中添加新的滤镜效果：

```typescript
case 'your-filter':
  for (let i = 0; i < data.length; i += 4) {
    // 处理像素数据
    data[i] = Math.min(255, data[i] * factor)
    // ...
  }
  break
```

### 扩展支持格式
在 `types/image.ts` 中添加新的格式类型：

```typescript
format: 'jpeg' | 'png' | 'webp' | 'your-format'
```

## 🚀 部署

### Vercel 部署
1. 推送代码到 GitHub
2. 连接 Vercel 账户
3. 导入项目并部署

### 自定义部署
```bash
npm run build
npm start
```

## 📝 更新日志

### v3.0.0 (最新)
- 🔥 **重大突破**: 集成专业图片处理引擎
- ✨ **全格式支持**: PNG、BMP、GIF等所有格式现在都支持质量压缩
- 🎯 **智能大小控制**: 所有格式都支持精确的文件大小限制
- 🧠 **自动格式转换**: 必要时自动转换格式以达到压缩目标
- ⚡ **性能优化**: 更快的处理速度和更好的压缩效果
- 🎨 **一屏操作**: 完全重新设计的UI，零滚动操作
- 📊 **实时对比**: 处理完成自动显示原图vs结果对比

### v2.0.0
- ✨ 重新设计用户界面，提升操作便利性
- 🎨 新增12种专业滤镜效果
- 📁 支持8种主流图片格式
- 🚀 添加快速预设模式
- 📱 优化移动端体验
- 🌙 完善暗色模式支持

### v1.0.0
- 🎉 初始版本发布
- 📸 基础图片压缩功能
- 🔄 图片格式转换
- 🎭 简单滤镜效果

## 🤝 贡献指南

欢迎提交 Issue 和 Pull Request！

1. Fork 项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开 Pull Request

## 📄 许可证

本项目基于 MIT 许可证开源 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 🙏 致谢

- [Next.js](https://nextjs.org/) - React 应用框架
- [Tailwind CSS](https://tailwindcss.com/) - CSS 框架
- [Canvas API](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API) - 图片处理核心

---

<div align="center">

**[在线体验](http://localhost:3000) | [报告问题](https://github.com/user/web-image-tools/issues) | [功能建议](https://github.com/user/web-image-tools/discussions)**

Made with ❤️ by PixelCraft Team

</div>
