# 多语种沉浸式学习平台 — 技术架构文档

## 1. 架构设计

采用纯前端单页应用架构，使用 React + Vite 构建，数据通过 LocalStorage 持久化与 Mock 数据驱动，无需后端服务即可独立运行。

```mermaid
flowchart TB
    subgraph 用户层
        Browser["浏览器"]
    end

    subgraph 前端层
        Router["React Router"]
        Pages["页面组件
        首页 / 课程 / 学习 / 个人 / 社区 / 登录"]
        Components["共享组件
        导航 / 卡片 / 按钮 / 图表"]
        Hooks["自定义 Hooks
        useAuth / useProgress / useLocalStorage"]
    end

    subgraph 数据层
        MockData["Mock 数据集
        课程 / 单词 / 语法 / 听力"]
        LocalStorage["LocalStorage
        用户状态 / 学习进度 / 成就"]
        Context["React Context
        AuthContext / ProgressContext"]
    end

    Browser --> Router
    Router --> Pages
    Pages --> Components
    Pages --> Hooks
    Hooks --> Context
    Context --> LocalStorage
    Pages --> MockData
```

## 2. 技术描述

- **前端框架**：React 18 + TypeScript
- **构建工具**：Vite 5
- **样式方案**：Tailwind CSS 3 + CSS Variables（设计令牌）
- **路由**：React Router DOM v6
- **动画**：Framer Motion（页面转场、组件动画、手势交互）
- **图标**：Lucide React
- **状态管理**：React Context + useReducer（用户认证、学习进度）
- **数据持久化**：LocalStorage（用户登录态、学习记录、成就状态）
- **图表**：原生 SVG + CSS（雷达图、学习曲线）
- **字体**：Google Fonts（Playfair Display、DM Sans、Noto Serif SC）
- **初始化工具**：`npm create vite@latest`

## 3. 路由定义

| 路由 | 用途 |
|------|------|
| `/` | 首页：品牌展示、语言入口、每日一句、社区动态 |
| `/courses` | 课程中心：课程列表、筛选、章节详情 |
| `/learn/vocabulary` | 单词记忆：闪卡练习与间隔重复反馈 |
| `/learn/grammar` | 语法练习：选择题与即时反馈 |
| `/learn/speaking` | 口语跟读：录音模拟与波形对比 |
| `/learn/listening` | 听力训练：音频播放与听写输入 |
| `/profile` | 个人中心：仪表盘、成就墙、能力雷达 |
| `/community` | 社区交流：动态流、排行榜 |
| `/login` | 登录/注册：表单切换与验证 |

## 4. 数据模型

### 4.1 实体关系图

```mermaid
erDiagram
    USER ||--o{ PROGRESS : has
    USER ||--o{ ACHIEVEMENT : unlocks
    USER ||--o{ ACTIVITY : creates
    COURSE ||--|{ CHAPTER : contains
    CHAPTER ||--|{ EXERCISE : contains
    EXERCISE ||--o{ VOCABULARY : includes
    EXERCISE ||--o{ GRAMMAR : includes
    EXERCISE ||--o{ LISTENING : includes

    USER {
        string id
        string email
        string nickname
        string avatar
        date joinDate
        number dailyGoal
    }

    COURSE {
        string id
        string language
        string level
        string title
        string description
        string coverImage
        number totalChapters
        number estimatedHours
    }

    CHAPTER {
        string id
        string courseId
        string title
        number order
        number estimatedMinutes
        boolean isLocked
    }

    PROGRESS {
        string userId
        string chapterId
        number completionPercent
        date lastStudyDate
        number studyMinutes
    }

    VOCABULARY {
        string id
        string chapterId
        string word
        string reading
        string meaning
        string exampleSentence
        string difficulty
    }

    GRAMMAR {
        string id
        string chapterId
        string question
        array options
        number correctIndex
        string explanation
    }

    LISTENING {
        string id
        string chapterId
        string audioUrl
        string transcript
        array fillBlanks
        number playbackSpeed
    }

    ACHIEVEMENT {
        string id
        string title
        string description
        string icon
        string condition
        boolean unlocked
        date unlockDate
    }

    ACTIVITY {
        string id
        string userId
        string type
        string content
        date timestamp
        number likes
    }
```

### 4.2 Mock 数据设计

平台使用预置的丰富 Mock 数据，涵盖以下维度：

- **用户数据**：1 个默认演示用户（已登录状态），包含基础信息、学习偏好
- **课程数据**：
  - 英语课程：6 个级别（A1-C2），每级别 4-6 个章节
  - 日语课程：5 个级别（N5-N1），每级别 4-5 个章节
  - 韩语课程：4 个级别（1-4级），每级别 4-5 个章节
- **单词数据**：每章节 10-15 个单词，含释义、例句、读音
- **语法数据**：每章节 5-8 道选择题，含即时解析
- **听力数据**：每章节 2-3 段音频材料，支持多语速（使用占位音频与模拟播放）
- **成就数据**：12 枚徽章，涵盖首次学习、连续打卡、词汇突破、语法精通等维度
- **社区动态**：15 条模拟动态，涵盖学习打卡、成就分享、互助问答
- **排行榜数据**：20 位模拟用户，按周/月/总维度排列

### 4.3 LocalStorage 持久化结构

```typescript
interface StoredData {
  auth: {
    isLoggedIn: boolean;
    user: User;
    token: string;
  };
  progress: {
    [chapterId: string]: {
      completionPercent: number;
      lastStudyDate: string;
      studyMinutes: number;
    };
  };
  achievements: string[]; // 已解锁成就 ID 列表
  vocabularyProgress: {
    [wordId: string]: {
      familiarity: 'known' | 'vague' | 'forgotten';
      nextReviewDate: string;
      reviewCount: number;
    };
  };
  settings: {
    dailyGoal: number;
    preferredLanguage: 'en' | 'ja' | 'ko';
    theme: 'light' | 'dark';
  };
}
```

## 5. 组件架构

### 5.1 共享组件清单

| 组件名 | 用途 | 位置 |
|--------|------|------|
| `Navbar` | 顶部导航，响应式，移动端收起步 | `components/layout/Navbar.tsx` |
| `MobileNav` | 底部 Tab 导航（移动端） | `components/layout/MobileNav.tsx` |
| `LanguageCard` | 语言入口卡片（首页/课程） | `components/common/LanguageCard.tsx` |
| `CourseCard` | 课程展示卡片 | `components/common/CourseCard.tsx` |
| `ChapterList` | 章节列表 | `components/common/ChapterList.tsx` |
| `FlashCard` | 3D 翻转单词闪卡 | `components/learn/FlashCard.tsx` |
| `GrammarQuiz` | 语法选择题组件 | `components/learn/GrammarQuiz.tsx` |
| `AudioPlayer` | 自定义音频播放器 | `components/learn/AudioPlayer.tsx` |
| `RadarChart` | 五维能力雷达图（SVG） | `components/charts/RadarChart.tsx` |
| `LineChart` | 周学习曲线图（SVG） | `components/charts/LineChart.tsx` |
| `AchievementBadge` | 成就徽章展示 | `components/profile/AchievementBadge.tsx` |
| `ActivityCard` | 社区动态卡片 | `components/community/ActivityCard.tsx` |
| `LeaderboardItem` | 排行榜条目 | `components/community/LeaderboardItem.tsx` |
| `AuthForm` | 登录/注册/找回密码表单 | `components/auth/AuthForm.tsx` |
| `ProgressBar` | 进度条（多色/渐变） | `components/common/ProgressBar.tsx` |
| `ConfettiEffect` | 完成庆祝动效（CSS） | `components/effects/ConfettiEffect.tsx` |

### 5.2 Context 设计

| Context | 管理状态 | 作用范围 |
|---------|----------|----------|
| `AuthContext` | 登录态、用户信息、登录/登出/注册方法 | 全局 |
| `ProgressContext` | 学习进度、成就状态、词汇熟悉度 | 全局 |
| `ThemeContext` | 主题模式（light/dark） | 全局 |

## 6. 关键交互实现方案

### 6.1 闪卡翻转

- 使用 CSS `transform: rotateY()` 实现 3D 翻转
- `preserve-3d` 开启 3D 空间，正反面使用 `backface-visibility: hidden`
- 点击切换状态，Framer Motion 驱动 `rotateY` 动画（400ms ease-in-out）

### 6.2 学习进度追踪

- 章节完成百分比基于练习完成数量计算
- 每次学习操作更新 `ProgressContext`，同时写入 LocalStorage
- 个人中心仪表盘从 Context 读取数据渲染图表

### 6.3 成就系统

- 预定义 12 枚成就及解锁条件（如：完成首章、累计学习 10 小时、连续打卡 7 天）
- 在关键操作后检查条件，满足则标记为已解锁并触发 Confetti 动效
- 已解锁状态持久化到 LocalStorage

### 6.4 社区与排行榜

- 社区动态使用预置 Mock 数据，支持前端点赞（仅当前会话有效）
- 排行榜按不同维度排序（学习时长/词汇量/连续天数）

## 7. 性能与体验优化

- **图片优化**：使用 WebP 格式，课程封面懒加载
- **代码分割**：按路由进行动态导入（React.lazy + Suspense）
- **动画性能**：优先使用 `transform` 与 `opacity`，避免触发重排
- **字体加载**：使用 `font-display: swap` 防止 FOIT
- **移动端适配**：底部固定导航，全屏学习模式，触摸手势优化
