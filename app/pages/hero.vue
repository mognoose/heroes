<template>
  <div class="hero-page">
    <header class="page-header">
      <button class="back-btn" @click="$router.push('/')">← Castle</button>
      <h1>Hero</h1>
    </header>

    <div class="content">
      <!-- Level & XP -->
      <section class="section level-section">
        <div class="level-badge">Lv. {{ hero.level }}</div>
        <div class="xp-bar-wrapper">
          <div class="xp-bar">
            <div class="xp-fill" :style="{ width: (hero.xpProgress * 100) + '%' }" />
          </div>
          <span class="xp-text">{{ hero.xp }} / {{ hero.xpRequired }} XP</span>
        </div>
      </section>

      <!-- Attributes -->
      <section class="section">
        <h2 class="section-title">Attributes</h2>
        <div class="attribute-list">
          <div class="attribute-item">
            <span class="attr-icon">⚔️</span>
            <span class="attr-label">Attack</span>
            <span class="attr-value">{{ hero.attributes.attack }}</span>
          </div>
          <div class="attribute-item">
            <span class="attr-icon">🛡️</span>
            <span class="attr-label">Defense</span>
            <span class="attr-value">{{ hero.attributes.defense }}</span>
          </div>
          <div class="attribute-item">
            <span class="attr-icon">🔮</span>
            <span class="attr-label">Spell Power</span>
            <span class="attr-value">{{ hero.attributes.spellPower }}</span>
          </div>
        </div>
      </section>

      <!-- Gear -->
      <section class="section">
        <h2 class="section-title">Gear</h2>
        <div class="gear-grid">
          <div v-for="gs in GEAR_SLOTS" :key="gs.slot" class="gear-slot">
            <span class="gear-icon">{{ gearIcon(gs.slot) }}</span>
            <span class="gear-label">{{ gs.label }}</span>
            <span class="gear-value">{{ hero.gear[gs.slot]?.name ?? '—' }}</span>
          </div>
        </div>
      </section>

      <!-- Troops -->
      <section class="section">
        <h2 class="section-title">Troops</h2>
        <div class="troop-grid">
          <div
            v-for="(_, i) in MAX_TROOP_SLOTS"
            :key="i"
            class="troop-slot"
            :class="{ locked: !hero.isTroopSlotUnlocked(i) }"
          >
            <template v-if="hero.isTroopSlotUnlocked(i)">
              <span class="troop-icon">{{ hero.troops[i] ? '🧑‍🤝‍🧑' : '➕' }}</span>
              <span class="troop-name">{{ hero.troops[i]?.name ?? 'Empty' }}</span>
            </template>
            <template v-else>
              <span class="troop-icon">🔒</span>
              <span class="troop-name">Locked</span>
            </template>
          </div>
        </div>
      </section>

      <!-- Skill Tree -->
      <section class="section">
        <h2 class="section-title">
          Skill Tree
          <span class="skill-points-badge" v-if="hero.availableSkillPoints > 0">
            {{ hero.availableSkillPoints }} point{{ hero.availableSkillPoints > 1 ? 's' : '' }}
          </span>
        </h2>
        <div class="tree-scroll">
          <div class="tree-canvas">
            <!-- Branch labels -->
            <div class="branch-label" :style="{ left: '80px' }">⚔️ Warfare</div>
            <div class="branch-label" :style="{ left: '220px' }">🛡️ Fortification</div>
            <div class="branch-label" :style="{ left: '360px' }">🔮 Arcane</div>

            <!-- SVG edges -->
            <svg class="tree-edges" :viewBox="`0 0 ${CANVAS_W} ${CANVAS_H}`">
              <path
                v-for="(edge, i) in treeEdges"
                :key="i"
                :d="edge.path"
                :class="['tree-edge', { 'edge-active': edge.active }]"
              />
            </svg>

            <!-- Skill nodes -->
            <div
              v-for="node in TREE_NODES"
              :key="node.id"
              class="tree-node"
              :class="nodeClass(node.id)"
              :style="{ left: node.x + 'px', top: node.y + 'px' }"
              @click="hero.canUnlockSkill(node.id) && hero.unlockSkill(node.id)"
            >
              <span class="node-icon">{{ node.icon }}</span>
              <span class="node-name">{{ skillById(node.id)!.name }}</span>
              <span class="node-desc">{{ skillById(node.id)!.description }}</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useHeroStore, GEAR_SLOTS, SKILL_TREE, type GearSlot, type Skill } from '~/stores/hero'

const MAX_TROOP_SLOTS = 8
const hero = useHeroStore()

function gearIcon(slot: GearSlot): string {
  const icons: Record<GearSlot, string> = {
    helmet: '🪖',
    armor: '🛡️',
    mainHand: '⚔️',
    offHand: '🗡️',
    boots: '👢',
    necklace: '📿',
    cape: '🧣',
  }
  return icons[slot]
}

// ── Skill tree layout ──

const NODE_W = 76
const NODE_H = 64
const CANVAS_W = 460
const CANVAS_H = 380

const TREE_NODES: { id: string; x: number; y: number; icon: string }[] = [
  // Warfare branch (center x=80)
  { id: 'attack-1',    x: 80,  y: 50,  icon: '⚔️' },
  { id: 'troop-slot-3', x: 30,  y: 175, icon: '👥' },
  { id: 'attack-2',    x: 130, y: 175, icon: '⚔️' },
  { id: 'troop-slot-4', x: 30,  y: 300, icon: '👥' },
  { id: 'attack-3',    x: 130, y: 300, icon: '⚔️' },

  // Fortification branch (center x=220)
  { id: 'defense-1',   x: 220, y: 50,  icon: '🛡️' },
  { id: 'troop-slot-5', x: 170, y: 175, icon: '👥' },
  { id: 'defense-2',   x: 270, y: 175, icon: '🛡️' },
  { id: 'troop-slot-6', x: 170, y: 300, icon: '👥' },
  { id: 'defense-3',   x: 270, y: 300, icon: '🛡️' },

  // Arcane branch (center x=360)
  { id: 'spell-1',     x: 360, y: 50,  icon: '🔮' },
  { id: 'troop-slot-7', x: 310, y: 175, icon: '👥' },
  { id: 'spell-2',     x: 410, y: 175, icon: '🔮' },
  { id: 'troop-slot-8', x: 310, y: 300, icon: '👥' },
  { id: 'spell-3',     x: 410, y: 300, icon: '🔮' },
]

const nodeMap = new Map(TREE_NODES.map((n) => [n.id, n]))

function skillById(id: string): Skill | undefined {
  return SKILL_TREE.find((s) => s.id === id)
}

const treeEdges = computed(() => {
  const edges: { path: string; active: boolean }[] = []
  for (const skill of SKILL_TREE) {
    if (!skill.requires) continue
    const to = nodeMap.get(skill.id)
    if (!to) continue
    for (const reqId of skill.requires) {
      const from = nodeMap.get(reqId)
      if (!from) continue
      const x1 = from.x
      const y1 = from.y + NODE_H / 2
      const x2 = to.x
      const y2 = to.y - NODE_H / 2
      const midY = (y1 + y2) / 2
      const path = `M ${x1} ${y1} C ${x1} ${midY}, ${x2} ${midY}, ${x2} ${y2}`
      const active = hero.unlockedSkills.includes(reqId) && hero.unlockedSkills.includes(skill.id)
      edges.push({ path, active })
    }
  }
  return edges
})

function nodeClass(id: string) {
  if (hero.unlockedSkills.includes(id)) return 'node-unlocked'
  if (hero.canUnlockSkill(id)) return 'node-available'
  return 'node-locked'
}
</script>

<style scoped>
.hero-page {
  min-height: 100dvh;
  background: linear-gradient(180deg, #1a0f1a 0%, #2a1a3a 50%, #1a0f1a 100%);
  color: #f5e6c8;
  font-family: 'Georgia', 'Times New Roman', serif;
}

.page-header {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px 20px;
  background: rgba(0, 0, 0, 0.3);
  border-bottom: 1px solid rgba(140, 74, 140, 0.3);
  position: sticky;
  top: 0;
  z-index: 20;
}

.page-header h1 {
  font-size: 1.3rem;
  margin: 0;
}

.back-btn {
  background: none;
  border: 1px solid #8c4a8c;
  color: #d4a0d4;
  padding: 6px 12px;
  border-radius: 6px;
  cursor: pointer;
  font-family: inherit;
  font-size: 0.85rem;
}

.back-btn:active {
  background: rgba(140, 74, 140, 0.2);
}

.content {
  padding: 16px 20px 32px;
  overflow-y: auto;
  max-height: calc(100dvh - 57px);
}

/* ── Sections ── */
.section {
  margin-bottom: 24px;
}

.section-title {
  font-size: 1rem;
  margin: 0 0 12px;
  color: #d4af37;
  display: flex;
  align-items: center;
  gap: 8px;
}

/* ── Level & XP ── */
.level-section {
  display: flex;
  align-items: center;
  gap: 16px;
}

.level-badge {
  font-size: 1.5rem;
  font-weight: bold;
  color: #d4af37;
  text-shadow: 0 0 8px rgba(212, 175, 55, 0.4);
  flex-shrink: 0;
}

.xp-bar-wrapper {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.xp-bar {
  height: 10px;
  background: rgba(0, 0, 0, 0.4);
  border-radius: 5px;
  border: 1px solid rgba(140, 74, 140, 0.3);
  overflow: hidden;
}

.xp-fill {
  height: 100%;
  background: linear-gradient(90deg, #8c4a8c, #c86ac8);
  border-radius: 5px;
  transition: width 0.3s ease;
}

.xp-text {
  font-size: 0.7rem;
  color: #b8a88a;
  font-family: sans-serif;
}

/* ── Attributes ── */
.attribute-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.attribute-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  background: rgba(0, 0, 0, 0.3);
  border-radius: 6px;
  border: 1px solid rgba(140, 74, 140, 0.2);
}

.attr-icon {
  font-size: 1.2rem;
}

.attr-label {
  flex: 1;
  font-size: 0.95rem;
}

.attr-value {
  font-size: 1.1rem;
  font-weight: bold;
  color: #d4af37;
}

/* ── Gear ── */
.gear-grid {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.gear-slot {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  background: rgba(0, 0, 0, 0.3);
  border-radius: 6px;
  border: 1px solid rgba(140, 74, 140, 0.2);
}

.gear-icon {
  font-size: 1.2rem;
  flex-shrink: 0;
}

.gear-label {
  flex: 1;
  font-size: 0.9rem;
  color: #d4c4a0;
}

.gear-value {
  font-size: 0.85rem;
  color: #8a7a6a;
  font-style: italic;
}

/* ── Troops ── */
.troop-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
}

.troop-slot {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 12px 6px;
  background: rgba(0, 0, 0, 0.3);
  border-radius: 6px;
  border: 1px solid rgba(140, 74, 140, 0.2);
}

.troop-slot.locked {
  opacity: 0.4;
  border-style: dashed;
}

.troop-icon {
  font-size: 1.3rem;
}

.troop-name {
  font-size: 0.7rem;
  color: #b8a88a;
  text-align: center;
}

/* ── Skill Tree ── */
.skill-points-badge {
  font-size: 0.75rem;
  background: #8c4a8c;
  color: #f5e6c8;
  padding: 2px 8px;
  border-radius: 10px;
  font-family: sans-serif;
}

.tree-scroll {
  overflow-x: auto;
  margin: 0 -20px;
  padding: 0 20px;
  -webkit-overflow-scrolling: touch;
}

.tree-canvas {
  position: relative;
  width: 460px;
  height: 380px;
  margin: 0 auto;
}

/* ── Branch Labels ── */
.branch-label {
  position: absolute;
  top: 10px;
  transform: translateX(-50%);
  font-size: 0.75rem;
  color: #b8a88a;
  white-space: nowrap;
  letter-spacing: 1px;
  text-transform: uppercase;
  font-family: sans-serif;
}

/* ── SVG Edges ── */
.tree-edges {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.tree-edge {
  fill: none;
  stroke: rgba(100, 70, 120, 0.3);
  stroke-width: 2;
  stroke-dasharray: 6 4;
}

.tree-edge.edge-active {
  stroke: #4a8c5c;
  stroke-width: 2.5;
  stroke-dasharray: none;
  filter: drop-shadow(0 0 3px rgba(74, 140, 92, 0.5));
}

/* ── Tree Nodes ── */
.tree-node {
  position: absolute;
  width: 76px;
  height: 64px;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1px;
  border-radius: 8px;
  border: 2px solid;
  cursor: pointer;
  transition: all 0.2s ease;
  text-align: center;
}

.tree-node:active {
  transform: translate(-50%, -50%) scale(0.94);
}

.node-icon {
  font-size: 1.1rem;
  line-height: 1;
}

.node-name {
  font-size: 0.5rem;
  font-weight: bold;
  line-height: 1.1;
  color: #f5e6c8;
}

.node-desc {
  font-size: 0.45rem;
  color: #b8a88a;
  font-family: sans-serif;
  line-height: 1;
}

/* Node states */
.node-unlocked {
  background: rgba(30, 60, 30, 0.6);
  border-color: #4a8c5c;
  box-shadow:
    0 0 8px rgba(74, 140, 92, 0.3),
    inset 0 1px 0 rgba(255, 255, 255, 0.1);
}

.node-available {
  background: linear-gradient(135deg, #3a1a3a, #5a2a5a);
  border-color: #c86ac8;
  box-shadow:
    0 0 10px rgba(200, 106, 200, 0.4),
    0 0 20px rgba(200, 106, 200, 0.15);
  animation: pulse-glow 2s ease-in-out infinite;
}

.node-locked {
  background: rgba(0, 0, 0, 0.4);
  border-color: rgba(100, 70, 120, 0.3);
  border-style: dashed;
  opacity: 0.5;
  cursor: not-allowed;
}

.node-locked:active {
  transform: translate(-50%, -50%);
}

@keyframes pulse-glow {
  0%, 100% { box-shadow: 0 0 10px rgba(200, 106, 200, 0.4), 0 0 20px rgba(200, 106, 200, 0.15); }
  50% { box-shadow: 0 0 14px rgba(200, 106, 200, 0.6), 0 0 28px rgba(200, 106, 200, 0.25); }
}
</style>
