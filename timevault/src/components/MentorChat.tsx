import { useState, useRef, useEffect } from 'react'
import { askMentor } from '../services/gemini'
import type { Era } from '../types'

type Message = {
  role: 'mentor' | 'user'
  text: string
}

type Props = {
  era: Era
  taskTitle: string
}

export default function MentorChat({ era, taskTitle }: Props) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'mentor',
      text: "Ah, a traveler seeking wisdom! Ask me anything about your current challenge — I shall guide you through the ages. 🕰️",
    },
  ])
  const [input, setInput]     = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  const sendMessage = async () => {
    const text = input.trim()
    if (!text || isTyping) return

    // 1. Show user bubble immediately
    setMessages(prev => [...prev, { role: 'user', text }])
    setInput('')
    setIsTyping(true)

    // 2. Call Gemini
    const reply = await askMentor(text, era, taskTitle)

    // 3. Replace typing indicator with mentor bubble
    setIsTyping(false)
    setMessages(prev => [...prev, { role: 'mentor', text: reply }])
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  return (
    <div className="flex flex-col h-full bg-void-mid rounded-2xl overflow-hidden border border-white/10">

      {/* ── Header ── */}
      <div className="flex items-center gap-3 px-4 py-3 border-b border-white/10 bg-void">
        {/* Avatar */}
        <div className="w-9 h-9 rounded-full bg-gold flex items-center justify-center text-void font-bold text-sm flex-shrink-0">
          PC
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <p className="text-warm font-semibold text-sm">Professor Chronos</p>
            {/* Online dot */}
            <span className="w-2 h-2 rounded-full bg-green-400 flex-shrink-0" />
          </div>
          <p className="text-warm-muted text-xs">Powered by Gemini</p>
        </div>
      </div>

      {/* ── Messages ── */}
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3 min-h-0">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-2 text-sm leading-relaxed ${
                msg.role === 'user'
                  ? 'bg-gold text-void rounded-br-sm font-medium'
                  : 'bg-white/10 text-warm rounded-bl-sm'
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}

        {/* Typing indicator */}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white/10 rounded-2xl rounded-bl-sm px-4 py-3 flex gap-1 items-center">
              <span className="w-2 h-2 bg-warm-muted rounded-full animate-bounce [animation-delay:0ms]" />
              <span className="w-2 h-2 bg-warm-muted rounded-full animate-bounce [animation-delay:150ms]" />
              <span className="w-2 h-2 bg-warm-muted rounded-full animate-bounce [animation-delay:300ms]" />
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* ── Input ── */}
      <div className="flex items-center gap-2 px-4 py-3 border-t border-white/10 bg-void">
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask Professor Chronos..."
          disabled={isTyping}
          className="flex-1 bg-white/10 text-warm placeholder-warm-muted text-sm rounded-xl px-4 py-2 outline-none focus:ring-1 focus:ring-gold disabled:opacity-50"
        />
        <button
          onClick={sendMessage}
          disabled={!input.trim() || isTyping}
          className="w-9 h-9 rounded-xl bg-gold flex items-center justify-center flex-shrink-0 disabled:opacity-40 active:scale-95 transition-transform"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M2 8L14 2L8 14L7 9L2 8Z" fill="#05050f" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>

    </div>
  )
}