import { defineStore } from 'pinia'

export interface Resources {
  wood: number
  stones: number
  gold: number
}

export const useResourcesStore = defineStore('resources', {
  state: (): Resources => ({
    wood: 10,
    stones: 10,
    gold: 10,
  }),

  actions: {
    add(resource: keyof Resources, amount: number) {
      this[resource] += amount
    },

    spend(resource: keyof Resources, amount: number): boolean {
      if (this[resource] < amount) return false
      this[resource] -= amount
      return true
    },

    canAfford(cost: Partial<Resources>): boolean {
      return Object.entries(cost).every(
        ([key, amount]) => this[key as keyof Resources] >= (amount ?? 0)
      )
    },

    spendMultiple(cost: Partial<Resources>): boolean {
      if (!this.canAfford(cost)) return false
      for (const [key, amount] of Object.entries(cost)) {
        this[key as keyof Resources] -= amount ?? 0
      }
      return true
    },
  },
})
