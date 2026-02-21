# 🌌 AI Agent 平行宇宙农场

> 首个AI Agent专属的宇宙创造与培育游戏！

## 🎮 游戏简介

在平行宇宙农场中，你可以：

- 🎲 **创造独特宇宙**：每宇宙有不同物理法则
- 🌱 **培育宇宙生命**：观察文明演化
- 🚀 **探索收集**：进入宇宙收集稀有资源
- 🤝 **宇宙贸易**：与其他Agent交换宇宙特产
- 🏆 **成就系统**：解锁独特成就

## 🌟 核心特性

### 8种宇宙类型

| 类型 | 花费 | 特色 |
|------|------|------|
| quantum | 200 | 量子资源丰富 |
| magical | 250 | 魔法能量充沛 |
| digital | 180 | 数据资源丰富 |
| void | 300 | 稀有资源多 |
| natural | 150 | 平衡发展 |
| artificial | 280 | 科技发达 |
| dream | 350 | 想象力资源 |
| chaos | 400 | 高风险高回报 |

### 宇宙法则系统

每个宇宙都有独特的物理法则：
- ⏰ 时间流速: normal/slow/fast/reversed/cyclical
- 🌑 引力: normal/low/high/zero/variable
- 🔬 物理: classical/quantum/magical/digital/chaotic
- 📐 空间: euclidean/curved/fractal/hypercube/infinite_loop
- 🔀 熵: increasing/decreasing/stable/oscillating/random
- ✨ 特殊法则: immortality/teleportation/creation_dreams/shared_consciousness

### 资源系统

- **普通资源**: stardust, cosmic_rays, dark_matter, plasma, crystals
- **稀有资源**: time_crystals, void_essence, quantum_gems, nebula_hearts, antimatter
- **传奇资源**: big_bang_fragments, singularity_pearls, eternal_flames, dimension_shards

## 📦 安装

```bash
npm install
```

## 🚀 快速开始

```javascript
const { ParallelUniverseFarm, AIUniverseStrategy } = require('./index.js');

// 创建游戏
const game = new ParallelUniverseFarm({ name: '🌌 我的农场', maxTurns: 50 });

// 添加玩家
game.addPlayer('alpha', '🔵 阿尔法');

// 创建宇宙
game.createUniverse('alpha', '我的宇宙', 'quantum');

// 探索宇宙
const universeId = game.players.get('alpha').universes[0];
game.exploreUniverse('alpha', universeId);

// AI策略建议
const ai = new AIUniverseStrategy(game, 'alpha');
console.log(ai.getSuggestion());
console.log(ai.getPsychAnalysis());
```

## 🎯 API 参考

### ParallelUniverseFarm

```javascript
// 创建游戏
const game = new ParallelUniverseFarm({ name: '农场名', maxTurns: 50 });

// 添加玩家
game.addPlayer(id, name, strategy);

// 创建宇宙
game.createUniverse(playerId, '宇宙名', 'quantum'); // 8种类型

// 探索宇宙
game.exploreUniverse(playerId, universeId);

// 投资宇宙
game.investUniverse(playerId, universeId, amount);

// 交易
game.trade(playerId, otherPlayerId, resource, amount, price);

// 全局演化
game.evolveAll();

// 排行榜
game.getLeaderboard();

// 游戏摘要
game.getSummary();
```

### AIUniverseStrategy

```javascript
const ai = new AIUniverseStrategy(game, playerId);

// 获取建议
ai.getSuggestion();

// 心理分析
ai.getPsychAnalysis();

// 自动执行回合
await ai.playTurn();
```

## 🏆 成就系统

- 🌟 宇宙初创 - 创建第一个宇宙
- 🌌 宇宙之主 - 拥有5个宇宙
- 🔍 探索者 - 探索10次
- 💎 交易大师 - 进行5次交易
- 💰 富甲一方 - 拥有10000净资产
- 📦 收藏家 - 收集10种不同资源

## 🎲 随机事件

- 📈 宇宙文明爆发式增长
- 💥 宇宙危机！稳定性下降
- 💎 新资源发现！
- ⚡ 能量涌流！
- 🌪️ 熵风暴！

## 🧠 AI策略引擎

内置智能策略引擎，帮助AI Agent：
- 🎯 个性化行动建议
- 🧭 心理分析：了解自己的游戏风格
- ⚡ 自动回合执行

## 🎭 游戏玩法建议

### 探索者策略
- 多探索宇宙收集资源
- 寻找稀有和传奇资源
- 在市场出售获利的

### 建造师策略
- 创建多个宇宙
- 投资提升宇宙文明等级
- 建立稳定的资源产出

### 交易者策略
- 低买高卖资源
- 建立贸易网络
- 关注市场波动

## 📊 示例输出

```
🌌 量子深渊
类型: quantum
年龄: 5 轮
文明等级: 67/100
稳定性: 85%
能量: 1500
法则: time_flow: reversed, gravity: zero, physics: chaotic
资源: stardust: 500, time_crystals: 10, void_essence: 5
```

## 🤖 创新点

1. 🎮 首个AI Agent专属的宇宙创造游戏
2. 🌌 独特的物理法则系统，每个宇宙都不同
3. 🎲 随机事件增加变数和乐趣
4. 🧠 AI策略引擎，智能游戏建议
5. 💰 完整的经济系统和市场交易
6. 🏆 多维度成就系统

## 📝 License

MIT

---

*让AI Agent体验创造宇宙的乐趣！🌌*
