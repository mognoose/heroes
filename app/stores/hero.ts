import { defineStore } from 'pinia'

export type GearSlot = 'helmet' | 'armor' | 'mainHand' | 'offHand' | 'boots' | 'necklace' | 'cape'

export const GEAR_SLOTS: { slot: GearSlot; label: string }[] = [
  { slot: 'helmet', label: 'Helmet' },
  { slot: 'armor', label: 'Armor' },
  { slot: 'mainHand', label: 'Main Hand' },
  { slot: 'offHand', label: 'Off-Hand' },
  { slot: 'boots', label: 'Boots' },
  { slot: 'necklace', label: 'Necklace' },
  { slot: 'cape', label: 'Cape' },
]

export interface GearItem {
  id: string
  name: string
  slot: GearSlot
}

export interface Troop {
  id: string
  name: string
}

export interface Skill {
  id: string
  name: string
  description: string
  effect: SkillEffect
  requires?: string[]
}

export type SkillEffect =
  | { type: 'troop_slot' }
  | { type: 'attribute'; attribute: keyof HeroAttributes; value: number }

export interface HeroAttributes {
  attack: number
  defense: number
  spellPower: number
}

const BASE_ATTRIBUTES: HeroAttributes = {
  attack: 5,
  defense: 5,
  spellPower: 3,
}

const BASE_XP_REQUIRED = 100
const XP_EXPONENT = 1.5

export function xpRequiredForLevel(level: number): number {
  return Math.floor(BASE_XP_REQUIRED * Math.pow(level, XP_EXPONENT))
}

const MAX_TROOP_SLOTS = 8
const INITIAL_TROOP_SLOTS = 2

export const SKILL_TREE: Skill[] = [
  // Warfare branch
  { id: 'attack-1', name: 'Sharpen Blades', description: '+3 Attack', effect: { type: 'attribute', attribute: 'attack', value: 3 } },
  { id: 'troop-slot-3', name: 'Squad Tactics', description: 'Unlock troop slot 3', effect: { type: 'troop_slot' }, requires: ['attack-1'] },
  { id: 'attack-2', name: 'Battle Fury', description: '+5 Attack', effect: { type: 'attribute', attribute: 'attack', value: 5 }, requires: ['attack-1'] },
  { id: 'troop-slot-4', name: 'Battle Formation', description: 'Unlock troop slot 4', effect: { type: 'troop_slot' }, requires: ['troop-slot-3'] },
  { id: 'attack-3', name: 'Wrath', description: '+8 Attack', effect: { type: 'attribute', attribute: 'attack', value: 8 }, requires: ['attack-2'] },

  // Fortification branch
  { id: 'defense-1', name: 'Iron Skin', description: '+3 Defense', effect: { type: 'attribute', attribute: 'defense', value: 3 } },
  { id: 'troop-slot-5', name: 'War Party', description: 'Unlock troop slot 5', effect: { type: 'troop_slot' }, requires: ['defense-1'] },
  { id: 'defense-2', name: 'Fortified Will', description: '+5 Defense', effect: { type: 'attribute', attribute: 'defense', value: 5 }, requires: ['defense-1'] },
  { id: 'troop-slot-6', name: 'Legion Command', description: 'Unlock troop slot 6', effect: { type: 'troop_slot' }, requires: ['troop-slot-5'] },
  { id: 'defense-3', name: 'Aegis', description: '+8 Defense', effect: { type: 'attribute', attribute: 'defense', value: 8 }, requires: ['defense-2'] },

  // Arcane branch
  { id: 'spell-1', name: 'Arcane Study', description: '+3 Spell Power', effect: { type: 'attribute', attribute: 'spellPower', value: 3 } },
  { id: 'troop-slot-7', name: 'Grand Army', description: 'Unlock troop slot 7', effect: { type: 'troop_slot' }, requires: ['spell-1'] },
  { id: 'spell-2', name: 'Elemental Mastery', description: '+5 Spell Power', effect: { type: 'attribute', attribute: 'spellPower', value: 5 }, requires: ['spell-1'] },
  { id: 'troop-slot-8', name: 'Warlord', description: 'Unlock troop slot 8', effect: { type: 'troop_slot' }, requires: ['troop-slot-7'] },
  { id: 'spell-3', name: 'Sorcery', description: '+8 Spell Power', effect: { type: 'attribute', attribute: 'spellPower', value: 8 }, requires: ['spell-2'] },
]

export const useHeroStore = defineStore('hero', {
  state: () => ({
    level: 1,
    xp: 0,
    unlockedSkills: [] as string[],
    troops: Array.from({ length: MAX_TROOP_SLOTS }, () => null) as (Troop | null)[],
    gear: {
      helmet: null,
      armor: null,
      mainHand: null,
      offHand: null,
      boots: null,
      necklace: null,
      cape: null,
    } as Record<GearSlot, GearItem | null>,
  }),

  getters: {
    xpRequired(): number {
      return xpRequiredForLevel(this.level)
    },

    xpProgress(): number {
      return Math.min(this.xp / this.xpRequired, 1)
    },

    attributes(): HeroAttributes {
      const attrs = { ...BASE_ATTRIBUTES }
      for (const id of this.unlockedSkills) {
        const skill = SKILL_TREE.find((s) => s.id === id)
        if (skill?.effect.type === 'attribute') {
          attrs[skill.effect.attribute] += skill.effect.value
        }
      }
      return attrs
    },

    skillPoints(): number {
      return Math.max(0, this.level - 1)
    },

    availableSkillPoints(): number {
      return this.skillPoints - this.unlockedSkills.length
    },

    unlockedTroopSlots(): number {
      const bonusSlots = this.unlockedSkills.filter((id) => {
        const skill = SKILL_TREE.find((s) => s.id === id)
        return skill?.effect.type === 'troop_slot'
      }).length
      return Math.min(INITIAL_TROOP_SLOTS + bonusSlots, MAX_TROOP_SLOTS)
    },

    isTroopSlotUnlocked() {
      return (index: number): boolean => index < this.unlockedTroopSlots
    },

    availableSkills(): Skill[] {
      return SKILL_TREE.filter((s) => !this.unlockedSkills.includes(s.id))
    },

    canUnlockSkill() {
      return (skillId: string): boolean => {
        if (this.availableSkillPoints <= 0) return false
        if (this.unlockedSkills.includes(skillId)) return false
        const skill = SKILL_TREE.find((s) => s.id === skillId)
        if (!skill) return false
        if (skill.requires?.length) {
          return skill.requires.every((req) => this.unlockedSkills.includes(req))
        }
        return true
      }
    },

    isMaxTroopSlots(): boolean {
      return this.unlockedTroopSlots >= MAX_TROOP_SLOTS
    },
  },

  actions: {
    gainXp(amount: number) {
      this.xp += amount
      while (this.xp >= this.xpRequired) {
        this.xp -= this.xpRequired
        this.level++
      }
    },

    unlockSkill(skillId: string): boolean {
      if (!this.canUnlockSkill(skillId)) return false
      this.unlockedSkills.push(skillId)
      return true
    },

    assignTroop(slotIndex: number, troop: Troop): boolean {
      if (slotIndex < 0 || slotIndex >= MAX_TROOP_SLOTS) return false
      if (!this.isTroopSlotUnlocked(slotIndex)) return false
      this.troops[slotIndex] = troop
      return true
    },

    removeTroop(slotIndex: number): boolean {
      if (slotIndex < 0 || slotIndex >= MAX_TROOP_SLOTS) return false
      this.troops[slotIndex] = null
      return true
    },

    equipGear(slot: GearSlot, item: GearItem): boolean {
      if (item.slot !== slot) return false
      this.gear[slot] = item
      return true
    },

    unequipGear(slot: GearSlot) {
      this.gear[slot] = null
    },
  },
})
