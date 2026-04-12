import { useMemo, useState } from "react"
import { cream, pink, pinkLight, yellow } from "./tokens"

import StorySelectScreen from "./screens/StorySelectScreen"
import LandingScreen from "./screens/LandingScreen"
import EraIntroScreen from "./screens/EraIntroScreen"
import TaskScreen from "./screens/TaskScreen"
import MentorScreen from "./screens/MentorScreen"
import ResultScreen from "./screens/ResultScreen"
import ReportCardScreen from "./screens/ReportCardScreen"
import PhoneFrame from "./components/PhoneFrame"

import { goldRushTasks } from "./data/goldRush"
import { greatDepressionTasks } from "./data/greatDepression"

type Screen =
  | "landing"
  | "storySelect"
  | "era"
  | "task"
  | "mentor"
  | "result"
  | "report"

type Era = "goldRush" | "greatDepression"

const SCREENS: Screen[] = [
  "landing",
  "storySelect",
  "era",
  "task",
  "mentor",
  "result",
  "report",
]

const LABELS = [
  "Start",
  "Story Select",
  "Era Intro",
  "Task",
  "Mentor",
  "Result",
  "Report",
]

function pickRandomOutcome(outcomes: any[]) {
  const total = outcomes.reduce((sum, outcome) => sum + outcome.probability, 0)
  let random = Math.random() * total

  for (const outcome of outcomes) {
    random -= outcome.probability
    if (random <= 0) return outcome
  }

  return outcomes[outcomes.length - 1]
}

export default function App() {
  const [screen, setScreen] = useState<Screen>("landing")

  const [era, setEra] = useState<Era>("goldRush")
  const [episodeIndex, setEpisodeIndex] = useState(0)
  const [totalMoney, setTotalMoney] = useState(50)
  const [livesLeft, setLivesLeft] = useState(3)

  const [currentTask, setCurrentTask] = useState<any>(null)
  const [selectedChoice, setSelectedChoice] = useState<any>(null)
  const [selectedOutcome, setSelectedOutcome] = useState<any>(null)

  const [decisionHistory, setDecisionHistory] = useState<any[]>([])

  const isLanding = screen === "landing"

  const tasks = useMemo(() => {
    return era === "goldRush" ? goldRushTasks : greatDepressionTasks
  }, [era])

  const startEra = (selectedEra: Era) => {
    const baseMoney = selectedEra === "goldRush" ? 50 : 30

    setEra(selectedEra)
    setEpisodeIndex(0)
    setTotalMoney(baseMoney)
    setLivesLeft(3)
    setCurrentTask(null)
    setSelectedChoice(null)
    setSelectedOutcome(null)
    setDecisionHistory([])
    setScreen("era")
  }

  const handleChoose = (task: any, choice: any) => {
    const outcome = pickRandomOutcome(choice.outcomes)
    const newTotalMoney = totalMoney + outcome.moneyDelta

    setCurrentTask(task)
    setSelectedChoice(choice)
    setSelectedOutcome(outcome)
    setTotalMoney(newTotalMoney)

    if (!choice.isCorrect) {
      setLivesLeft((prev) => Math.max(prev - 1, 0))
    }

    setDecisionHistory((prev) => [
      ...prev,
      {
        taskId: task.id,
        good: choice.isCorrect,
        outcomeText: outcome.consequence,
        moneyDelta: outcome.moneyDelta,
      },
    ])

    setScreen("result")
  }

  const handleNextFromResult = () => {
    const nextIndex = episodeIndex + 1

    if (nextIndex >= tasks.length) {
      setScreen("report")
      return
    }

    setEpisodeIndex(nextIndex)
    setScreen("task")
  }

  const handleReplay = () => {
    setScreen("landing")
    setEra("goldRush")
    setEpisodeIndex(0)
    setTotalMoney(50)
    setLivesLeft(3)
    setCurrentTask(null)
    setSelectedChoice(null)
    setSelectedOutcome(null)
    setDecisionHistory([])
  }

  const handleNextEra = () => {
    if (era === "goldRush") {
      startEra("greatDepression")
    } else {
      handleReplay()
    }
  }

  const mentorVerdict = useMemo(() => {
    const goodCount = decisionHistory.filter((d) => d.good).length
    const score = tasks.length ? Math.round((goodCount / tasks.length) * 100) : 0

    if (era === "goldRush") {
      if (score >= 80) {
        return "You took mostly smart risks, managed your money well, and avoided getting swept up by the crowd."
      }
      return "You chased risky opportunities and lost money when emotion got in the way."
    }

    if (score >= 80) {
      return "You stayed practical under pressure and made choices that favored stability over panic."
    }

    return "Some choices showed how expensive fear and short-term thinking can become."
  }, [decisionHistory, tasks, era])

  const renderScreen = () => {
    switch (screen) {
      case "landing":
        return <LandingScreen onStart={() => setScreen("storySelect")} />

      case "storySelect":
        return (
          <StorySelectScreen
            onBack={() => setScreen("landing")}
            onStartGoldRush={() => startEra("goldRush")}
            onStartDepression={() => startEra("greatDepression")}
          />
        )

      case "era":
        return (
          <EraIntroScreen
            onStart={() => setScreen("task")}
            era={era}
            onBack={() => setScreen("storySelect")}
          />
        )

      case "task":
        return (
          <TaskScreen
            era={era}
            episodeIndex={episodeIndex}
            totalMoney={totalMoney}
            onMentor={() => setScreen("mentor")}
            onChoose={handleChoose}
          />
        )

      case "mentor":
        return <MentorScreen onBack={() => setScreen("task")} />

      case "result":
        return (
          <ResultScreen
            onNext={handleNextFromResult}
            task={currentTask}
            selectedChoice={selectedChoice}
            selectedOutcome={selectedOutcome}
            totalMoney={totalMoney}
          />
        )

      case "report":
        return (
          <ReportCardScreen
            onNext={handleNextEra}
            onReplay={handleReplay}
            era={era}
            decisions={decisionHistory}
            finalMoney={totalMoney}
            livesLeft={livesLeft}
            mentorVerdict={mentorVerdict}
          />
        )

      default:
        return null
    }
  }

  return (
    <div
      style={{
        background: isLanding
          ? cream
          : `linear-gradient(140deg, ${cream} 0%, ${pinkLight} 60%, ${yellow}60 100%)`,
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: isLanding ? "stretch" : "center",
        justifyContent: isLanding ? "flex-start" : "center",
        padding: isLanding ? 0 : "40px 20px 60px",
        gap: isLanding ? 0 : 24,
      }}
    >
      {!isLanding && (
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", justifyContent: "center" }}>
          {SCREENS.map((id, i) => (
            <button
              key={id}
              onClick={() => setScreen(id)}
              style={{
                background: screen === id ? `${pink}18` : "transparent",
                border: `1px solid ${screen === id ? pink : `${pink}30`}`,
                color: screen === id ? pink : "#7a5c8a",
                padding: "6px 14px",
                borderRadius: 20,
                fontSize: 11,
                cursor: "pointer",
                letterSpacing: 1,
                fontWeight: screen === id ? 700 : 400,
                transition: "all 0.2s",
              }}
            >
              {LABELS[i]}
            </button>
          ))}
        </div>
      )}

      {isLanding ? renderScreen() : <PhoneFrame>{renderScreen()}</PhoneFrame>}
    </div>
  )
}