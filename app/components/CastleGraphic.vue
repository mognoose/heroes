<template>
  <div class="castle-graphic" :class="`castle-level-${castle.level}`">
    <!-- Main Keep -->
    <div class="keep">
      <div class="keep-body">
        <div class="keep-window" />
        <div v-if="castle.level >= 3" class="keep-window" />
        <div class="keep-door" />
      </div>
      <div v-if="castle.level >= 3" class="keep-roof" />
      <div v-if="castle.level >= 3" class="keep-flag">
        <div class="flag-pole" />
        <div class="flag-banner" />
      </div>
    </div>

    <!-- Left Tower (level 3+) -->
    <div v-if="castle.level >= 3" class="tower tower-left">
      <div class="tower-body">
        <div class="tower-window" />
      </div>
      <div class="tower-roof" />
    </div>

    <!-- Right Tower (level 3+) -->
    <div v-if="castle.level >= 3" class="tower tower-right">
      <div class="tower-body">
        <div class="tower-window" />
      </div>
      <div class="tower-roof" />
    </div>

    <!-- Walls (level 2+) -->
    <div v-if="castle.level >= 2" class="wall wall-left" />
    <div v-if="castle.level >= 2" class="wall wall-right" />

    <!-- Gate (level 4+) -->
    <div v-if="castle.level >= 4" class="gate">
      <div class="gate-arch" />
      <div class="portcullis" />
    </div>

    <!-- Extra towers (level 5) -->
    <div v-if="castle.level >= 5" class="tower tower-far-left">
      <div class="tower-body">
        <div class="tower-window" />
      </div>
      <div class="tower-roof" />
    </div>
    <div v-if="castle.level >= 5" class="tower tower-far-right">
      <div class="tower-body">
        <div class="tower-window" />
      </div>
      <div class="tower-roof" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCastleStore } from '~/stores/castle'

const castle = useCastleStore()
</script>

<style scoped>
.castle-graphic {
  position: relative;
  width: 220px;
  height: 180px;
  transition: width 0.5s ease, height 0.5s ease;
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

/* ── Castle Level Scaling ── */

/* Level 1: Puny Keep - small, no extras */
.castle-level-1 {
  width: 100px;
  height: 120px;
}

.castle-level-1 .keep-body {
  width: 60px;
  height: 70px;
}

.castle-level-1 .keep-roof {
  border-left-width: 38px;
  border-right-width: 38px;
  border-bottom-width: 30px;
  top: -38px;
}

/* Level 2: Wooden Outpost - keep + walls, wood tint */
.castle-level-2 {
  width: 160px;
  height: 140px;
}

.castle-level-2 .keep-body {
  width: 70px;
  height: 85px;
}

.castle-level-2 .keep-roof {
  border-left-width: 44px;
  border-right-width: 44px;
  border-bottom-width: 35px;
  top: -43px;
}

.castle-level-2 .wall {
  height: 40px;
  background: linear-gradient(180deg, #7a6038 0%, #5a4828 100%);
  border-color: #4a3a20;
}

.castle-level-2 .wall::before {
  background: repeating-linear-gradient(
    90deg,
    #5a4828 0px,
    #5a4828 7px,
    transparent 7px,
    transparent 12px
  );
}

.castle-level-2 .wall-left {
  left: 10px;
  right: calc(50% + 35px);
}

.castle-level-2 .wall-right {
  left: calc(50% + 35px);
  right: 10px;
}

.castle-level-2 .keep-flag {
  top: -68px;
}

/* Level 3: Stone Fortress - keep + towers + walls */
.castle-level-3 {
  width: 220px;
  height: 180px;
}

/* Level 4: Grand Castle - larger, with gate */
.castle-level-4 {
  width: 260px;
  height: 210px;
}

.castle-level-4 .keep-body {
  width: 90px;
  height: 120px;
}

.castle-level-4 .keep-roof {
  border-left-width: 56px;
  border-right-width: 56px;
  border-bottom-width: 45px;
  top: -53px;
}

.castle-level-4 .keep-flag {
  top: -88px;
}

.castle-level-4 .tower-body {
  width: 44px;
  height: 95px;
}

.castle-level-4 .tower-roof {
  border-left-width: 28px;
  border-right-width: 28px;
  border-bottom-width: 32px;
  top: -38px;
}

.castle-level-4 .wall {
  height: 60px;
}

.castle-level-4 .wall-left {
  left: 44px;
  right: calc(50% + 45px);
}

.castle-level-4 .wall-right {
  left: calc(50% + 45px);
  right: 44px;
}

/* Level 5: Fairytale Castle - grand, extra towers */
.castle-level-5 {
  width: 320px;
  height: 240px;
}

.castle-level-5 .keep-body {
  width: 100px;
  height: 140px;
}

.castle-level-5 .keep-roof {
  border-left-width: 62px;
  border-right-width: 62px;
  border-bottom-width: 55px;
  top: -63px;
  border-bottom-color: #a01c1c;
}

.castle-level-5 .keep-flag {
  top: -100px;
}

.castle-level-5 .keep-flag .flag-pole {
  height: 36px;
}

.castle-level-5 .keep-flag .flag-banner {
  width: 22px;
  height: 15px;
  background: #e8c840;
}

.castle-level-5 .tower-body {
  width: 48px;
  height: 110px;
}

.castle-level-5 .tower-roof {
  border-left-width: 30px;
  border-right-width: 30px;
  border-bottom-width: 36px;
  top: -42px;
  border-bottom-color: #a01c1c;
}

.castle-level-5 .tower-left {
  left: 30px;
}

.castle-level-5 .tower-right {
  right: 30px;
}

.castle-level-5 .wall {
  height: 70px;
}

.castle-level-5 .wall-left {
  left: 78px;
  right: calc(50% + 50px);
}

.castle-level-5 .wall-right {
  left: calc(50% + 50px);
  right: 78px;
}

.castle-level-5 .gate-arch {
  width: 36px;
  height: 48px;
  border-radius: 18px 18px 0 0;
}

/* Far towers (level 5 only) */
.tower-far-left {
  left: -10px;
}

.tower-far-right {
  right: -10px;
}

.castle-level-5 .tower-far-left .tower-body,
.castle-level-5 .tower-far-right .tower-body {
  width: 36px;
  height: 75px;
}

.castle-level-5 .tower-far-left .tower-roof,
.castle-level-5 .tower-far-right .tower-roof {
  border-left-width: 24px;
  border-right-width: 24px;
  border-bottom-width: 26px;
  top: -32px;
}
</style>
