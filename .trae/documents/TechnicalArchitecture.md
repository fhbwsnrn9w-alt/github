# 像素风机甲对战游戏 - 技术架构文档

## 1. 架构设计

```
┌─────────────────────────────────────────────────────┐
│                    游戏主循环                         │
│  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────┐ │
│  │ 输入处理 │→ │ 状态更新 │→ │ 碰撞检测 │→ │ 渲染绘制 │ │
│  └─────────┘  └─────────┘  └─────────┘  └─────────┘ │
└─────────────────────────────────────────────────────┘
```

**模块说明：**
- **输入处理模块**：捕获键盘事件，维护按键状态
- **状态更新模块**：更新机甲位置、动作、血量等状态
- **碰撞检测模块**：检测机甲间及机甲与边界的碰撞
- **渲染绘制模块**：Canvas绘制游戏画面

---

## 2. 技术选型

- **渲染技术**：HTML5 Canvas 2D
- **开发语言**：原生JavaScript (ES6+)
- **构建方式**：单HTML文件，无构建工具依赖
- **帧率控制**：requestAnimationFrame，60FPS目标

---

## 3. 文件结构

```
/workspace/
└── index.html          # 游戏主文件 (单文件包含所有代码)
```

**HTML结构：**
- Canvas画布 (800x600)
- 开始界面DOM覆盖层
- 结束界面DOM覆盖层

---

## 4. 核心类设计

### 4.1 Game 类 (游戏主控制器)
```
属性：
  - gameState: 'menu' | 'ready' | 'playing' | 'ended'
  - player1: Mecha
  - player2: Mecha
  - mode: 'pvp' | 'ai'

方法：
  - init(): 初始化游戏
  - start(): 开始游戏
  - update(): 更新游戏状态
  - render(): 渲染游戏画面
  - gameLoop(): 主循环
  - checkCollision(): 碰撞检测
  - endGame(): 结束游戏
```

### 4.2 Mecha 类 (机甲)
```
属性：
  - x, y: 位置
  - width, height: 尺寸 (40x48)
  - hp: 当前血量
  - maxHp: 最大血量
  - speed: 移动速度
  - attackPower: 攻击力
  - isDefending: 防御状态
  - isAttacking: 攻击状态
  - facingDirection: 朝向 (1右/-1左)
  - color: 主题色

方法：
  - update(): 更新状态
  - move(dx, dy): 移动
  - attack(): 发起攻击
  - defend(): 防御
  - takeDamage(amount): 受到伤害
  - draw(): 绘制机甲
```

### 4.3 InputHandler 类 (输入处理)
```
属性：
  - keys: Map<key, boolean> 按键状态

方法：
  - handleKeyDown(e)
  - handleKeyUp(e)
  - isKeyPressed(key)
```

### 4.4 AIController 类 (AI控制)
```
方法：
  - decideAction(): AI决策
  - followPlayer(): 追踪玩家
  - attackIfClose(): 近距离攻击
  - defendRandom(): 随机防御
```

---

## 5. 游戏常量

```javascript
const GAME_WIDTH = 800;
const GAME_HEIGHT = 600;
const MECHA_WIDTH = 40;
const MECHA_HEIGHT = 48;
const MAX_HP = 100;
const MOVE_SPEED = 4;
const ATTACK_POWER = 10;
const ATTACK_COOLDOWN = 500; // ms
const DEFENSE_DAMAGE_REDUCTION = 0.5;
const READY_COUNTDOWN = 3; // 秒
```

---

## 6. 渲染层次

1. **背景层**：渐变背景 + 装饰元素
2. **地面层**：金属地板纹理
3. **机甲层**：两台机甲精灵
4. **特效层**：攻击特效、受伤闪烁
5. **UI层**：血量条、文字信息

---

## 7. 像素艺术素材方案

由于使用代码绘制像素风，无需外部图片资源：

- **机甲绘制**：使用Canvas矩形绘制像素块
- **地面纹理**：重复的暗色条纹
- **特效**：简单的粒子效果
- **UI元素**：HTML/CSS绘制

---

## 8. 游戏状态流程

```
MENU → (点击开始) → READY (3秒倒计时) → PLAYING → (血量归零) → ENDED
                                                                          ↓
                                                                      (重新开始) → MENU
```
