# 天青传说 - The Azure Legend

基于数字孪生视域下文化遗产的数字叙事与活态传承 —— 以宝丰清凉寺汝窑遗址为例

## 项目简介

这是一个交互式的数字叙事项目，通过三个章节展示汝窑的历史、制作工艺和传承：

- **序 · 缘起**：介绍页面
- **壹 · 探秘**：考古发现互动体验
- **贰 · 炼真**：烧制工艺模拟游戏
- **叁 · 传承**：文物展示和认证

## 技术栈

- React 18
- Vite
- Tailwind CSS
- Lucide React (图标库)

## 安装和运行

1. 安装依赖：
```bash
npm install
```

2. 启动开发服务器：
```bash
npm run dev
```

3. 构建生产版本：
```bash
npm run build
```

4. 预览生产版本：
```bash
npm run preview
```

## 项目结构

```
leah/
├── src/
│   ├── App.jsx          # 主应用组件
│   ├── main.jsx         # 入口文件
│   └── index.css        # 全局样式
├── index.html           # HTML 模板
├── package.json         # 项目配置
├── vite.config.js       # Vite 配置
├── tailwind.config.js   # Tailwind 配置
└── postcss.config.js    # PostCSS 配置
```

## 功能说明

### 第一章：尘封的地层
- 模拟考古挖掘场景
- 点击土层中的异常点发现天青残片

### 第二章：烈火炼真
- 烧制工艺模拟游戏
- 控制温度和气氛（氧化/还原）
- 成功条件：温度 1190-1260°C，还原气氛

### 第三章：薪火相传
- 展示真实文物图片
- 根据游戏表现授予职称认证

## 浏览器支持

现代浏览器（Chrome, Firefox, Safari, Edge）

