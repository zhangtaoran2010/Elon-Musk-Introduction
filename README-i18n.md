# 国际化配置说明

## 概述
本项目已成功集成了next-intl国际化支持，现在支持英语（en）、中文（cn）和日语（ja）三种语言。

## 主要特性

### 🌍 多语言支持
- **英语 (en)**: 默认语言，直接在根路径 `/` 显示
- **中文 (cn)**: 中文版本，路径为 `/cn` 
- **日语 (ja)**: 日文版本，路径为 `/ja`

### 🔄 路由与重定向
- 英语作为默认语言，直接显示在根路径 `/`，无需语言前缀
- 其他语言使用路径前缀：`/cn`、`/ja`
- 中间件自动处理语言检测和路由
- URL结构：英语 `/[page]`，其他语言 `/[locale]/[page]`

### 🎛️ 语言切换器
- 顶部导航栏包含语言切换下拉菜单
- 支持在当前页面保持路径的情况下切换语言
- 语言选择后自动跳转到对应语言版本

## 文件结构

```
├── src/
│   ├── i18n/
│   │   ├── routing.ts          # 路由配置（localePrefix: 'as-needed'）
│   │   ├── navigation.ts       # 导航API
│   │   └── request.ts          # 请求配置
├── middleware.ts               # 中间件（根目录）
├── messages/
│   ├── en.json                 # 英文翻译（完整）
│   ├── cn.json                 # 中文翻译（完整）
│   └── ja.json                 # 日文翻译（完整）
├── app/
│   └── [locale]/               # 语言路由
│       ├── layout.tsx          # 国际化布局
│       ├── page.tsx            # 首页
│       ├── timeline/           # 时间线页面
│       └── contact/            # 联系页面
└── components/
    ├── navigation.tsx          # 导航组件
    └── language-switcher.tsx   # 语言切换组件
```

## 翻译内容

### ✅ 已完全国际化的部分
- ✅ 导航菜单
- ✅ 首页所有内容
  - 个人信息（标题、副标题、出生日期、出生地）
  - 关于部分
  - 当前职位
  - 教育背景（完整学历信息）
  - 职业亮点（Zip2、PayPal、SpaceX、Tesla）
  - 主要成就（6大成就领域）
  - 核心能力（技能列表）
  - 最新动态（4个项目更新）
  - 页脚引用
- ✅ 语言切换器
- ✅ 时间线页面（标题和副标题）
- ✅ 联系页面完整内容
  - 主要联系方式
  - 社交媒体链接描述
  - 联系指南
  - 期望和最佳实践
  - 励志引言

### 📝 未来可扩展的部分
- 时间线页面的详细事件内容
- 更多互动功能的翻译
- SEO元数据的多语言支持

## 使用方法

### 1. 访问不同语言版本
- 英文：`http://localhost:3000/` （默认，无前缀）
- 中文：`http://localhost:3000/cn`
- 日文：`http://localhost:3000/ja`

### 2. 页面访问示例
- 英文首页：`/`
- 英文时间线：`/timeline`
- 英文联系：`/contact`
- 中文首页：`/cn`
- 中文时间线：`/cn/timeline`
- 中文联系：`/cn/contact`
- 日文首页：`/ja`
- 日文时间线：`/ja/timeline`
- 日文联系：`/ja/contact`

### 3. 语言切换
- 点击右上角的语言切换按钮
- 选择目标语言
- 页面将自动跳转到对应语言版本

### 4. 添加新翻译
1. 在 `messages/[locale].json` 文件中添加新的翻译键值对
2. 在组件中使用 `useTranslations()` Hook
3. 调用 `t('your.translation.key')`

## 技术实现

### 核心依赖
- `next-intl`: Next.js国际化库
- Next.js App Router: 应用路由

### 关键配置
1. **路由配置** (`src/i18n/routing.ts`)
   - 定义支持的语言：`['en', 'cn', 'ja']`
   - 设置默认语言：`en`
   - 配置路径前缀：`localePrefix: 'as-needed'`（默认语言不显示前缀）

2. **中间件** (`middleware.ts`)
   - 位于项目根目录
   - 自动语言检测和路由
   - 处理语言切换重定向

3. **请求配置** (`src/i18n/request.ts`)
   - 加载对应语言的翻译文件
   - 验证语言代码有效性

### 组件国际化示例
```tsx
import { useTranslations } from 'next-intl';

export default function MyComponent() {
  const t = useTranslations('HomePage');
  
  return (
    <div>
      <h1>{t('title')}</h1>
      <p>{t('aboutText')}</p>
      
      {/* 嵌套对象访问 */}
      <p>{t('education.upenn.degree1')}</p>
      
      {/* 数组数据 */}
      {t.raw('skills').map((skill, index) => (
        <span key={index}>{skill}</span>
      ))}
    </div>
  );
}
```

### 翻译结构示例
```json
{
  "HomePage": {
    "title": "Elon Musk",
    "education": {
      "upenn": {
        "title": "University of Pennsylvania",
        "degree1": "B.Sc. Economics (Wharton School)"
      }
    },
    "skills": [
      "Rocket Design & Systems Engineering",
      "Battery & Electric Drivetrain Architecture"
    ]
  }
}
```

## 部署注意事项
- 构建时所有翻译文件都会被打包
- 支持静态导出和服务器端渲染
- 中间件会在每个请求时处理语言路由
- 默认语言（英语）SEO友好，使用简洁URL路径

## 下一步优化建议
1. 实现语言偏好记忆功能（localStorage）
2. 添加更多语言支持
3. 优化SEO元数据的多语言支持
4. 实现语言特定的日期和数字格式化
5. 添加时间线页面详细事件的国际化
6. 实现更高级的翻译功能（复数形式、插值等）

## 启动项目
```bash
pnpm install
pnpm run build
pnpm run dev
```

项目将在 `http://localhost:3000` 启动，默认显示英语版本。通过语言切换器可以访问中文 (`/cn`) 和日语 (`/ja`) 版本。

## 技术特色
- ✅ 完全类型安全的翻译
- ✅ 自动路由处理
- ✅ SEO友好的URL结构
- ✅ 响应式语言切换
- ✅ 嵌套翻译对象支持
- ✅ 数组数据国际化
- ✅ 生产环境优化 