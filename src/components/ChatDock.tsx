import { useEffect, useRef, useState } from 'react'
import { Send, Sparkles, X } from 'lucide-react'
import {
  chatFallback,
  chatIntro,
  chatKnowledge,
  chatQuickPrompts,
  profile,
} from '@/data/content'

interface Message {
  id: number
  from: 'visitor' | 'assistant'
  text: string
}

/**
 * Demo answer engine: keyword scoring over the knowledge base in
 * src/data/content.ts. Replace this with a call to a real LLM/agent
 * endpoint when wiring up production.
 */
export function answerChat(question: string): string {
  const q = question.toLowerCase()
  let best: { score: number; answer: string } | null = null
  for (const entry of chatKnowledge) {
    const score = entry.keywords.reduce(
      (acc, kw) => acc + (q.includes(kw) ? kw.length : 0),
      0,
    )
    if (score > 0 && (!best || score > best.score)) {
      best = { score, answer: entry.answer }
    }
  }
  return best?.answer ?? chatFallback
}

interface ChatDockProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ChatDock({ open, onOpenChange }: ChatDockProps) {
  const [messages, setMessages] = useState<Message[]>([
    { id: 0, from: 'assistant', text: chatIntro },
  ])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const nextId = useRef(1)
  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const fabRef = useRef<HTMLButtonElement>(null)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const scrollToEnd = () => {
    requestAnimationFrame(() => {
      scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight })
    })
  }

  useEffect(() => {
    if (open) {
      inputRef.current?.focus()
      scrollToEnd()
    }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onOpenChange(false)
        fabRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onOpenChange])

  useEffect(
    () => () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    },
    [],
  )

  const send = (raw: string) => {
    const text = raw.trim()
    if (!text || typing) return
    setMessages((m) => [...m, { id: nextId.current++, from: 'visitor', text }])
    setInput('')
    setTyping(true)
    scrollToEnd()
    timerRef.current = setTimeout(() => {
      setMessages((m) => [
        ...m,
        { id: nextId.current++, from: 'assistant', text: answerChat(text) },
      ])
      setTyping(false)
      scrollToEnd()
    }, 550)
  }

  const hasVisitorMessage = messages.some((m) => m.from === 'visitor')

  return (
    <>
      {/* Chat panel */}
      <div
        role="dialog"
        aria-label={`Chat with ${profile.name}'s assistant`}
        aria-hidden={!open}
        className={`fixed bottom-24 right-4 z-50 flex w-[min(92vw,380px)] flex-col overflow-hidden rounded-xl border border-border bg-card shadow-xl transition-all duration-200 ease-out md:right-6 ${
          open
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-3 opacity-0'
        }`}
      >
        <div className="flex items-center gap-3 border-b border-border bg-background px-4 py-3">
          <span
            className="flex size-9 items-center justify-center rounded-full bg-accent font-display text-lg font-semibold text-accent-foreground"
            aria-hidden
          >
            Q
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">Ask about {profile.name}</p>
            <p className="text-xs text-muted-foreground">Demo assistant · answers instantly</p>
          </div>
          <button
            type="button"
            onClick={() => {
              onOpenChange(false)
              fabRef.current?.focus()
            }}
            aria-label="Close chat"
            className="flex size-9 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-muted"
          >
            <X className="size-4" aria-hidden />
          </button>
        </div>

        <div
          ref={scrollRef}
          className="flex h-[min(52vh,380px)] flex-col gap-3 overflow-y-auto px-4 py-4"
          aria-live="polite"
        >
          {messages.map((m) => (
            <div
              key={m.id}
              className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-sm leading-relaxed ${
                m.from === 'visitor'
                  ? 'self-end bg-primary text-primary-foreground'
                  : 'self-start bg-secondary text-secondary-foreground'
              }`}
            >
              {m.text}
            </div>
          ))}
          {typing && (
            <div className="flex items-center gap-1.5 self-start rounded-xl bg-secondary px-3.5 py-3" aria-label="Assistant is typing">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="size-1.5 animate-pulse rounded-full bg-muted-foreground"
                  style={{ animationDelay: `${i * 150}ms` }}
                />
              ))}
            </div>
          )}
          {!hasVisitorMessage && (
            <div className="mt-1 flex flex-wrap gap-2 self-start">
              {chatQuickPrompts.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => send(p)}
                  className="cursor-pointer rounded-full border border-border bg-background px-3 py-1.5 text-xs text-muted-foreground transition-colors duration-200 hover:border-accent hover:text-accent"
                >
                  {p}
                </button>
              ))}
            </div>
          )}
        </div>

        <form
          className="flex items-center gap-2 border-t border-border bg-background p-3"
          onSubmit={(e) => {
            e.preventDefault()
            send(input)
          }}
        >
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask me anything…"
            aria-label="Message"
            className="h-11 min-w-0 flex-1 rounded-lg border border-input bg-card px-3 text-sm outline-none placeholder:text-muted-foreground focus:border-accent"
          />
          <button
            type="submit"
            disabled={!input.trim() || typing}
            aria-label="Send message"
            className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-accent text-accent-foreground transition-opacity duration-200 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Send className="size-4" aria-hidden />
          </button>
        </form>
      </div>

      {/* Floating action button */}
      <button
        ref={fabRef}
        type="button"
        onClick={() => onOpenChange(!open)}
        aria-expanded={open}
        aria-label={open ? 'Close AI chat' : `Open AI chat — ask about ${profile.name}`}
        className="group fixed bottom-5 right-4 z-50 flex h-14 cursor-pointer items-center gap-0 overflow-hidden rounded-full bg-primary text-primary-foreground shadow-lg transition-all duration-200 ease-out hover:shadow-xl md:right-6"
      >
        <span className="flex size-14 shrink-0 items-center justify-center">
          {open ? (
            <X className="size-5" aria-hidden />
          ) : (
            <span className="relative">
              <Sparkles className="size-5" aria-hidden />
              <span className="absolute -right-0.5 -top-0.5 size-2 animate-pulse rounded-full bg-accent" aria-hidden />
            </span>
          )}
        </span>
        <span
          className={`whitespace-nowrap pr-0 text-sm transition-all duration-200 ${
            open ? 'w-0 opacity-0' : 'w-0 opacity-0 group-hover:w-[72px] group-hover:pr-4 group-hover:opacity-100'
          }`}
        >
          Ask AI
        </span>
      </button>
    </>
  )
}
