import type { Course, Chapter, Vocabulary, Grammar, Listening, Achievement, Activity, LeaderboardUser, DailyQuote } from '@/types';

export const courses: Course[] = [
  // English
  { id: 'en-a1', language: 'en', level: 'A1', title: '英语入门', description: '从零开始学习英语，掌握基础日常对话', coverImage: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600&auto=format&fit=crop&q=80', totalChapters: 5, estimatedHours: 24, color: '#81B29A' },
  { id: 'en-a2', language: 'en', level: 'A2', title: '英语初级', description: '拓展词汇量，能进行简单的日常交流', coverImage: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?w=600&auto=format&fit=crop&q=80', totalChapters: 5, estimatedHours: 30, color: '#81B29A' },
  { id: 'en-b1', language: 'en', level: 'B1', title: '英语中级', description: '掌握工作和旅行中的常用表达', coverImage: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&auto=format&fit=crop&q=80', totalChapters: 6, estimatedHours: 36, color: '#81B29A' },
  { id: 'en-b2', language: 'en', level: 'B2', title: '英语中高级', description: '流利表达观点，理解复杂文本', coverImage: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&auto=format&fit=crop&q=80', totalChapters: 6, estimatedHours: 40, color: '#81B29A' },
  { id: 'en-c1', language: 'en', level: 'C1', title: '英语高级', description: '自如运用语言，理解隐含意义', coverImage: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&auto=format&fit=crop&q=80', totalChapters: 5, estimatedHours: 45, color: '#81B29A' },
  { id: 'en-c2', language: 'en', level: 'C2', title: '英语精通', description: '接近母语者水平，精准表达复杂思想', coverImage: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&auto=format&fit=crop&q=80', totalChapters: 4, estimatedHours: 50, color: '#81B29A' },
  // Japanese
  { id: 'ja-n5', language: 'ja', level: 'N5', title: '日语入门', description: '掌握平假名、片假名与基础语法', coverImage: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=600&auto=format&fit=crop&q=80', totalChapters: 5, estimatedHours: 30, color: '#E07A5F' },
  { id: 'ja-n4', language: 'ja', level: 'N4', title: '日语初级', description: '能进行简单的日常对话与阅读', coverImage: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600&auto=format&fit=crop&q=80', totalChapters: 5, estimatedHours: 35, color: '#E07A5F' },
  { id: 'ja-n3', language: 'ja', level: 'N3', title: '日语中级', description: '理解日常场景中的日语，阅读一般文章', coverImage: 'https://images.unsplash.com/photo-1524413840807-0c3cb6fa808d?w=600&auto=format&fit=crop&q=80', totalChapters: 5, estimatedHours: 45, color: '#E07A5F' },
  { id: 'ja-n2', language: 'ja', level: 'N2', title: '日语中高级', description: '理解电视新闻和日常对话中的深层含义', coverImage: 'https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?w=600&auto=format&fit=crop&q=80', totalChapters: 6, estimatedHours: 55, color: '#E07A5F' },
  { id: 'ja-n1', language: 'ja', level: 'N1', title: '日语高级', description: '在各种场景中流利运用日语', coverImage: 'https://images.unsplash.com/photo-1504109586057-7a2ae83d1338?w=600&auto=format&fit=crop&q=80', totalChapters: 6, estimatedHours: 60, color: '#E07A5F' },
  // Korean
  { id: 'ko-1', language: 'ko', level: '1级', title: '韩语入门', description: '学习韩文字母与基础会话', coverImage: 'https://images.unsplash.com/photo-1538669716095-09471c8c6c7a?w=600&auto=format&fit=crop&q=80', totalChapters: 4, estimatedHours: 25, color: '#F2CC8F' },
  { id: 'ko-2', language: 'ko', level: '2级', title: '韩语初级', description: '掌握日常生活必需的韩语表达', coverImage: 'https://images.unsplash.com/photo-1538485399081-7191377e8241?w=600&auto=format&fit=crop&q=80', totalChapters: 5, estimatedHours: 35, color: '#F2CC8F' },
  { id: 'ko-3', language: 'ko', level: '3级', title: '韩语中级', description: '能在社交场合使用韩语进行交流', coverImage: 'https://images.unsplash.com/photo-1548115184-bc6544d06a58?w=600&auto=format&fit=crop&q=80', totalChapters: 5, estimatedHours: 40, color: '#F2CC8F' },
  { id: 'ko-4', language: 'ko', level: '4级', title: '韩语高级', description: '在专业领域流利使用韩语', coverImage: 'https://images.unsplash.com/photo-1596120236172-231999844ade?w=600&auto=format&fit=crop&q=80', totalChapters: 5, estimatedHours: 50, color: '#F2CC8F' },
];

export const chapters: Chapter[] = [
  // English A1
  { id: 'en-a1-1', courseId: 'en-a1', title: '问候与自我介绍', order: 1, estimatedMinutes: 30, isLocked: false },
  { id: 'en-a1-2', courseId: 'en-a1', title: '数字与时间', order: 2, estimatedMinutes: 35, isLocked: false },
  { id: 'en-a1-3', courseId: 'en-a1', title: '家庭与日常', order: 3, estimatedMinutes: 40, isLocked: true },
  { id: 'en-a1-4', courseId: 'en-a1', title: '食物与点餐', order: 4, estimatedMinutes: 35, isLocked: true },
  { id: 'en-a1-5', courseId: 'en-a1', title: '购物与问路', order: 5, estimatedMinutes: 40, isLocked: true },
  // Japanese N5
  { id: 'ja-n5-1', courseId: 'ja-n5', title: '平假名与片假名', order: 1, estimatedMinutes: 45, isLocked: false },
  { id: 'ja-n5-2', courseId: 'ja-n5', title: '基础问候语', order: 2, estimatedMinutes: 40, isLocked: false },
  { id: 'ja-n5-3', courseId: 'ja-n5', title: '数字与日期', order: 3, estimatedMinutes: 50, isLocked: true },
  { id: 'ja-n5-4', courseId: 'ja-n5', title: '自我介绍', order: 4, estimatedMinutes: 45, isLocked: true },
  { id: 'ja-n5-5', courseId: 'ja-n5', title: '基础动词', order: 5, estimatedMinutes: 55, isLocked: true },
  // Korean 1
  { id: 'ko-1-1', courseId: 'ko-1', title: '韩文字母', order: 1, estimatedMinutes: 40, isLocked: false },
  { id: 'ko-1-2', courseId: 'ko-1', title: '基础问候', order: 2, estimatedMinutes: 35, isLocked: false },
  { id: 'ko-1-3', courseId: 'ko-1', title: '数字与日期', order: 3, estimatedMinutes: 45, isLocked: true },
  { id: 'ko-1-4', courseId: 'ko-1', title: '自我介绍', order: 4, estimatedMinutes: 40, isLocked: true },
];

export const vocabularies: Vocabulary[] = [
  { id: 'v1', chapterId: 'en-a1-1', word: 'hello', reading: '/həˈloʊ/', meaning: '你好', exampleSentence: 'Hello, nice to meet you.', difficulty: 'easy' },
  { id: 'v2', chapterId: 'en-a1-1', word: 'name', reading: '/neɪm/', meaning: '名字', exampleSentence: 'What is your name?', difficulty: 'easy' },
  { id: 'v3', chapterId: 'en-a1-1', word: 'goodbye', reading: '/ˌɡʊdˈbaɪ/', meaning: '再见', exampleSentence: 'Goodbye, see you tomorrow.', difficulty: 'easy' },
  { id: 'v4', chapterId: 'en-a1-1', word: 'please', reading: '/pliːz/', meaning: '请', exampleSentence: 'Please sit down.', difficulty: 'easy' },
  { id: 'v5', chapterId: 'en-a1-1', word: 'thank you', reading: '/ˈθæŋk juː/', meaning: '谢谢', exampleSentence: 'Thank you very much.', difficulty: 'easy' },
  { id: 'v6', chapterId: 'ja-n5-1', word: 'こんにちは', reading: 'konnichiwa', meaning: '你好', exampleSentence: 'こんにちは、元気ですか。', difficulty: 'easy' },
  { id: 'v7', chapterId: 'ja-n5-1', word: 'ありがとう', reading: 'arigatou', meaning: '谢谢', exampleSentence: 'ありがとうございます。', difficulty: 'easy' },
  { id: 'v8', chapterId: 'ja-n5-1', word: '水', reading: 'mizu', meaning: '水', exampleSentence: '水をください。', difficulty: 'easy' },
  { id: 'v9', chapterId: 'ko-1-1', word: '안녕하세요', reading: 'annyeonghaseyo', meaning: '你好', exampleSentence: '안녕하세요, 만나서 반갑습니다.', difficulty: 'easy' },
  { id: 'v10', chapterId: 'ko-1-1', word: '감사합니다', reading: 'gamsahamnida', meaning: '谢谢', exampleSentence: '감사합니다.', difficulty: 'easy' },
  { id: 'v11', chapterId: 'en-a1-2', word: 'one', reading: '/wʌn/', meaning: '一', exampleSentence: 'I have one apple.', difficulty: 'easy' },
  { id: 'v12', chapterId: 'en-a1-2', word: 'time', reading: '/taɪm/', meaning: '时间', exampleSentence: 'What time is it?', difficulty: 'easy' },
  { id: 'v13', chapterId: 'en-a1-2', word: 'morning', reading: '/ˈmɔːrnɪŋ/', meaning: '早晨', exampleSentence: 'Good morning!', difficulty: 'easy' },
  { id: 'v14', chapterId: 'en-a1-2', word: 'evening', reading: '/ˈiːvnɪŋ/', meaning: '晚上', exampleSentence: 'Good evening, everyone.', difficulty: 'easy' },
  { id: 'v15', chapterId: 'ja-n5-2', word: 'おはよう', reading: 'ohayou', meaning: '早上好', exampleSentence: 'おはようございます。', difficulty: 'easy' },
];

export const grammars: Grammar[] = [
  { id: 'g1', chapterId: 'en-a1-1', question: 'I ___ a student.', options: ['am', 'is', 'are', 'be'], correctIndex: 0, explanation: '第一人称单数 I 搭配 be 动词 am。' },
  { id: 'g2', chapterId: 'en-a1-1', question: 'She ___ from Japan.', options: ['am', 'is', 'are', 'be'], correctIndex: 1, explanation: '第三人称单数 she 搭配 be 动词 is。' },
  { id: 'g3', chapterId: 'en-a1-1', question: 'They ___ doctors.', options: ['am', 'is', 'are', 'be'], correctIndex: 2, explanation: '第三人称复数 they 搭配 be 动词 are。' },
  { id: 'g4', chapterId: 'ja-n5-1', question: '私___学生です。', options: ['は', 'が', 'を', 'に'], correctIndex: 0, explanation: '主题用助词「は」来提示。' },
  { id: 'g5', chapterId: 'ko-1-1', question: '저___학생입니다.', options: ['는', '이', '을', '에'], correctIndex: 0, explanation: '「저는」表示「我是」的主题助词用法。' },
  { id: 'g6', chapterId: 'en-a1-1', question: '___ you happy?', options: ['Is', 'Are', 'Am', 'Be'], correctIndex: 1, explanation: '第二人称 you 搭配 be 动词 are。' },
  { id: 'g7', chapterId: 'en-a1-1', question: 'He ___ not tired.', options: ['am', 'is', 'are', 'be'], correctIndex: 1, explanation: '第三人称单数 he 搭配 be 动词 is。' },
  { id: 'g8', chapterId: 'en-a1-2', question: 'What time ___ it?', options: ['am', 'is', 'are', 'be'], correctIndex: 1, explanation: 'it 为第三人称单数，搭配 is。' },
  { id: 'g9', chapterId: 'en-a1-2', question: 'We ___ friends.', options: ['am', 'is', 'are', 'be'], correctIndex: 2, explanation: '第一人称复数 we 搭配 are。' },
  { id: 'g10', chapterId: 'ja-n5-2', question: '___は日本語ですか。', options: ['これ', 'この', 'ここ', 'こん'], correctIndex: 0, explanation: '「これ」表示「这个」，用于指代物品。' },
];

export const listenings: Listening[] = [
  { id: 'l1', chapterId: 'en-a1-1', audioUrl: '', transcript: 'Hello, my name is John. I am from London.', fillBlanks: [{ index: 2, answer: 'name' }, { index: 5, answer: 'from' }] },
  { id: 'l2', chapterId: 'ja-n5-1', audioUrl: '', transcript: 'こんにちは。私は田中です。どうぞよろしく。', fillBlanks: [{ index: 3, answer: '田中' }] },
];

export const achievements: Achievement[] = [
  { id: 'a1', title: '初次启程', description: '完成首个章节学习', icon: 'Rocket', condition: 'first_chapter', unlocked: true, unlockDate: '2025-01-15' },
  { id: 'a2', title: '词汇新手', description: '累计掌握 50 个单词', icon: 'BookOpen', condition: 'vocab_50', unlocked: true, unlockDate: '2025-01-20' },
  { id: 'a3', title: '连续打卡7天', description: '连续学习 7 天', icon: 'Flame', condition: 'streak_7', unlocked: true, unlockDate: '2025-01-22' },
  { id: 'a4', title: '语法达人', description: '完成 20 道语法题', icon: 'Brain', condition: 'grammar_20', unlocked: false },
  { id: 'a5', title: '听力初探', description: '完成首个听力练习', icon: 'Headphones', condition: 'first_listening', unlocked: true, unlockDate: '2025-01-18' },
  { id: 'a6', title: '口语尝试', description: '完成首个口语练习', icon: 'Mic', condition: 'first_speaking', unlocked: false },
  { id: 'a7', title: '坚持不懈', description: '连续学习 30 天', icon: 'CalendarCheck', condition: 'streak_30', unlocked: false },
  { id: 'a8', title: '词汇达人', description: '累计掌握 200 个单词', icon: 'Library', condition: 'vocab_200', unlocked: false },
  { id: 'a9', title: '学海无涯', description: '累计学习 10 小时', icon: 'Clock', condition: 'hours_10', unlocked: true, unlockDate: '2025-02-01' },
  { id: 'a10', title: '社区新星', description: '在社区发布首条动态', icon: 'MessageCircle', condition: 'first_post', unlocked: false },
  { id: 'a11', title: '三语通', description: '开始学习三种语言', icon: 'Globe', condition: 'three_languages', unlocked: false },
  { id: 'a12', title: '满分王者', description: '单次练习获得满分', icon: 'Trophy', condition: 'perfect_score', unlocked: true, unlockDate: '2025-01-25' },
];

export const activities: Activity[] = [
  { id: 'act1', userId: 'u2', userName: '小林', userAvatar: 'https://i.pravatar.cc/150?u=u2', type: 'study', content: '完成了日语 N5 第 2 章「基础问候语」的学习', timestamp: '2025-07-08T09:30:00', likes: 12 },
  { id: 'act2', userId: 'u3', userName: 'Emma', userAvatar: 'https://i.pravatar.cc/150?u=u3', type: 'achievement', content: '解锁了「坚持不懈」徽章！连续学习 30 天', timestamp: '2025-07-08T08:15:00', likes: 28 },
  { id: 'act3', userId: 'u4', userName: '민준', userAvatar: 'https://i.pravatar.cc/150?u=u4', type: 'discussion', content: '大家有什么记忆韩语助词的好办法吗？', timestamp: '2025-07-07T22:00:00', likes: 15 },
  { id: 'act4', userId: 'u5', userName: 'Sarah', userAvatar: 'https://i.pravatar.cc/150?u=u5', type: 'study', content: '今日学习 45 分钟，掌握了 15 个新单词', timestamp: '2025-07-07T20:30:00', likes: 9 },
  { id: 'act5', userId: 'u6', userName: '太郎', userAvatar: 'https://i.pravatar.cc/150?u=u6', type: 'achievement', content: '解锁了「词汇达人」徽章！累计掌握 200 个单词', timestamp: '2025-07-07T18:00:00', likes: 21 },
  { id: 'act6', userId: 'u7', userName: 'Sophie', userAvatar: 'https://i.pravatar.cc/150?u=u7', type: 'discussion', content: '分享一个超棒的英语听力播客列表', timestamp: '2025-07-07T15:20:00', likes: 34 },
  { id: 'act7', userId: 'u8', userName: '지은', userAvatar: 'https://i.pravatar.cc/150?u=u8', type: 'study', content: '完成了韩语 2 级第 3 章的学习', timestamp: '2025-07-07T12:00:00', likes: 7 },
  { id: 'act8', userId: 'u9', userName: 'Mike', userAvatar: 'https://i.pravatar.cc/150?u=u9', type: 'achievement', content: '解锁了「三语通」徽章！', timestamp: '2025-07-06T21:00:00', likes: 18 },
  { id: 'act9', userId: 'u10', userName: '由美', userAvatar: 'https://i.pravatar.cc/150?u=u10', type: 'discussion', content: '推荐几部适合学日语的动漫', timestamp: '2025-07-06T19:30:00', likes: 42 },
  { id: 'act10', userId: 'u11', userName: 'David', userAvatar: 'https://i.pravatar.cc/150?u=u11', type: 'study', content: '今日学习 60 分钟，完成了英语 B1 第 4 章', timestamp: '2025-07-06T17:00:00', likes: 11 },
  { id: 'act11', userId: 'u12', userName: '수민', userAvatar: 'https://i.pravatar.cc/150?u=u12', type: 'achievement', content: '解锁了「满分王者」徽章！', timestamp: '2025-07-06T14:00:00', likes: 16 },
  { id: 'act12', userId: 'u13', userName: 'Anna', userAvatar: 'https://i.pravatar.cc/150?u=u13', type: 'study', content: '连续打卡第 14 天', timestamp: '2025-07-06T10:00:00', likes: 5 },
  { id: 'act13', userId: 'u14', userName: '健太', userAvatar: 'https://i.pravatar.cc/150?u=u14', type: 'discussion', content: '日语动词变形有什么记忆诀窍吗？', timestamp: '2025-07-05T21:30:00', likes: 23 },
  { id: 'act14', userId: 'u15', userName: 'Emily', userAvatar: 'https://i.pravatar.cc/150?u=u15', type: 'study', content: '今日学习 30 分钟，复习了 20 个单词', timestamp: '2025-07-05T19:00:00', likes: 8 },
  { id: 'act15', userId: 'u16', userName: '하준', userAvatar: 'https://i.pravatar.cc/150?u=u16', type: 'achievement', content: '解锁了「学海无涯」徽章！累计学习 10 小时', timestamp: '2025-07-05T16:00:00', likes: 13 },
];

export const leaderboard: LeaderboardUser[] = [
  { id: 'u3', name: 'Emma', avatar: 'https://i.pravatar.cc/150?u=u3', studyMinutes: 3240, vocabularyCount: 580, streakDays: 45, rankChange: 0 },
  { id: 'u9', name: 'Mike', avatar: 'https://i.pravatar.cc/150?u=u9', studyMinutes: 2980, vocabularyCount: 520, streakDays: 38, rankChange: 1 },
  { id: 'u6', name: '太郎', avatar: 'https://i.pravatar.cc/150?u=u6', studyMinutes: 2750, vocabularyCount: 490, streakDays: 32, rankChange: -1 },
  { id: 'u7', name: 'Sophie', avatar: 'https://i.pravatar.cc/150?u=u7', studyMinutes: 2410, vocabularyCount: 430, streakDays: 28, rankChange: 2 },
  { id: 'u2', name: '小林', avatar: 'https://i.pravatar.cc/150?u=u2', studyMinutes: 2200, vocabularyCount: 390, streakDays: 25, rankChange: 0 },
  { id: 'u11', name: 'David', avatar: 'https://i.pravatar.cc/150?u=u11', studyMinutes: 1980, vocabularyCount: 350, streakDays: 21, rankChange: 1 },
  { id: 'u4', name: '민준', avatar: 'https://i.pravatar.cc/150?u=u4', studyMinutes: 1850, vocabularyCount: 310, streakDays: 19, rankChange: -2 },
  { id: 'u8', name: '지은', avatar: 'https://i.pravatar.cc/150?u=u8', studyMinutes: 1720, vocabularyCount: 280, streakDays: 17, rankChange: 0 },
  { id: 'u10', name: '由美', avatar: 'https://i.pravatar.cc/150?u=u10', studyMinutes: 1600, vocabularyCount: 260, streakDays: 15, rankChange: 1 },
  { id: 'u5', name: 'Sarah', avatar: 'https://i.pravatar.cc/150?u=u5', studyMinutes: 1450, vocabularyCount: 240, streakDays: 14, rankChange: -1 },
  { id: 'u12', name: '수민', avatar: 'https://i.pravatar.cc/150?u=u12', studyMinutes: 1320, vocabularyCount: 210, streakDays: 12, rankChange: 0 },
  { id: 'u14', name: '健太', avatar: 'https://i.pravatar.cc/150?u=u14', studyMinutes: 1200, vocabularyCount: 190, streakDays: 10, rankChange: 2 },
  { id: 'u13', name: 'Anna', avatar: 'https://i.pravatar.cc/150?u=u13', studyMinutes: 1100, vocabularyCount: 170, streakDays: 9, rankChange: -1 },
  { id: 'u15', name: 'Emily', avatar: 'https://i.pravatar.cc/150?u=u15', studyMinutes: 980, vocabularyCount: 150, streakDays: 8, rankChange: 0 },
  { id: 'u16', name: '하준', avatar: 'https://i.pravatar.cc/150?u=u16', studyMinutes: 850, vocabularyCount: 130, streakDays: 7, rankChange: 1 },
];

export const dailyQuote: DailyQuote = {
  sentence: 'The limits of my language mean the limits of my world.',
  translation: '我语言的边界，即是我世界的边界。—— 路德维希·维特根斯坦',
  language: 'en',
};

export const demoUser = {
  id: 'u1',
  email: 'learner@example.com',
  nickname: '语言探索者',
  avatar: 'https://i.pravatar.cc/150?u=u1',
  joinDate: '2025-01-15',
  dailyGoal: 30,
};
