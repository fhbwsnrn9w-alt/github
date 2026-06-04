
## 1. Architecture Design
```mermaid
graph TD
    A[前端 React 应用] --> B[后端 Express 服务器]
    B --> C[命令行工具 Node.js]
    B --> D[数据处理模块]
    D --> E[数据清洗去重]
    D --> F[排序分析]
    D --> G[性价比计算]
    A --> H[数据可视化 Chart.js]
    C --> I[模拟数据采集器]
```

## 2. Technology Description
- **前端**: React@18 + TypeScript + tailwindcss@3 + Vite
- **后端**: Express@4 + TypeScript
- **命令行工具**: Node.js + TypeScript
- **数据可视化**: Chart.js
- **状态管理**: Zustand
- **路由**: React Router DOM
- **初始化工具**: vite-init

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | 首页，包含搜索功能和数据示例展示 |
| /products | 商品列表页，展示采集到的商品数据 |
| /compare | 商品对比页，多商品横向对比 |
| /trends | 价格趋势页，价格历史图表 |
| /recommend | 性价比推荐页，智能推荐商品 |

## 4. API Definitions

### Type Definitions
```typescript
interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  sales: number;
  shopRating: number;
  platform: 'jd' | 'taobao' | 'pinduoduo';
  url: string;
  imageUrl?: string;
  shopName: string;
  description?: string;
  collectedAt: Date;
}

interface SearchRequest {
  keyword: string;
  platforms: ('jd' | 'taobao' | 'pinduoduo')[];
}

interface SearchResponse {
  products: Product[];
  total: number;
}

interface PriceHistory {
  productId: string;
  history: { date: Date; price: number }[];
}

interface PriceComparison {
  products: Product[];
  lowestPrice: number;
  highestPrice: number;
  averagePrice: number;
}

interface Recommendation {
  product: Product;
  score: number;
  reason: string;
}
```

### API Endpoints
- `POST /api/search`: 搜索商品
- `GET /api/products`: 获取商品列表
- `GET /api/products/:id`: 获取单个商品详情
- `GET /api/products/:id/history`: 获取商品价格历史
- `POST /api/compare`: 商品对比
- `GET /api/recommend`: 获取性价比推荐

## 5. Server Architecture Diagram
```mermaid
graph TD
    A[Controller层] --> B[Service层]
    B --> C[ScraperService]
    B --> D[DataProcessorService]
    B --> E[RecommendationService]
    C --> F[模拟采集器]
    D --> G[数据清洗]
    D --> H[去重处理]
    D --> I[排序分析]
```

## 6. Data Model
### 6.1 核心数据结构

**Product 商品数据**:
- id: 唯一标识
- name: 商品名称
- price: 当前价格
- originalPrice: 原价
- sales: 销量
- shopRating: 店铺评分
- platform: 平台 (jd/taobao/pinduoduo)
- url: 商品链接
- imageUrl: 商品图片
- shopName: 店铺名称
- description: 商品描述
- collectedAt: 采集时间

**PriceHistory 价格历史**:
- productId: 商品ID
- history: 历史价格记录数组

### 6.2 初始化模拟数据
应用启动时会预置一组示例数据，包含不同平台的商品信息，用于演示功能。

## 7. Command Line Tool
- 文件名: `scraper-cli.ts`
- 功能: 命令行调用采集工具
- 用法: `npm run cli -- --keyword "手机" --platforms jd,taobao`
- 输出: JSON格式的商品数据
