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
    <div class="castle">
      <!-- Main Keep -->
      <div class="keep">
        <div class="keep-body">
          <div class="keep-window" />
          <div class="keep-window" />
          <div class="keep-door" />
        </div>
        <div class="keep-roof" />
        <div class="keep-flag">
          <div class="flag-pole" />
          <div class="flag-banner" />
        </div>
      </div>

      <!-- Left Tower -->
      <div class="tower tower-left">
        <div class="tower-body">
          <div class="tower-window" />
        </div>
        <div class="tower-roof" />
      </div>

      <!-- Right Tower -->
      <div class="tower tower-right">
        <div class="tower-body">
          <div class="tower-window" />
        </div>
        <div class="tower-roof" />
      </div>

      <!-- Walls -->
      <div class="wall wall-left" />
      <div class="wall wall-right" />

      <!-- Gate -->
      <div class="gate">
        <div class="gate-arch" />
        <div class="portcullis" />
      </div>
    </div>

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

const resources = useResourcesStore()

defineEmits<{
  navigate: [destination: 'explore' | 'build']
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

/* ── Castle ── */
.castle {
  position: absolute;
  bottom: 45%;
  left: 50%;
  transform: translateX(-50%);
  width: 220px;
  height: 180px;
  z-index: 3;
}

/* Keep */
.keep {
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  z-index: 5;
}

.keep-body {
  width: 80px;
  height: 100px;
  background: linear-gradient(135deg, #8b8378 0%, #6b6460 50%, #5a524e 100%);
  border: 2px solid #4a4340;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: flex-end;
  gap: 8px;
  padding-bottom: 4px;
  position: relative;
}

/* Battlements on keep */
.keep-body::before {
  content: '';
  position: absolute;
  top: -8px;
  left: -2px;
  right: -2px;
  height: 8px;
  background:
    repeating-linear-gradient(
      90deg,
      #6b6460 0px,
      #6b6460 10px,
      transparent 10px,
      transparent 16px
    );
}

.keep-window {
  width: 12px;
  height: 18px;
  background: #ffd54f;
  border-radius: 6px 6px 0 0;
  box-shadow: 0 0 6px 2px rgba(255, 213, 79, 0.4);
  position: relative;
}

.keep-window::after {
  content: '';
  position: absolute;
  left: 50%;
  top: 0;
  bottom: 0;
  width: 2px;
  background: #4a4340;
  transform: translateX(-50%);
}

.keep-door {
  width: 22px;
  height: 30px;
  background: #3e2723;
  border-radius: 11px 11px 0 0;
  border: 2px solid #4a4340;
  position: absolute;
  bottom: -2px;
  left: 50%;
  transform: translateX(-50%);
}

.keep-roof {
  width: 0;
  height: 0;
  border-left: 50px solid transparent;
  border-right: 50px solid transparent;
  border-bottom: 40px solid #8b1a1a;
  position: absolute;
  top: -48px;
  left: 50%;
  transform: translateX(-50%);
  filter: drop-shadow(0 2px 2px rgba(0, 0, 0, 0.3));
}

.keep-flag {
  position: absolute;
  top: -78px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 10;
}

.flag-pole {
  width: 2px;
  height: 30px;
  background: #5a524e;
  margin: 0 auto;
}

.flag-banner {
  width: 18px;
  height: 12px;
  background: #d4af37;
  position: absolute;
  top: 0;
  left: 2px;
  clip-path: polygon(0 0, 100% 20%, 80% 50%, 100% 80%, 0 100%);
  animation: flag-wave 2s ease-in-out infinite;
}

@keyframes flag-wave {
  0%, 100% { transform: scaleX(1); }
  50% { transform: scaleX(0.85) skewY(-2deg); }
}

/* Towers */
.tower {
  position: absolute;
  bottom: 0;
  z-index: 4;
}

.tower-left {
  left: 0;
}

.tower-right {
  right: 0;
}

.tower-body {
  width: 40px;
  height: 80px;
  background: linear-gradient(135deg, #7a7068 0%, #5a524e 100%);
  border: 2px solid #4a4340;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
}

.tower-body::before {
  content: '';
  position: absolute;
  top: -6px;
  left: -2px;
  right: -2px;
  height: 6px;
  background:
    repeating-linear-gradient(
      90deg,
      #5a524e 0px,
      #5a524e 7px,
      transparent 7px,
      transparent 12px
    );
}

.tower-window {
  width: 10px;
  height: 14px;
  background: #ffd54f;
  border-radius: 5px 5px 0 0;
  box-shadow: 0 0 4px 1px rgba(255, 213, 79, 0.3);
}

.tower-roof {
  width: 0;
  height: 0;
  border-left: 26px solid transparent;
  border-right: 26px solid transparent;
  border-bottom: 28px solid #6d1515;
  position: absolute;
  top: -34px;
  left: 50%;
  transform: translateX(-50%);
}

/* Walls */
.wall {
  position: absolute;
  bottom: 0;
  height: 50px;
  background: linear-gradient(180deg, #6b6460 0%, #5a524e 100%);
  border: 2px solid #4a4340;
  z-index: 3;
}

.wall::before {
  content: '';
  position: absolute;
  top: -6px;
  left: -2px;
  right: -2px;
  height: 6px;
  background:
    repeating-linear-gradient(
      90deg,
      #5a524e 0px,
      #5a524e 7px,
      transparent 7px,
      transparent 12px
    );
}

.wall-left {
  left: 40px;
  right: calc(50% + 40px);
  width: auto;
}

.wall-right {
  left: calc(50% + 40px);
  right: 40px;
  width: auto;
}

/* Gate */
.gate {
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  z-index: 4;
}

.gate-arch {
  width: 30px;
  height: 40px;
  border: 3px solid #4a4340;
  border-radius: 15px 15px 0 0;
  background: #1a1a1a;
  position: relative;
}

.portcullis {
  position: absolute;
  top: 4px;
  left: 4px;
  right: 4px;
  bottom: 0;
  background:
    repeating-linear-gradient(
      0deg,
      transparent 0px,
      transparent 5px,
      #5a524e 5px,
      #5a524e 6px
    ),
    repeating-linear-gradient(
      90deg,
      transparent 0px,
      transparent 5px,
      #5a524e 5px,
      #5a524e 6px
    );
  opacity: 0.6;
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
</style>
