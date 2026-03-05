<template>
  <Teleport to="body">
    <div v-if="encounter" class="modal-overlay" @click.self="explore.closeEncounter()">
      <div class="modal-card">
        <div class="modal-icon">{{ encounterIcon }}</div>
        <h2 class="modal-title">{{ encounter.title }}</h2>
        <p class="modal-description">{{ encounter.description }}</p>

        <div v-if="!encounter.resolved" class="modal-actions">
          <button class="action-btn engage-btn" @click="explore.engage()">
            <span>⚔️ Engage</span>
          </button>
          <button class="action-btn flee-btn" @click="explore.flee()">
            <span>🏃 Flee</span>
          </button>
        </div>

        <div v-else class="modal-result">
          <div v-if="encounter.result === 'engaged'" class="result-engaged">
            <p class="result-label">Victory!</p>
            <div class="rewards">
              <span v-if="encounter.reward?.wood">🪵 +{{ encounter.reward.wood }}</span>
              <span v-if="encounter.reward?.stones">🪨 +{{ encounter.reward.stones }}</span>
              <span v-if="encounter.reward?.gold">🪙 +{{ encounter.reward.gold }}</span>
            </div>
          </div>
          <div v-else class="result-fled">
            <p class="result-label">You fled safely.</p>
          </div>
          <button class="action-btn close-btn" @click="explore.closeEncounter()">
            Continue
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useExploreStore } from '~/stores/explore'

const explore = useExploreStore()
const encounter = computed(() => explore.activeEncounter)

const encounterIcon = computed(() => {
  switch (encounter.value?.type) {
    case 'treasure': return '💰'
    case 'monster': return '👹'
    case 'merchant': return '🧳'
    case 'ruins': return '🏚️'
    case 'shrine': return '⛩️'
    default: return '❓'
  }
})
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  z-index: 100;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 24px;
}

.modal-card {
  background: linear-gradient(135deg, #2a2218 0%, #1a150f 50%, #2a2218 100%);
  border: 2px solid #8c7a4a;
  border-radius: 12px;
  padding: 28px 24px;
  max-width: 340px;
  width: 100%;
  text-align: center;
  box-shadow:
    0 8px 32px rgba(0, 0, 0, 0.6),
    inset 0 1px 0 rgba(255, 255, 255, 0.05);
  font-family: 'Georgia', 'Times New Roman', serif;
  color: #f5e6c8;
}

.modal-icon {
  font-size: 2.5rem;
  margin-bottom: 8px;
}

.modal-title {
  font-size: 1.3rem;
  margin: 0 0 12px;
  color: #d4af37;
  text-shadow: 0 1px 3px rgba(0, 0, 0, 0.5);
}

.modal-description {
  font-size: 0.9rem;
  line-height: 1.5;
  color: #c4b498;
  margin: 0 0 24px;
}

.modal-actions {
  display: flex;
  gap: 12px;
}

.action-btn {
  flex: 1;
  padding: 12px 16px;
  border: 2px solid;
  border-radius: 8px;
  cursor: pointer;
  font-family: inherit;
  font-size: 1rem;
  font-weight: bold;
  color: #f5e6c8;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.6);
  box-shadow:
    0 2px 6px rgba(0, 0, 0, 0.4),
    inset 0 1px 0 rgba(255, 255, 255, 0.1);
}

.action-btn:active {
  transform: scale(0.97);
}

.engage-btn {
  background: linear-gradient(135deg, #1b3a2a 0%, #2d5a3a 50%, #1b3a2a 100%);
  border-color: #4a8c5c;
}

.flee-btn {
  background: linear-gradient(135deg, #3a1b1b 0%, #5a2d2d 50%, #3a1b1b 100%);
  border-color: #8c4a4a;
}

.close-btn {
  width: 100%;
  background: linear-gradient(135deg, #3a2a1b 0%, #5a4a2d 50%, #3a2a1b 100%);
  border-color: #8c7a4a;
  margin-top: 16px;
}

.modal-result {
  margin-top: 4px;
}

.result-label {
  font-size: 1.1rem;
  font-weight: bold;
  margin: 0 0 8px;
}

.result-engaged .result-label {
  color: #4a8c5c;
}

.result-fled .result-label {
  color: #8c8c4a;
}

.rewards {
  display: flex;
  justify-content: center;
  gap: 16px;
  font-size: 1rem;
  color: #d4c4a0;
}
</style>
