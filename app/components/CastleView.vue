<template>
  <div class="castle-view">
    <!-- Sky gradient background -->
    <div class="sky" />

    <!-- Parallax mountains -->
    <div class="mountains">
      <svg class="mountain-layer back" viewBox="0 0 800 200" preserveAspectRatio="none">
        <polygon points="0,200 100,80 200,140 320,50 440,120 560,40 680,110 800,60 800,200" fill="#4a5568" />
      </svg>
      <svg class="mountain-layer front" viewBox="0 0 800 200" preserveAspectRatio="none">
        <polygon points="0,200 60,140 180,100 280,150 400,70 520,130 640,90 760,140 800,120 800,200" fill="#2d3748" />
      </svg>
    </div>

    <!-- Ground -->
    <div class="ground" />

    <!-- Castle -->
    <div class="castle-wrapper">
      <CastleGraphic />
    </div>

    <!-- Castle Name -->
    <div class="castle-name">{{ castle.currentLevelInfo.name }}</div>

    <!-- Title -->
    <h1 class="game-title">Castle of Heroes</h1>

    <!-- Menu Buttons -->
    <div class="menu-buttons">
      <button class="menu-btn explore-btn" @click="$emit('navigate', 'explore')">
        <span class="btn-icon">⚔️</span>
        <span class="btn-label">Explore</span>
        <span class="btn-subtitle">Venture into the unknown</span>
      </button>

      <button class="menu-btn build-btn" @click="$emit('navigate', 'build')">
        <span class="btn-icon">🏗️</span>
        <span class="btn-label">Build Castle</span>
        <span class="btn-subtitle">Expand your stronghold</span>
      </button>

      <button class="menu-btn hero-btn" @click="$emit('navigate', 'hero')">
        <span class="btn-icon">🧙</span>
        <span class="btn-label">Hero</span>
        <span class="btn-subtitle">Inspect skills, gear &amp; troops</span>
      </button>
    </div>

    <!-- Resource Bar -->
    <div class="resource-bar">
      <div class="resource">
        <span class="resource-icon">🪵</span>
        <span class="resource-value">{{ resources.wood }}</span>
      </div>
      <div class="resource">
        <span class="resource-icon">🪨</span>
        <span class="resource-value">{{ resources.stones }}</span>
      </div>
      <div class="resource">
        <span class="resource-icon">🪙</span>
        <span class="resource-value">{{ resources.gold }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useResourcesStore } from '~/stores/resources'
import { useCastleStore } from '~/stores/castle'

const resources = useResourcesStore()
const castle = useCastleStore()

defineEmits<{
  navigate: [destination: 'explore' | 'build' | 'hero']
}>()
</script>

<style scoped>
.castle-view {
  position: relative;
  width: 100%;
  height: 100dvh;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  user-select: none;
}

/* ── Sky ── */
.sky {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    #0f0c29 0%,
    #302b63 30%,
    #24243e 50%,
    #4a3f6b 70%,
    #c06c42 90%,
    #e8a45c 100%
  );
  z-index: 0;
}

/* Stars */
.sky::after {
  content: '';
  position: absolute;
  inset: 0;
  background-image:
    radial-gradient(1px 1px at 10% 15%, #fff 50%, transparent 100%),
    radial-gradient(1px 1px at 25% 8%, #fff 50%, transparent 100%),
    radial-gradient(1.5px 1.5px at 40% 20%, #ffe9a0 50%, transparent 100%),
    radial-gradient(1px 1px at 55% 5%, #fff 50%, transparent 100%),
    radial-gradient(1px 1px at 70% 18%, #fff 50%, transparent 100%),
    radial-gradient(1.5px 1.5px at 85% 12%, #ffe9a0 50%, transparent 100%),
    radial-gradient(1px 1px at 15% 30%, #fff 50%, transparent 100%),
    radial-gradient(1px 1px at 60% 28%, #fff 50%, transparent 100%),
    radial-gradient(1px 1px at 90% 25%, #fff 50%, transparent 100%),
    radial-gradient(1px 1px at 35% 35%, #fff 50%, transparent 100%);
  animation: twinkle 4s ease-in-out infinite alternate;
}

@keyframes twinkle {
  0% { opacity: 0.6; }
  100% { opacity: 1; }
}

/* ── Mountains ── */
.mountains {
  position: absolute;
  bottom: 45%;
  left: 0;
  right: 0;
  height: 25%;
  z-index: 1;
}

.mountain-layer {
  position: absolute;
  bottom: 0;
  width: 100%;
  height: 100%;
}

.mountain-layer.back {
  opacity: 0.5;
  transform: translateY(-10%);
}

.mountain-layer.front {
  opacity: 0.7;
}

/* ── Ground ── */
.ground {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 50%;
  background: linear-gradient(180deg, #1a3a1a 0%, #0f280f 40%, #0a1f0a 100%);
  z-index: 2;
}

.ground::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 8px;
  background: linear-gradient(180deg, #2d5a2d, transparent);
}

/* ── Castle Wrapper ── */
.castle-wrapper {
  position: absolute;
  bottom: 45%;
  left: 50%;
  transform: translateX(-50%);
  z-index: 3;
}

/* ── Title ── */
.game-title {
  position: absolute;
  top: 6%;
  z-index: 10;
  font-family: 'Georgia', 'Times New Roman', serif;
  font-size: 2rem;
  font-weight: bold;
  color: #f5e6c8;
  text-shadow:
    0 0 10px rgba(212, 175, 55, 0.5),
    0 2px 4px rgba(0, 0, 0, 0.8),
    0 0 30px rgba(212, 175, 55, 0.2);
  letter-spacing: 3px;
  text-transform: uppercase;
  text-align: center;
  padding: 0 1rem;
}

/* ── Menu Buttons ── */
.menu-buttons {
  position: absolute;
  bottom: 60px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 10;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 0 1.5rem;
  width: 100%;
  max-width: 320px;
}

.menu-btn {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 20px;
  border: 2px solid;
  border-radius: 8px;
  cursor: pointer;
  font-family: 'Georgia', 'Times New Roman', serif;
  transition: all 0.2s ease;
  position: relative;
  overflow: hidden;
  text-align: left;
}

.menu-btn::before {
  content: '';
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.2s ease;
}

.menu-btn:active {
  transform: scale(0.97);
}

.menu-btn:active::before {
  opacity: 1;
}

.explore-btn {
  background: linear-gradient(135deg, #1b3a2a 0%, #2d5a3a 50%, #1b3a2a 100%);
  border-color: #4a8c5c;
  box-shadow:
    0 2px 8px rgba(0, 0, 0, 0.4),
    inset 0 1px 0 rgba(255, 255, 255, 0.1);
}

.explore-btn::before {
  background: linear-gradient(135deg, rgba(74, 140, 92, 0.3), transparent);
}

.build-btn {
  background: linear-gradient(135deg, #3a2a1b 0%, #5a4a2d 50%, #3a2a1b 100%);
  border-color: #8c7a4a;
  box-shadow:
    0 2px 8px rgba(0, 0, 0, 0.4),
    inset 0 1px 0 rgba(255, 255, 255, 0.1);
}

.build-btn::before {
  background: linear-gradient(135deg, rgba(140, 122, 74, 0.3), transparent);
}

.hero-btn {
  background: linear-gradient(135deg, #2a1a3a 0%, #4a2a5a 50%, #2a1a3a 100%);
  border-color: #8c4a8c;
  box-shadow:
    0 2px 8px rgba(0, 0, 0, 0.4),
    inset 0 1px 0 rgba(255, 255, 255, 0.1);
}

.hero-btn::before {
  background: linear-gradient(135deg, rgba(140, 74, 140, 0.3), transparent);
}

.btn-icon {
  font-size: 1.5rem;
  flex-shrink: 0;
}

.btn-label {
  display: block;
  font-size: 1.1rem;
  font-weight: bold;
  color: #f5e6c8;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.6);
}

.btn-subtitle {
  display: block;
  font-size: 0.7rem;
  color: #b8a88a;
  font-family: sans-serif;
  margin-top: 2px;
}

/* Stack label + subtitle */
.menu-btn {
  flex-wrap: wrap;
}

.btn-icon + .btn-label {
  flex: 1;
}

.btn-subtitle {
  flex-basis: 100%;
  padding-left: 44px;
  margin-top: -4px;
}

/* ── Resource Bar ── */
.resource-bar {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 20;
  display: flex;
  justify-content: center;
  gap: 24px;
  padding: 10px 16px;
  background: linear-gradient(180deg, rgba(20, 15, 10, 0.85) 0%, rgba(10, 8, 5, 0.95) 100%);
  border-top: 1px solid rgba(212, 175, 55, 0.3);
  font-family: 'Georgia', 'Times New Roman', serif;
}

.resource {
  display: flex;
  align-items: center;
  gap: 6px;
}

.resource-icon {
  font-size: 1.2rem;
}

.resource-value {
  font-size: 1rem;
  font-weight: bold;
  color: #f5e6c8;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.6);
  min-width: 24px;
  text-align: center;
}

/* ── Castle Name ── */
.castle-name {
  position: absolute;
  bottom: 43%;
  left: 50%;
  transform: translateX(-50%);
  z-index: 10;
  font-family: 'Georgia', 'Times New Roman', serif;
  font-size: 0.85rem;
  color: #d4c4a0;
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.8);
  white-space: nowrap;
  letter-spacing: 1px;
}

</style>
