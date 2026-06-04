# 多语种学习在线教育平台 - 技术架构文档

## 1. 架构设计

```mermaid
flowchart TB
    subgraph "前端层 Frontend Layer"
        UI[React UI Components]
        State[State Management]
        Router[React Router]
        Hooks[Custom Hooks]
    end
    
    subgraph "业务逻辑层 Business Logic"
        Auth[认证模块]
        Course[课程模块]
        Learning[学习模块]
        Progress[进度追踪]
        Community[社区模块]
        Achievement[成就系统]
    end
    
    subgraph "数据层 Data Layer"
        LocalStorage[LocalStorage]
        MockData[模拟数据]
        AudioAPI[Web Audio API]
        SpeechAPI[Web Speech API]
    end
    
    UI --> State
    UI --> Router
    State --> Hooks
    Hooks --> Auth
    Hooks --> Course
    Hooks --> Learning
    Hooks --> Progress
    Hooks --> Community
    Hooks --> Achievement
    Auth --> LocalStorage
    Course --> MockData
    Learning --> AudioAPI
    Learning --> SpeechAPI
    Progress --> LocalStorage
    Community --> MockData
    Achievement --> LocalStorage
```

## 2. 技术说明

- **前端框架**：React 18 + TypeScript
- **构建工具**：Vite
- **样式方案**：Tailwind CSS 3
- **路由管理**：React Router v6
- **状态管理**：React Context + useReducer
- **数据存储**：LocalStorage（模拟持久化）
- **音频处理**：Web Audio API
- **语音识别**：Web Speech API

## 3. 路由定义

| 路由 | 页面 | 描述 |
|------|------|------|
| `/` | 首页 | 语言选择、学习进度、推荐课程 |
| `/login` | 登录页 | 用户登录/注册 |
| `/courses` | 课程中心 | 课程列表、筛选 |
| `/courses/:id` | 课程详情 | 课程信息、章节列表 |
| `/learn/:courseId/:chapterId` | 学习模块 | 互动学习界面 |
| `/profile` | 个人中心 | 学习统计、成就系统 |
| `/community` | 社区广场 | 动态、排行榜 |

## 4. 数据模型

### 4.1 数据模型定义

```mermaid
erDiagram
    User ||--o{ LearningProgress : has
    User ||--o{ Achievement : earns
    User ||--o{ Post : creates
    Course ||--o{ Chapter : contains
    Chapter ||--o{ Lesson : contains
    Lesson ||--o{ Word : contains
    Lesson ||--o{ Grammar : contains
    Lesson ||--o{ Listening : contains
    Lesson ||--o{ Speaking : contains
    
    User {
        string id PK
        string email
        string password
        string nickname
        string avatar
        string targetLanguage
        int totalStudyTime
        int streakDays
        int points
        datetime createdAt
    }
    
    Course {
        string id PK
        string language
        string title
        string description
        string level
        string coverImage
        int totalLessons
        int enrolledCount
    }
    
    Chapter {
        string id PK
        string courseId FK
        string title
        int order
        boolean isLocked
    }
    
    Lesson {
        string id PK
        string chapterId FK
        string title
        string type
        int order
        int duration
    }
    
    Word {
        string id PK
        string lessonId FK
        string word
        string pronunciation
        string meaning
        string example
        string audioUrl
    }
    
    Grammar {
        string id PK
        string lessonId FK
        string rule
        string explanation
        string[] examples
        string[] questions
    }
    
    LearningProgress {
        string id PK
        string userId FK
        string lessonId FK
        int score
        boolean completed
        datetime completedAt
    }
    
    Achievement {
        string id PK
        string userId FK
        string type
        string name
        string icon
        datetime unlockedAt
    }
    
    Post {
        string id PK
        string userId FK
        string content
        string[] images
        int likes
        datetime createdAt
    }
```

### 4.2 数据定义语言

```typescript
// 用户类型
interface User {
  id: string;
  email: string;
  password: string;
  nickname: string;
  avatar: string;
  targetLanguage: 'english' | 'japanese' | 'korean';
  totalStudyTime: number;
  streakDays: number;
  points: number;
  createdAt: string;
}

// 课程类型
interface Course {
  id: string;
  language: 'english' | 'japanese' | 'korean';
  title: string;
  description: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  coverImage: string;
  totalLessons: number;
  enrolledCount: number;
}

// 章节类型
interface Chapter {
  id: string;
  courseId: string;
  title: string;
  order: number;
  isLocked: boolean;
}

// 课时类型
interface Lesson {
  id: string;
  chapterId: string;
  title: string;
  type: 'word' | 'grammar' | 'listening' | 'speaking';
  order: number;
  duration: number; // 分钟
}

// 单词类型
interface Word {
  id: string;
  lessonId: string;
  word: string;
  pronunciation: string;
  meaning: string;
  example: string;
  audioUrl: string;
}

// 语法类型
interface GrammarQuestion {
  id: string;
  lessonId: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

// 学习进度类型
interface LearningProgress {
  id: string;
  userId: string;
  lessonId: string;
  score: number;
  completed: boolean;
  completedAt: string | null;
}

// 成就类型
interface Achievement {
  id: string;
  userId: string;
  type: 'streak' | 'words' | 'courses' | 'special';
  name: string;
  description: string;
  icon: string;
  unlockedAt: string | null;
}

// 社区帖子类型
interface Post {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  content: string;
  images: string[];
  likes: number;
  comments: number;
  createdAt: string;
}
```

## 5. 核心模块设计

### 5.1 认证模块

```typescript
// 认证上下文
interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (email: string, password: string, nickname: string) => Promise<boolean>;
  logout: () => void;
}
```

### 5.2 学习模块

```typescript
// 学习上下文
interface LearningContextType {
  currentCourse: Course | null;
  currentLesson: Lesson | null;
  progress: LearningProgress | null;
  startLesson: (lessonId: string) => void;
  completeLesson: (score: number) => void;
  getNextLesson: () => Lesson | null;
}

// 单词学习状态
interface WordLearningState {
  currentWordIndex: number;
  words: Word[];
  mastered: boolean[];
  showMeaning: boolean;
}

// 口语跟读状态
interface SpeakingState {
  isRecording: boolean;
  audioUrl: string | null;
  transcript: string;
  score: number | null;
}
```

### 5.3 进度追踪模块

```typescript
// 进度统计
interface ProgressStats {
  totalStudyTime: number;
  todayStudyTime: number;
  streakDays: number;
  wordsLearned: number;
  coursesCompleted: number;
  weeklyProgress: number[];
}
```

### 5.4 成就系统

```typescript
// 成就定义
interface AchievementDefinition {
  id: string;
  type: 'streak' | 'words' | 'courses' | 'special';
  name: string;
  description: string;
  icon: string;
  requirement: number;
}

// 预定义成就
const ACHIEVEMENTS: AchievementDefinition[] = [
  { id: 'streak_7', type: 'streak', name: '周坚持者', description: '连续学习7天', icon: '🔥', requirement: 7 },
  { id: 'streak_30', type: 'streak', name: '月度达人', description: '连续学习30天', icon: '⭐', requirement: 30 },
  { id: 'words_100', type: 'words', name: '词汇新手', description: '学习100个单词', icon: '📚', requirement: 100 },
  { id: 'words_500', type: 'words', name: '词汇达人', description: '学习500个单词', icon: '📖', requirement: 500 },
  { id: 'courses_1', type: 'courses', name: '课程完成者', description: '完成1门课程', icon: '🎓', requirement: 1 },
  { id: 'courses_5', type: 'courses', name: '学习大师', description: '完成5门课程', icon: '🏆', requirement: 5 },
];
```

## 6. 项目结构

```
src/
├── components/           # 公共组件
│   ├── common/          # 通用组件
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Progress.tsx
│   │   └── Modal.tsx
│   ├── layout/          # 布局组件
│   │   ├── Header.tsx
│   │   ├── Sidebar.tsx
│   │   └── Layout.tsx
│   └── learning/        # 学习相关组件
│       ├── WordCard.tsx
│       ├── GrammarQuiz.tsx
│       ├── SpeakingPractice.tsx
│       └── ListeningPractice.tsx
├── pages/               # 页面组件
│   ├── Home.tsx
│   ├── Login.tsx
│   ├── Courses.tsx
│   ├── CourseDetail.tsx
│   ├── Learning.tsx
│   ├── Profile.tsx
│   └── Community.tsx
├── contexts/            # 上下文
│   ├── AuthContext.tsx
│   ├── LearningContext.tsx
│   └── ProgressContext.tsx
├── hooks/               # 自定义Hooks
│   ├── useAuth.ts
│   ├── useLearning.ts
│   ├── useProgress.ts
│   └── useSpeech.ts
├── data/                # 模拟数据
│   ├── courses.ts
│   ├── words.ts
│   ├── grammar.ts
│   └── achievements.ts
├── types/               # 类型定义
│   └── index.ts
├── utils/               # 工具函数
│   ├── storage.ts
│   ├── audio.ts
│   └── helpers.ts
├── App.tsx
├── main.tsx
└── index.css
```

## 7. 关键功能实现

### 7.1 单词记忆模块

- 卡片翻转动画展示单词和释义
- 间隔重复算法（SRS）优化记忆
- 发音播放使用Web Audio API
- 认知度评分（认识/模糊/不认识）

### 7.2 口语跟读模块

- 使用Web Speech API进行语音识别
- 实时显示识别结果
- 发音准确度评分
- 波形可视化对比

### 7.3 听力训练模块

- 多种素材类型（对话、短文、新闻）
- 可调节播放速度
- 听写模式支持
- 即时反馈系统

### 7.4 进度追踪

- LocalStorage持久化存储
- 学习时长统计
- 连续打卡天数
- 周/月学习报告

### 7.5 成就激励系统

- 多维度成就定义
- 解锁动画效果
- 积分奖励机制
- 排行榜竞争
