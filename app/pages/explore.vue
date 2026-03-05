<template>
  <div class="explore-page">
    <header class="page-header">
      <button class="back-btn" @click="$router.push('/')">← Castle</button>
      <h1>Explore</h1>
      <span class="step-counter">Steps: {{ explore.totalSteps }}</span>
    </header>

    <div class="path-area" @click="onAreaClick">
      <!-- Path lines connecting dots -->
      <svg v-if="explore.steps.length > 1" class="path-lines">
        <line
          v-for="(step, i) in explore.steps.slice(1)"
          :key="`line-${step.id}`"
          :x1="explore.steps[i]!.x"
          :y1="explore.steps[i]!.y"
          :x2="step.x"
          :y2="step.y"
          class="path-line"
        />
      </svg>

      <!-- Step dots -->
      <div
        v-for="step in explore.steps"
        :key="step.id"
        class="step-dot"
        :class="{
          'has-encounter': !!step.encounter,
          'encounter-resolved': step.encounter?.resolved,
          'encounter-engaged': step.encounter?.result === 'engaged',
          'encounter-fled': step.encounter?.result === 'fled',
        }"
        :style="{ left: step.x + 'px', top: step.y + 'px' }"
        @click.stop="step.encounter ? explore.openEncounter(step.encounter.id) : undefined"
      >
        <span v-if="step.encounter" class="encounter-icon">{{ getEncounterIcon(step.encounter.type) }}</span>
      </div>

      <!-- Tap hint -->
      <div v-if="explore.steps.length === 0" class="tap-hint">
        <p>Tap anywhere to start exploring</p>
        <p class="tap-subtitle">Each tap simulates a step</p>
      </div>

      <!-- Next encounter indicator -->
      <div v-if="explore.steps.length > 0" class="encounter-indicator">
        <template v-if="explore.stepsUntilEncounter > 0">
          {{ explore.stepsUntilEncounter }} steps until encounter
        </template>
        <template v-else>
          Encounter on next step!
        </template>
      </div>
    </div>

    <EncounterModal />
  </div>
</template>

<script setup lang="ts">
import { useExploreStore } from '~/stores/explore'
import type { Encounter } from '~/stores/explore'

const explore = useExploreStore()

function onAreaClick(event: MouseEvent) {
  const target = event.currentTarget as HTMLElement
  const rect = target.getBoundingClientRect()
  const x = event.clientX - rect.left
  const y = event.clientY - rect.top
  explore.addStep(x, y)
}

function getEncounterIcon(type: Encounter['type']): string {
  switch (type) {
    case 'treasure': return '💰'
    case 'monster': return '👹'
    case 'merchant': return '🧳'
    case 'ruins': return '🏚️'
    case 'shrine': return '⛩️'
    default: return '❓'
  }
}
</script>

<style scoped>
.explore-page {
  height: 100dvh;
  display: flex;
  flex-direction: column;
  background: linear-gradient(180deg, #0f1a0f 0%, #1a3a1a 50%, #0f280f 100%);
  color: #f5e6c8;
  font-family: 'Georgia', 'Times New Roman', serif;
}

.page-header {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px 20px;
  background: rgba(0, 0, 0, 0.3);
  border-bottom: 1px solid rgba(74, 140, 92, 0.3);
  flex-shrink: 0;
}

.page-header h1 {
  font-size: 1.3rem;
  margin: 0;
  flex: 1;
}

.step-counter {
  font-size: 0.85rem;
  color: #8ca88c;
}

.back-btn {
  background: none;
  border: 1px solid #4a8c5c;
  color: #b8d4b8;
  padding: 6px 12px;
  border-radius: 6px;
  cursor: pointer;
  font-family: inherit;
  font-size: 0.85rem;
}

.back-btn:active {
  background: rgba(74, 140, 92, 0.2);
}

/* ── Path Area ── */
.path-area {
  flex: 1;
  position: relative;
  overflow: hidden;
  cursor: crosshair;
}

.path-lines {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.path-line {
  stroke: rgba(74, 140, 92, 0.4);
  stroke-width: 2;
  stroke-dasharray: 4 4;
}

/* ── Step Dots ── */
.step-dot {
  position: absolute;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #4a8c5c;
  border: 2px solid #6ab87a;
  transform: translate(-50%, -50%);
  z-index: 2;
  transition: all 0.3s ease;
}

.step-dot.has-encounter {
  width: 32px;
  height: 32px;
  background: radial-gradient(circle, #5a3a10 0%, #3a2510 100%);
  border: 2px solid #d4af37;
  cursor: pointer;
  box-shadow: 0 0 10px rgba(212, 175, 55, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 3;
}

.step-dot.has-encounter:active {
  transform: translate(-50%, -50%) scale(0.9);
}

.step-dot.encounter-resolved {
  opacity: 0.7;
  box-shadow: none;
}

.step-dot.encounter-engaged {
  border-color: #4a8c5c;
}

.step-dot.encounter-fled {
  border-color: #8c8c4a;
}

.encounter-icon {
  font-size: 0.9rem;
  line-height: 1;
}

/* ── Tap Hint ── */
.tap-hint {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  pointer-events: none;
}

.tap-hint p {
  font-size: 1.2rem;
  color: #6a9a6a;
  margin: 0;
}

.tap-subtitle {
  font-size: 0.8rem !important;
  color: #4a7a4a !important;
  margin-top: 4px !important;
  font-family: sans-serif;
}

/* ── Encounter Indicator ── */
.encounter-indicator {
  position: absolute;
  bottom: 16px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 0.8rem;
  color: #8ca88c;
  background: rgba(0, 0, 0, 0.5);
  padding: 6px 14px;
  border-radius: 20px;
  border: 1px solid rgba(74, 140, 92, 0.3);
  white-space: nowrap;
  pointer-events: none;
  z-index: 5;
}
</style>
