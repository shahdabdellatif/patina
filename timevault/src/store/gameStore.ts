import { create } from 'zustand'
import type { Era, Decision, GameState } from '../types'

const STARTING_LIVES = 3
const STARTING_MONEY = 50
const STARTING_ERA: Era = 'goldRush'

export const useGameStore = create<GameState>((set, get) => ({
  lives: STARTING_LIVES,
  money: STARTING_MONEY,
  currentEra: STARTING_ERA,
  currentTaskIndex: 0,
  decisions: [],
  gameOver: false,

  loseLife: () =>
    set(state => {
      const newLives = state.lives - 1
      return { lives: newLives, gameOver: newLives <= 0 }
    }),

  addMoney: (n: number) =>
    set(state => ({ money: state.money + n })),

  nextTask: () =>
    set(state => ({ currentTaskIndex: state.currentTaskIndex + 1 })),

  nextEra: () =>
    set(() => ({ currentEra: 'greatDepression', currentTaskIndex: 0 })),

  resetGame: () =>
    set(() => ({
      lives: STARTING_LIVES,
      money: STARTING_MONEY,
      currentEra: STARTING_ERA,
      currentTaskIndex: 0,
      decisions: [],
      gameOver: false,
    })),

  recordDecision: (taskId, taskTitle, correct, moneyDelta) =>
    set(state => ({
      decisions: [...state.decisions, { taskId, taskTitle, correct, moneyDelta }],
    })),
}))

export const selectScore = (state: GameState) => {
  if (state.decisions.length === 0) return 0
  const correct = state.decisions.filter(d => d.correct).length
  return Math.round((correct / state.decisions.length) * 100)
}

export const selectGrade = (state: GameState): string => {
  const score = selectScore(state)
  if (score >= 90) return 'A+'
  if (score >= 80) return 'A'
  if (score >= 70) return 'B'
  if (score >= 60) return 'C'
  return 'D'
}