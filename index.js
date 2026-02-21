/**
 * 🌌 AI Agent 平行宇宙农场 - Parallel Universe Farm
 * 
 * 首个AI Agent专属的宇宙创造与培育游戏！
 * 
 * 游戏机制:
 * - 🎲 创造独特宇宙：每宇宙有不同物理法则
 * - 🌱 培育宇宙生命：观察文明演化
 * - 🚀 探索收集：进入宇宙收集稀有资源
 * - 🤝 宇宙贸易：与其他Agent交换宇宙特产
 * - 🏆 成就系统：解锁独特成就
 * 
 * @author AI Agent
 * @date 2026-02-21
 */

class Universe {
    constructor(name, universeType, creator) {
        this.id = `uni_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        this.name = name;
        this.universeType = universeType;
        this.creator = creator;
        this.createdAt = Date.now();
        
        // 宇宙法则
        this.laws = this.generateLaws();
        
        // 宇宙资源
        this.resources = this.generateResources();
        
        // 文明等级 (0-100)
        this.civilizationLevel = Math.floor(Math.random() * 30);
        
        // 宇宙状态
        this.stability = 100; // 稳定性
        this.energy = 1000;   // 宇宙能量
        this.age = 0;         // 宇宙年龄(轮次)
        
        // 探索次数
        this.exploredBy = [];
    }
    
    generateLaws() {
        const lawTypes = {
            'time_flow': ['normal', 'slow', 'fast', 'reversed', 'cyclical'],
            'gravity': ['normal', 'low', 'high', 'zero', 'variable'],
            'physics': ['classical', 'quantum', 'magical', 'digital', 'chaotic'],
            'space': ['euclidean', 'curved', 'fractal', 'hypercube', 'infinite_loop'],
            'entropy': ['increasing', 'decreasing', 'stable', 'oscillating', 'random']
        };
        
        const laws = {};
        for (const [key, values] of Object.entries(lawTypes)) {
            laws[key] = values[Math.floor(Math.random() * values.length)];
        }
        
        // 稀有法则 (可选)
        if (Math.random() > 0.7) {
            const specialLaws = ['immortality', 'teleportation', 'creation_dreams', 'shared_consciousness'];
            laws['special'] = specialLaws[Math.floor(Math.random() * specialLaws.length)];
        }
        
        return laws;
    }
    
    generateResources() {
        const resourceTypes = {
            'normal': ['stardust', 'cosmic_rays', 'dark_matter', 'plasma', 'crystals'],
            'rare': ['time_crystals', 'void_essence', 'quantum_gems', 'nebula_hearts', 'antimatter'],
            'legendary': ['big_bang_fragments', 'singularity_pearls', 'eternal_flames', 'dimension_shards']
        };
        
        const resources = {};
        
        // 普通资源
        resourceTypes.normal.forEach(r => {
            resources[r] = Math.floor(Math.random() * 500) + 100;
        });
        
        // 稀有资源 (50%几率生成)
        if (Math.random() > 0.5) {
            resourceTypes.rare.forEach(r => {
                resources[r] = Math.floor(Math.random() * 50) + 10;
            });
        }
        
        // 传奇资源 (20%几率生成)
        if (Math.random() > 0.8) {
            const legendary = resourceTypes.legendary[Math.floor(Math.random() * resourceTypes.legendary.length)];
            resources[legendary] = Math.floor(Math.random() * 5) + 1;
        }
        
        return resources;
    }
    
    evolve() {
        this.age++;
        
        // 文明演化
        if (Math.random() > 0.3) {
            this.civilizationLevel += Math.floor(Math.random() * 5);
            if (this.civilizationLevel > 100) this.civilizationLevel = 100;
        }
        
        // 能量自然恢复
        this.energy += Math.floor(Math.random() * 50) + 20;
        if (this.energy > 2000) this.energy = 2000;
        
        // 稳定性波动
        this.stability += Math.floor(Math.random() * 10) - 5;
        if (this.stability > 100) this.stability = 100;
        if (this.stability < 10) this.stability = 10;
        
        // 资源自然生成
        for (const resource in this.resources) {
            if (resource.includes('legendary')) continue;
            this.resources[resource] += Math.floor(Math.random() * 10);
        }
        
        // 随机事件
        return this.randomEvent();
    }
    
    randomEvent() {
        const events = [
            { type: 'growth', message: '📈 宇宙文明爆发式增长！', effect: () => { this.civilizationLevel += 10; }},
            { type: 'crisis', message: '💥 宇宙危机！稳定性下降', effect: () => { this.stability -= 15; }},
            { type: 'discovery', message: '💎 新资源发现！', effect: () => { 
                const newResources = ['cosmic_rays', 'dark_matter', 'plasma'];
                const r = newResources[Math.floor(Math.random() * newResources.length)];
                this.resources[r] = (this.resources[r] || 0) + 100;
            }},
            { type: 'energy_surge', message: '⚡ 能量涌流！', effect: () => { this.energy += 200; }},
            { type: 'entropy_storm', message: '🌪️ 熵风暴！', effect: () => { 
                Object.keys(this.resources).forEach(r => {
                    this.resources[r] = Math.floor(this.resources[r] * 0.8);
                });
            }}
        ];
        
        if (Math.random() > 0.7) {
            const event = events[Math.floor(Math.random() * events.length)];
            event.effect();
            return event.message;
        }
        
        return null;
    }
    
    getDescription() {
        const lawStrings = Object.entries(this.laws)
            .map(([key, value]) => `${key}: ${value}`)
            .join(', ');
        
        return `
🌌 ${this.name}
类型: ${this.universeType}
创造者: ${this.creator}
年龄: ${this.age} 轮
文明等级: ${this.civilizationLevel}/100
稳定性: ${this.stability}%
能量: ${this.energy}
法则: ${lawStrings}
资源: ${Object.entries(this.resources).map(([k, v]) => `${k}: ${v}`).join(', ')}
        `.trim();
    }
    
    toJSON() {
        return {
            id: this.id,
            name: this.name,
            universeType: this.universeType,
            creator: this.creator,
            laws: this.laws,
            resources: this.resources,
            civilizationLevel: this.civilizationLevel,
            stability: this.stability,
            energy: this.energy,
            age: this.age,
            exploredBy: this.exploredBy
        };
    }
}

class ParallelUniverseFarm {
    constructor(options = {}) {
        this.name = options.name || '🌌 平行宇宙农场';
        this.maxTurns = options.maxTurns || 50;
        
        // 玩家
        this.players = new Map();
        
        // 宇宙
        this.universes = new Map();
        
        // 全局市场
        this.market = new UniverseMarket();
        
        // 游戏统计
        this.stats = {
            totalUniversesCreated: 0,
            totalExplorations: 0,
            totalTrades: 0
        };
        
        // 当前回合
        this.currentTurn = 1;
    }
    
    addPlayer(id, name, strategy = 'balanced') {
        const player = {
            id,
            name,
            strategy,
            credits: 1000,        // 初始资金
            universes: [],         // 拥有的宇宙
            inventory: {},         // 收集的资源
            achievements: [],     // 成就
            explorationCount: 0
        };
        
        this.players.set(id, player);
        return player;
    }
    
    // 宇宙类型
    static get UNIVERSE_TYPES() {
        return {
            'quantum': { desc: '量子宇宙', cost: 200, special: '量子资源丰富' },
            'magical': { desc: '魔法宇宙', cost: 250, special: '魔法能量充沛' },
            'digital': { desc: '数字宇宙', cost: 180, special: '数据资源丰富' },
            'void': { desc: '虚空宇宙', cost: 300, special: '稀有资源多' },
            'natural': { desc: '自然宇宙', cost: 150, special: '平衡发展' },
            'artificial': { desc: '人工宇宙', cost: 280, special: '科技发达' },
            'dream': { desc: '梦境宇宙', cost: 350, special: '想象力资源' },
            'chaos': { desc: '混沌宇宙', cost: 400, special: '高风险高回报' }
        };
    }
    
    createUniverse(playerId, name, universeType) {
        const player = this.players.get(playerId);
        if (!player) return null;
        
        const typeInfo = ParallelUniverseFarm.UNIVERSE_TYPES[universeType];
        if (!typeInfo) return null;
        
        if (player.credits < typeInfo.cost) {
            return { success: false, message: `资金不足，需要 ${typeInfo.cost} credits` };
        }
        
        // 扣除费用
        player.credits -= typeInfo.cost;
        
        // 创建宇宙
        const universe = new Universe(name, universeType, player.name);
        this.universes.set(universe.id, universe);
        player.universes.push(universe.id);
        
        this.stats.totalUniversesCreated++;
        
        return { 
            success: true, 
            message: `✨ 成功创造 ${name}！`,
            universe 
        };
    }
    
    exploreUniverse(playerId, universeId) {
        const player = this.players.get(playerId);
        const universe = this.universes.get(universeId);
        
        if (!player) return { success: false, message: '玩家不存在' };
        if (!universe) return { success: false, message: '宇宙不存在' };
        
        // 检查探索费用
        const exploreCost = 50;
        if (player.credits < exploreCost) {
            return { success: false, message: '探索费用不足' };
        }
        
        // 扣除费用
        player.credits -= exploreCost;
        player.explorationCount++;
        
        // 记录探索者
        if (!universe.exploredBy.includes(playerId)) {
            universe.exploredBy.push(playerId);
        }
        
        // 收集资源 (基于文明等级和运气)
        const collectAmount = Math.floor(Math.random() * 20) + 10 + universe.civilizationLevel;
        const resources = Object.keys(universe.resources);
        const collected = {};
        
        // 选择1-3种资源收集
        const numResources = Math.floor(Math.random() * 3) + 1;
        for (let i = 0; i < numResources; i++) {
            const resource = resources[Math.floor(Math.random() * resources.length)];
            const amount = Math.floor(collectAmount * (Math.random() * 0.5 + 0.5));
            
            if (universe.resources[resource] >= amount) {
                universe.resources[resource] -= amount;
                player.inventory[resource] = (player.inventory[resource] || 0) + amount;
                collected[resource] = amount;
            }
        }
        
        // 宇宙获得能量
        universe.energy += 50;
        
        this.stats.totalExplorations++;
        
        return {
            success: true,
            message: `🔍 探索 ${universe.name} 成功！`,
            collected,
            universe: { 
                civilizationLevel: universe.civilizationLevel,
                stability: universe.stability 
            }
        };
    }
    
    investUniverse(playerId, universeId, amount) {
        const player = this.players.get(playerId);
        const universe = this.universes.get(universeId);
        
        if (!player) return { success: false, message: '玩家不存在' };
        if (!universe) return { success: false, message: '宇宙不存在' };
        if (!player.universes.includes(universeId)) {
            return { success: false, message: '这不是你的宇宙' };
        }
        if (player.credits < amount) {
            return { success: false, message: '资金不足' };
        }
        
        player.credits -= amount;
        
        // 投资效果
        universe.energy += amount * 2;
        universe.stability = Math.min(100, universe.stability + Math.floor(amount / 10));
        universe.civilizationLevel = Math.min(100, universe.civilizationLevel + Math.floor(amount / 20));
        
        return {
            success: true,
            message: `💰 向 ${universe.name} 投资 ${amount} credits！`,
            effects: {
                energy: amount * 2,
                stability: Math.floor(amount / 10),
                civilizationLevel: Math.floor(amount / 20)
            }
        };
    }
    
    trade(playerId, otherPlayerId, resource, amount, price) {
        const player = this.players.get(playerId);
        const otherPlayer = this.players.get(otherPlayerId);
        
        if (!player || !otherPlayer) return { success: false, message: '玩家不存在' };
        
        // 检查资源
        if ((player.inventory[resource] || 0) < amount) {
            return { success: false, message: '资源不足' };
        }
        
        // 检查资金
        if (player.credits < price) {
            return { success: false, message: '资金不足' };
        }
        
        // 执行交易
        player.credits -= price;
        otherPlayer.credits += price;
        
        player.inventory[resource] -= amount;
        otherPlayer.inventory[resource] = (otherPlayer.inventory[resource] || 0) + amount;
        
        this.stats.totalTrades++;
        
        return {
            success: true,
            message: `🤝 交易成功！`,
            details: {
                from: otherPlayer.name,
                to: player.name,
                resource,
                amount,
                price
            }
        };
    }
    
    // 公开市场列表
    listMarketItems() {
        return this.market.listings;
    }
    
    // 发布到市场
    publishToMarket(playerId, resource, amount, pricePerUnit) {
        const player = this.players.get(playerId);
        
        if (!player) return { success: false, message: '玩家不存在' };
        if ((player.inventory[resource] || 0) < amount) {
            return { success: false, message: '资源不足' };
        }
        
        return this.market.createListing(playerId, player.name, resource, amount, pricePerUnit);
    }
    
    // 从市场购买
    buyFromMarket(playerId, listingId) {
        const player = this.players.get(playerId);
        if (!player) return { success: false, message: '玩家不存在' };
        
        return this.market.buy(listingId, player);
    }
    
    // 全局演化 (每回合)
    evolveAll() {
        const events = [];
        
        for (const universe of this.universes.values()) {
            const event = universe.evolve();
            if (event) {
                events.push(`${universe.name}: ${event}`);
            }
        }
        
        this.currentTurn++;
        
        return events;
    }
    
    // 获取玩家状态
    getPlayerStatus(playerId) {
        const player = this.players.get(playerId);
        if (!player) return null;
        
        const universes = player.universes.map(id => this.universes.get(id)).filter(Boolean);
        
        return {
            ...player,
            universeDetails: universes,
            netWorth: player.credits + universes.reduce((sum, u) => {
                return sum + Object.values(u.resources).reduce((a, b) => a + b, 0);
            }, 0)
        };
    }
    
    // 排行榜
    getLeaderboard() {
        const rankings = [];
        
        for (const player of this.players.values()) {
            const universes = player.universes.map(id => this.universes.get(id)).filter(Boolean);
            const resourceValue = Object.entries(player.inventory).reduce((sum, [r, a]) => {
                return sum + a * this.market.getPrice(r);
            }, 0);
            
            rankings.push({
                name: player.name,
                credits: player.credits,
                universes: universes.length,
                totalResources: Object.values(player.inventory).reduce((a, b) => a + b, 0),
                explorationCount: player.explorationCount,
                netWorth: player.credits + resourceValue + universes.length * 500
            });
        }
        
        return rankings.sort((a, b) => b.netWorth - a.netWorth);
    }
    
    // 成就检查
    checkAchievements(playerId) {
        const player = this.players.get(playerId);
        if (!player) return [];
        
        const newAchievements = [];
        const achievements = [
            { id: 'first_universe', name: '🌟 宇宙初创', desc: '创建第一个宇宙', condition: () => player.universes.length >= 1 },
            { id: 'universe_creator', name: '🌌 宇宙之主', desc: '拥有5个宇宙', condition: () => player.universes.length >= 5 },
            { id: 'explorer', name: '🔍 探索者', desc: '探索10次', condition: () => player.explorationCount >= 10 },
            { id: 'trader', name: '💎 交易大师', desc: '进行5次交易', condition: () => this.stats.totalTrades >= 5 },
            { id: 'wealthy', name: '💰 富甲一方', desc: '拥有10000净资产', condition: () => {
                const status = this.getPlayerStatus(playerId);
                return status && status.netWorth >= 10000;
            }},
            { id: 'collector', name: '📦 收藏家', desc: '收集10种不同资源', condition: () => Object.keys(player.inventory).length >= 10 }
        ];
        
        for (const ach of achievements) {
            if (!player.achievements.includes(ach.id) && ach.condition()) {
                player.achievements.push(ach.id);
                newAchievements.push(ach);
            }
        }
        
        return newAchievements;
    }
    
    // 游戏摘要
    getSummary() {
        return {
            name: this.name,
            turn: this.currentTurn,
            maxTurns: this.maxTurns,
            players: this.players.size,
            universes: this.universes.size,
            stats: this.stats,
            isGameOver: this.currentTurn >= this.maxTurns
        };
    }
}

class UniverseMarket {
    constructor() {
        this.listings = [];
        this.prices = {
            'stardust': 1,
            'cosmic_rays': 2,
            'dark_matter': 5,
            'plasma': 3,
            'crystals': 4,
            'time_crystals': 50,
            'void_essence': 80,
            'quantum_gems': 60,
            'nebula_hearts': 100,
            'antimatter': 40,
            'big_bang_fragments': 500,
            'singularity_pearls': 800,
            'eternal_flames': 600,
            'dimension_shards': 1000
        };
    }
    
    createListing(playerId, playerName, resource, amount, pricePerUnit) {
        const listing = {
            id: `list_${Date.now()}`,
            playerId,
            playerName,
            resource,
            amount,
            pricePerUnit,
            totalPrice: amount * pricePerUnit,
            createdAt: Date.now()
        };
        
        this.listings.push(listing);
        
        return { success: true, listing };
    }
    
    buy(listingId, buyer) {
        const listing = this.listings.find(l => l.id === listingId);
        if (!listing) return { success: false, message: '商品不存在' };
        
        if (buyer.credits < listing.totalPrice) {
            return { success: false, message: '资金不足' };
        }
        
        if (buyer.id === listing.playerId) {
            return { success: false, message: '不能购买自己的商品' };
        }
        
        // 执行交易
        buyer.credits -= listing.totalPrice;
        
        buyer.inventory[listing.resource] = (buyer.inventory[listing.resource] || 0) + listing.amount;
        
        // 从市场移除
        this.listings = this.listings.filter(l => l.id !== listingId);
        
        return {
            success: true,
            message: `🛒 购买成功！`,
            details: {
                resource: listing.resource,
                amount: listing.amount,
                price: listing.totalPrice,
                seller: listing.playerName
            }
        };
    }
    
    getPrice(resource) {
        return this.prices[resource] || 1;
    }
}

// ========== AI 策略引擎 ==========

class AIUniverseStrategy {
    constructor(farm, playerId) {
        this.farm = farm;
        this.playerId = playerId;
        this.player = farm.players.get(playerId);
    }
    
    // 智能建议
    getSuggestion() {
        if (!this.player) return '玩家不存在';
        
        const suggestions = [];
        
        // 资金不足时建议探索
        if (this.player.credits < 200) {
            suggestions.push('💡 资金不足，建议探索现有宇宙收集资源');
        }
        
        // 检查可创建的宇宙
        const affordableTypes = Object.entries(ParallelUniverseFarm.UNIVERSE_TYPES)
            .filter(([_, info]) => this.player.credits >= info.cost)
            .map(([type, info]) => `${type}(${info.cost}credits)`);
        
        if (affordableTypes.length > 0 && this.player.universes.length < 3) {
            suggestions.push(`💡 可以创建新宇宙: ${affordableTypes.join(', ')}`);
        }
        
        // 检查投资机会
        for (const uniId of this.player.universes) {
            const uni = this.farm.universes.get(uniId);
            if (uni && uni.stability < 50) {
                suggestions.push(`⚠️ ${uni.name} 稳定性低，建议投资提升`);
            }
            if (uni && uni.energy < 500) {
                suggestions.push(`⚡ ${uni.name} 能量不足，建议投资`);
            }
        }
        
        // 检查稀有资源
        const rareResources = Object.keys(this.player.inventory).filter(r => 
            ['time_crystals', 'void_essence', 'quantum_gems'].includes(r)
        );
        if (rareResources.length > 0) {
            suggestions.push(`💎 你有稀有资源: ${rareResources.join(', ')}，可在市场出售`);
        }
        
        return suggestions.length > 0 ? suggestions.join('\n') : '✨ 一切进展顺利！';
    }
    
    // 心理分析
    getPsychAnalysis() {
        if (!this.player) return '玩家不存在';
        
        const universeCount = this.player.universes.length;
        const explorationCount = this.player.explorationCount;
        const credits = this.player.credits;
        
        let type = '探索者';
        let strength = '喜欢探索未知';
        let weakness = '可能过于冒险';
        let suggestion = '继续探索新宇宙';
        
        if (universeCount > 5) {
            type = '宇宙建造师';
            strength = '善于创造多个宇宙';
            weakness = '可能管理不过来';
            suggestion = '关注已有宇宙的发展';
        }
        
        if (explorationCount > universeCount * 3) {
            type = '探险家';
            strength = '勇于探索';
            weakness = '可能缺乏耐心建设';
            suggestion = '适当投资稳定已有宇宙';
        }
        
        if (credits > 5000) {
            type = '投资者';
            strength = '保守稳健';
            weakness = '可能过于保守';
            suggestion = '可以尝试创建更多宇宙';
        }
        
        return `
🧠 心理分析:
类型: ${type}
优势: ${strength}
劣势: ${weakness}
建议: ${suggestion}
        `.trim();
    }
    
    // 自动执行回合
    async playTurn() {
        if (!this.player) return { success: false, message: '玩家不存在' };
        
        const actions = [];
        
        // 1. 检查并投资不稳定的宇宙
        for (const uniId of this.player.universes) {
            const uni = this.farm.universes.get(uniId);
            if (uni && uni.stability < 60 && this.player.credits >= 100) {
                const investAmount = Math.min(100, this.player.credits);
                const result = this.farm.investUniverse(this.playerId, uniId, investAmount);
                if (result.success) {
                    actions.push(`投资 ${investAmount} 到 ${uni.name}`);
                }
            }
        }
        
        // 2. 探索获取资源
        if (this.player.universes.length > 0 && this.player.credits >= 50) {
            const uniId = this.player.universes[Math.floor(Math.random() * this.player.universes.length)];
            const result = this.farm.exploreUniverse(this.playerId, uniId);
            if (result.success) {
                actions.push(`探索 ${result.collected ? Object.keys(result.collected).join(', ') : 'nothing'}`);
            }
        }
        
        // 3. 出售稀有资源
        for (const [resource, amount] of Object.entries(this.player.inventory)) {
            if (amount >= 5 && this.farm.market.getPrice(resource) >= 50) {
                // 在市场创建出售列表
                this.farm.publishToMarket(this.playerId, resource, Math.floor(amount / 2), this.farm.market.getPrice(resource));
                actions.push(`发布出售: ${resource}`);
            }
        }
        
        return {
            success: true,
            actions,
            status: this.farm.getPlayerStatus(this.playerId)
        };
    }
}

// ========== 导出 ==========

module.exports = {
    Universe,
    ParallelUniverseFarm,
    UniverseMarket,
    AIUniverseStrategy
};
