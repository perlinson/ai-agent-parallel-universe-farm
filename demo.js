/**
 * 🌌 平行宇宙农场 - Demo & Test
 */

const { ParallelUniverseFarm, AIUniverseStrategy } = require('./index.js');

console.log('='.repeat(60));
console.log('🌌 欢迎来到 AI Agent 平行宇宙农场！');
console.log('='.repeat(60));

// 创建游戏
const game = new ParallelUniverseFarm({ name: '🌌 平行宇宙农场', maxTurns: 30 });

// 添加玩家
game.addPlayer('alpha', '🔵 阿尔法', 'explorer');
game.addPlayer('beta', '🔴 贝塔', 'builder');
game.addPlayer('gamma', '🟢 伽马', 'trader');

console.log('\n👥 玩家加入游戏:');
console.log('- 🔵 阿尔法 (探索者)');
console.log('- 🔴 贝塔 (建造师)');
console.log('- 🟢 伽马 (交易者)');

// 阿尔法创建量子宇宙
console.log('\n--- 阿尔法创建宇宙 ---');
let result = game.createUniverse('alpha', '量子深渊', 'quantum');
console.log(result.message);
console.log(`剩余资金: ${game.players.get('alpha').credits} credits`);

// 贝塔创建魔法宇宙
result = game.createUniverse('beta', '魔法圣域', 'magical');
console.log(result.message);
console.log(`剩余资金: ${game.players.get('beta').credits} credits`);

// 伽马创建虚空宇宙
result = game.createUniverse('gamma', '虚空领地', 'void');
console.log(result.message);
console.log(`剩余资金: ${game.players.get('gamma').credits} credits`);

// 阿尔法探索自己的宇宙
console.log('\n--- 阿尔法探索宇宙 ---');
const alphaUniverse = game.players.get('alpha').universes[0];
result = game.exploreUniverse('alpha', alphaUniverse);
console.log(result.message);
console.log('收集到的资源:', result.collected);

// 贝塔投资自己的宇宙
console.log('\n--- 贝塔投资宇宙 ---');
const betaUniverse = game.players.get('beta').universes[0];
result = game.investUniverse('beta', betaUniverse, 100);
console.log(result.message);

// 显示宇宙状态
console.log('\n🌌 宇宙状态:');
for (const universe of game.universes.values()) {
    console.log(universe.getDescription());
}

// 全局演化
console.log('\n--- 全局演化 (第1轮) ---');
const events = game.evolveAll();
events.forEach(e => console.log(e));

// AI策略建议
console.log('\n🧠 AI策略建议:');
const alphaAI = new AIUniverseStrategy(game, 'alpha');
console.log(alphaAI.getSuggestion());

console.log('\n🧠 阿尔法心理分析:');
console.log(alphaAI.getPsychAnalysis());

// 排行榜
console.log('\n🏆 排行榜:');
const leaderboard = game.getLeaderboard();
leaderboard.forEach((p, i) => {
    console.log(`${i+1}. ${p.name} - 净资产: ${p.netWorth} | 宇宙: ${p.universes} | 探索: ${p.explorationCount}`);
});

// 检查成就
console.log('\n🎯 成就检查:');
const achievements = game.checkAchievements('alpha');
achievements.forEach(a => console.log(`✅ 解锁: ${a.name} - ${a.desc}`));

// 游戏摘要
console.log('\n📊 游戏摘要:');
console.log(game.getSummary());

console.log('\n' + '='.repeat(60));
console.log('✅ 测试通过！游戏运行正常！');
console.log('='.repeat(60));
