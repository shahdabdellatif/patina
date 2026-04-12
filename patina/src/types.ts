export type Era = 'goldRush' | 'greatDepression'

export type Outcome = {
  probability: number      // 0.0 to 1.0 — must sum to 1.0 across all outcomes for a choice
  moneyDelta: number       // positive = gain, negative = loss
  consequence: string      // narrative text shown on ResultScreen
}

export type Choice = {
  label: string            // text shown on the ChoiceButton
  isCorrect: boolean       // determines if player loses a life
  outcomes: Outcome[]      // 2 possible outcomes, randomly selected by probability
}

export type Task = {
  id: string               // e.g. 'gr-1', 'gd-3'
  emoji: string            // displayed on TaskCard
  title: string            // episode title e.g. 'Episode 1 — "The Road Out"'
  scenario: string         // the Episode-style story text shown to player
  choices: Choice[]        // always 3 choices (A / B / C)
  lesson: string           // modern financial literacy lesson shown after result
  concept: string          // concept tag e.g. 'Opportunity Cost'
}

export type Decision = {
  taskId: string
  correct: boolean
  moneyDelta: number       // actual delta that was rolled (for report card)
  consequence: string      // actual consequence that fired (for report card timeline)
}

export interface GameState {
  lives: number
  money: number
  currentEra: Era
  currentTaskIndex: number
  decisions: Decision[]
  gameOver: boolean

  // Actions
  loseLife: () => void
  addMoney: (n: number) => void
  nextTask: () => void
  nextEra: () => void
  resetGame: () => void
  recordDecision: (
    taskId: string,
    correct: boolean,
    moneyDelta: number,
    consequence: string
  ) => void
}

// Helper — call this when player picks a Choice to randomly select an Outcome
export function rollOutcome(choice: Choice): Outcome {
  const roll = Math.random()
  let cumulative = 0
  for (const outcome of choice.outcomes) {
    cumulative += outcome.probability
    if (roll <= cumulative) return outcome
  }
  // Fallback to last outcome (handles floating point edge cases)
  return choice.outcomes[choice.outcomes.length - 1]
}
