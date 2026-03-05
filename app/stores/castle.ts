import { defineStore } from 'pinia'
import { useResourcesStore, type Resources } from './resources'

export interface CastleLevelCost {
  level: number
  cost: Partial<Resources>
  name: string
}

const CASTLE_LEVELS: CastleLevelCost[] = [
  { level: 1, cost: {}, name: 'Puny Keep' },
  { level: 2, cost: { wood: 10, stones: 5, gold: 5 }, name: 'Wooden Outpost' },
  { level: 3, cost: { wood: 20, stones: 15, gold: 10 }, name: 'Stone Fortress' },
  { level: 4, cost: { wood: 30, stones: 30, gold: 25 }, name: 'Grand Castle' },
  { level: 5, cost: { wood: 50, stones: 50, gold: 50 }, name: 'Fairytale Castle' },
]

export const useCastleStore = defineStore('castle', {
  state: () => ({
    level: 1,
  }),

  getters: {
    currentLevelInfo(): CastleLevelCost {
      return CASTLE_LEVELS[this.level - 1]!
    },

    nextLevelInfo(): CastleLevelCost | null {
      if (this.level >= CASTLE_LEVELS.length) return null
      return CASTLE_LEVELS[this.level]!
    },

    isMaxLevel(): boolean {
      return this.level >= CASTLE_LEVELS.length
    },

    canUpgrade(): boolean {
      const next = this.nextLevelInfo
      if (!next) return false
      const resources = useResourcesStore()
      return resources.canAfford(next.cost)
    },
  },

  actions: {
    upgrade(): boolean {
      const next = this.nextLevelInfo
      if (!next) return false
      const resources = useResourcesStore()
      if (!resources.spendMultiple(next.cost)) return false
      this.level++
      return true
    },
  },
})

export { CASTLE_LEVELS }
