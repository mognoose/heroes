import { defineStore } from 'pinia'
import { useResourcesStore } from './resources'

export interface Encounter {
  id: number
  type: 'treasure' | 'monster' | 'merchant' | 'ruins' | 'shrine'
  title: string
  description: string
  resolved: boolean
  result?: 'engaged' | 'fled'
  reward?: { wood?: number; stones?: number; gold?: number }
}

export interface Step {
  id: number
  x: number
  y: number
  encounter?: Encounter
}

interface EncounterTemplate {
  type: Encounter['type']
  title: string
  description: string
  reward: { wood?: number; stones?: number; gold?: number }
}

const ENCOUNTER_POOL: EncounterTemplate[] = [
  {
    type: 'treasure',
    title: 'Abandoned Chest',
    description: 'You stumble upon a weathered chest half-buried in the dirt. It could contain valuables... or a trap.',
    reward: { gold: 5 },
  },
  {
    type: 'monster',
    title: 'Goblin Ambush',
    description: 'A band of goblins leaps from the bushes, brandishing rusty weapons. They guard a small pile of stolen goods.',
    reward: { wood: 3, gold: 2 },
  },
  {
    type: 'merchant',
    title: 'Wandering Trader',
    description: 'A friendly merchant with a heavy cart offers to trade. He has building materials at a fair price.',
    reward: { wood: 4, stones: 4 },
  },
  {
    type: 'ruins',
    title: 'Crumbling Tower',
    description: 'The remains of an ancient watchtower rise from the hillside. Useful stone could be salvaged from the rubble.',
    reward: { stones: 6 },
  },
  {
    type: 'shrine',
    title: 'Forest Shrine',
    description: 'A mossy shrine sits in a quiet clearing, surrounded by offerings. A faint magical aura pulses within.',
    reward: { gold: 3, wood: 2, stones: 1 },
  },
  {
    type: 'monster',
    title: 'Wolf Pack',
    description: 'A pack of wolves circles you, eyes gleaming in the dim light. Their den likely holds the bones of past travelers... and their belongings.',
    reward: { gold: 4, wood: 1 },
  },
  {
    type: 'treasure',
    title: 'Hidden Mine Entrance',
    description: 'Behind a curtain of vines you discover the entrance to a forgotten mine. Precious ore glints in the darkness.',
    reward: { stones: 5, gold: 3 },
  },
  {
    type: 'ruins',
    title: 'Abandoned Lumber Camp',
    description: 'A deserted lumber camp with neatly stacked logs left behind. Whatever drove the workers away, their loss is your gain.',
    reward: { wood: 8 },
  },
]

const ENCOUNTER_INTERVAL = 5

export const useExploreStore = defineStore('explore', {
  state: () => ({
    steps: [] as Step[],
    activeEncounterId: null as number | null,
    nextEncounterId: 1,
  }),

  getters: {
    activeEncounter(): Encounter | null {
      if (this.activeEncounterId === null) return null
      const step = this.steps.find(s => s.encounter?.id === this.activeEncounterId)
      return step?.encounter ?? null
    },

    totalSteps(): number {
      return this.steps.length
    },

    stepsUntilEncounter(): number {
      const remaining = ENCOUNTER_INTERVAL - (this.steps.length % ENCOUNTER_INTERVAL)
      return remaining === ENCOUNTER_INTERVAL ? 0 : remaining
    },
  },

  actions: {
    addStep(x: number, y: number) {
      const stepNumber = this.steps.length + 1
      const isEncounter = stepNumber % ENCOUNTER_INTERVAL === 0

      const step: Step = {
        id: stepNumber,
        x,
        y,
      }

      if (isEncounter) {
        const template = ENCOUNTER_POOL[Math.floor(Math.random() * ENCOUNTER_POOL.length)]!
        step.encounter = {
          id: this.nextEncounterId++,
          type: template.type,
          title: template.title,
          description: template.description,
          resolved: false,
          reward: { ...template.reward },
        }
      }

      this.steps.push(step)
    },

    openEncounter(encounterId: number) {
      this.activeEncounterId = encounterId
    },

    closeEncounter() {
      this.activeEncounterId = null
    },

    engage() {
      const encounter = this.activeEncounter
      if (!encounter || encounter.resolved) {
        this.closeEncounter()
        return
      }

      encounter.resolved = true
      encounter.result = 'engaged'

      // Grant rewards
      if (encounter.reward) {
        const resources = useResourcesStore()
        if (encounter.reward.wood) resources.add('wood', encounter.reward.wood)
        if (encounter.reward.stones) resources.add('stones', encounter.reward.stones)
        if (encounter.reward.gold) resources.add('gold', encounter.reward.gold)
      }
    },

    flee() {
      const encounter = this.activeEncounter
      if (!encounter || encounter.resolved) {
        this.closeEncounter()
        return
      }

      encounter.resolved = true
      encounter.result = 'fled'
    },
  },
})
