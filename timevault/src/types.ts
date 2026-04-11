export type Era = 'goldRush' | 'greatDepression'

export type Choice = {
  label: string
  moneyDelta: number
  isCorrect: boolean
  consequence: string
}

export type Task = {
  id: string
  emoji: string
  title: string
  scenario: string
  choices: Choice[]
  lesson: string
  concept: string
}

export type Decision = {
  taskId: string
  taskTitle: string
  correct: boolean
  moneyDelta: number
}

export interface GameState {
  lives: number
  money: number
  currentEra: Era
  currentTaskIndex: number
  decisions: Decision[]
  gameOver: boolean
  loseLife: () => void
  addMoney: (n: number) => void
  nextTask: () => void
  nextEra: () => void
  resetGame: () => void
  recordDecision: (taskId: string, taskTitle: string, correct: boolean, moneyDelta: number) => void
}

export interface ResultRouterState {
  choice: Choice
  task: Task
}