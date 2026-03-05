<template>
  <div class="build-page">
    <header class="page-header">
      <button class="back-btn" @click="$router.push('/')">← Castle</button>
      <h1>Build Castle</h1>
    </header>

    <div class="castle-display">
      <CastleGraphic />
      <p class="castle-level-label">{{ castle.currentLevelInfo.name }}</p>
    </div>

    <div class="content">
      <div v-if="castle.isMaxLevel" class="max-level">
        <p>Your castle has reached its full glory!</p>
      </div>
      <div v-else class="upgrade-panel">
        <h2>Upgrade to {{ castle.nextLevelInfo?.name }}</h2>
        <div class="cost-list">
          <div v-if="castle.nextLevelInfo?.cost.wood" class="cost-item">
            <span>🪵 Wood</span>
            <span :class="{ insufficient: resources.wood < (castle.nextLevelInfo?.cost.wood ?? 0) }">
              {{ resources.wood }} / {{ castle.nextLevelInfo?.cost.wood }}
            </span>
          </div>
          <div v-if="castle.nextLevelInfo?.cost.stones" class="cost-item">
            <span>🪨 Stones</span>
            <span :class="{ insufficient: resources.stones < (castle.nextLevelInfo?.cost.stones ?? 0) }">
              {{ resources.stones }} / {{ castle.nextLevelInfo?.cost.stones }}
            </span>
          </div>
          <div v-if="castle.nextLevelInfo?.cost.gold" class="cost-item">
            <span>🪙 Gold</span>
            <span :class="{ insufficient: resources.gold < (castle.nextLevelInfo?.cost.gold ?? 0) }">
              {{ resources.gold }} / {{ castle.nextLevelInfo?.cost.gold }}
            </span>
          </div>
        </div>
        <button
          class="upgrade-btn"
          :disabled="!castle.canUpgrade"
          @click="castle.upgrade()"
        >
          Upgrade Castle
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCastleStore } from '~/stores/castle'
import { useResourcesStore } from '~/stores/resources'

const castle = useCastleStore()
const resources = useResourcesStore()
</script>

<style scoped>
.build-page {
  min-height: 100dvh;
  background: linear-gradient(180deg, #1a150f 0%, #3a2a1b 50%, #1a150f 100%);
  color: #f5e6c8;
  font-family: 'Georgia', 'Times New Roman', serif;
}

.page-header {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px 20px;
  background: rgba(0, 0, 0, 0.3);
  border-bottom: 1px solid rgba(140, 122, 74, 0.3);
}

.page-header h1 {
  font-size: 1.3rem;
  margin: 0;
}

.back-btn {
  background: none;
  border: 1px solid #8c7a4a;
  color: #d4c4a0;
  padding: 6px 12px;
  border-radius: 6px;
  cursor: pointer;
  font-family: inherit;
  font-size: 0.85rem;
}

.back-btn:active {
  background: rgba(140, 122, 74, 0.2);
}

.castle-display {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 32px 16px 16px;
}

.castle-level-label {
  margin-top: 12px;
  font-size: 0.9rem;
  color: #d4c4a0;
  letter-spacing: 1px;
}

.content {
  padding: 16px 20px;
}

.upgrade-panel h2 {
  font-size: 1.1rem;
  margin: 0 0 16px;
  text-align: center;
}

.cost-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 20px;
}

.cost-item {
  display: flex;
  justify-content: space-between;
  padding: 8px 12px;
  background: rgba(0, 0, 0, 0.3);
  border-radius: 6px;
  border: 1px solid rgba(140, 122, 74, 0.2);
}

.insufficient {
  color: #e57373;
}

.upgrade-btn {
  width: 100%;
  padding: 14px;
  border: 2px solid #8c7a4a;
  border-radius: 8px;
  background: linear-gradient(135deg, #3a2a1b 0%, #5a4a2d 50%, #3a2a1b 100%);
  color: #f5e6c8;
  font-family: inherit;
  font-size: 1.1rem;
  font-weight: bold;
  cursor: pointer;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.6);
  box-shadow:
    0 2px 8px rgba(0, 0, 0, 0.4),
    inset 0 1px 0 rgba(255, 255, 255, 0.1);
}

.upgrade-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.upgrade-btn:not(:disabled):active {
  transform: scale(0.97);
}

.max-level {
  text-align: center;
  padding: 32px 16px;
  font-style: italic;
  color: #d4af37;
}
</style>
