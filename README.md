# Polar Code 極化碼教學網站

一個互動式的 Polar Code（極化碼）教學平台，涵蓋從基礎概念到編解碼實現的完整內容。

## 🌟 特色功能

- 📚 **系統化學習內容** - 從信道極化到 SC 解碼
- 📐 **數學公式渲染** - 使用 KaTeX 完美顯示複雜數學公式
- 🖱️ **互動可視化** - 信道極化、編碼、解碼互動演示
- 📜 **歷史發展** - 從 2009 年到 5G 標準化歷程
- 🎨 **現代 UI 設計** - 深色主題、流暢動畫、響應式設計

## 🚀 快速開始

```bash
# 安裝依賴
npm install

# 啟動開發服務器
npm run dev

# 構建生產版本
npm run build

# 部署到 GitHub Pages
npm run deploy
```

## 📁 項目結構

```
polar-code-learning/
├── src/
│   ├── components/
│   │   ├── Layout.tsx       # 主佈局和導航
│   │   ├── Card.tsx         # 卡片組件
│   │   ├── CodeBlock.tsx    # 代碼塊組件
│   │   └── MathBlock.tsx    # 數學公式組件
│   ├── pages/
│   │   ├── Home.tsx         # 首頁
│   │   ├── Basics.tsx       # 基礎概念
│   │   ├── Encoding.tsx     # 編碼原理
│   │   ├── Decoding.tsx     # 解碼原理
│   │   ├── History.tsx      # 歷史發展
│   │   └── InteractiveDemo.tsx # 互動演示
│   ├── App.tsx
│   └── main.tsx
└── package.json
```

## 🛠 技術棧

- **React 18** - UI 框架
- **TypeScript** - 類型安全
- **Vite** - 構建工具
- **React Router** - 路由管理
- **Framer Motion** - 動畫庫
- **KaTeX** - 數學公式渲染
- **Lucide React** - 圖標庫

## 📖 學習內容

### 1. 基礎概念
- Polar Code 介紹
- 信道極化現象
- Bhattacharyya 參數
- 碼長與極化

### 2. 編碼原理
- 生成矩陣構造
- Kronecker 積
- 編碼過程
- 凍結比特選擇

### 3. 解碼原理
- Successive Cancellation 解碼
- Likelihood Ratio 計算
- 遞歸算法
- 複雜度分析

### 4. 歷史發展
- Erdal Arıkan 的開創性工作
- 5G 標準化歷程
- 與其他編碼方案對比

## 📄 許可證

MIT
