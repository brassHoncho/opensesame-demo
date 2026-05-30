import { useEffect, useRef, useState } from 'react'
import type { TabId } from '../../App'
import ChatMessage from '../copilot/ChatMessage'
import ChatInput from '../copilot/ChatInput'

type Message = { role: 'user' | 'assistant'; content: string }

type Props = {
  activeTab: TabId
}

const CONVERSATION_STARTERS = [
  "Why should we be interested in Sterling specifically? Walk me through his fit for this role.",
  "Show me the Day 1 Backlog — what would he actually ship in week one and what's the evidence?",
  "Walk me through how a Sales AI Champion workflow should ground against the 60K Marketplace via RAG",
  "How does the AI Innovation Lab's 3-week concept-to-beta cadence change with eval framework added?",
  "Compare the Workforce Reinvention Engine motion to a traditional implementation services play",
  "How was this demo built? What's the stack and how much of it was AI-augmented?",
]

const STARTER_LABELS = [
  'About Sterling',
  'Day 1 Backlog',
  'Marketplace RAG',
  'Lab eval framework',
  'WR Engine motion',
  'How was this built',
]

export default function CopilotDock({ activeTab }: Props) {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const abortRef = useRef<AbortController | null>(null)

  useEffect(() => {
    const onOpen = (e: Event) => {
      setOpen(true)
      const detail = (e as CustomEvent<{ prompt?: string }>).detail
      if (detail?.prompt) {
        setInput(detail.prompt)
      }
    }
    window.addEventListener('open-copilot', onOpen)
    return () => window.removeEventListener('open-copilot', onOpen)
  }, [])

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    el.scrollTop = el.scrollHeight
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [messages.length])

  async function send(overrideText?: string) {
    const raw = (overrideText ?? input).trim()
    if (!raw || busy) return

    const userMsg: Message = { role: 'user', content: raw }
    const nextMessages = [...messages, userMsg]
    setMessages(nextMessages)
    setInput('')
    setBusy(true)
    setError(null)

    setMessages((m) => [...m, { role: 'assistant', content: '' }])

    const ctrl = new AbortController()
    abortRef.current = ctrl

    try {
      const res = await fetch('/api/copilot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: nextMessages, activeTab }),
        signal: ctrl.signal,
      })

      if (!res.ok) {
        const errBody = await res.text()
        throw new Error(errBody || `HTTP ${res.status}`)
      }
      if (!res.body) throw new Error('No response stream')

      const reader = res.body.getReader()
      const decoder = new TextDecoder()
      let acc = ''
      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        acc += decoder.decode(value, { stream: true })
        setMessages((m) => {
          const copy = [...m]
          copy[copy.length - 1] = { role: 'assistant', content: acc }
          return copy
        })
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'request failed'
      setError(msg)
      setMessages((m) => {
        const copy = [...m]
        copy[copy.length - 1] = { role: 'assistant', content: `[Couldn't reach the Co-Pilot. ${msg}]` }
        return copy
      })
    } finally {
      setBusy(false)
      abortRef.current = null
    }
  }

  function runStarter(text: string) {
    if (busy) return
    send(text)
  }

  function reset() {
    abortRef.current?.abort()
    setMessages([])
    setInput('')
    setError(null)
    setBusy(false)
  }

  return (
    <div className="fixed bottom-0 inset-x-0 z-40 pointer-events-none">
      <div className="max-w-7xl mx-auto px-6 pb-4 flex justify-end">
        {open ? (
          <div className="pointer-events-auto w-full md:w-[520px] max-h-[78vh] rounded-2xl border border-os-border bg-white shadow-2xl flex flex-col overflow-hidden">
            <div className="flex items-center justify-between border-b border-os-border px-4 py-3">
              <div className="flex items-center gap-2 min-w-0">
                <span className={`h-2 w-2 rounded-full ${error ? 'bg-red-500' : 'bg-green-500'}`} />
                <span className="font-semibold text-sm truncate">OpenSesame Workforce Reinvention Co-Pilot</span>
                <span className="text-xs text-os-text-muted">· {activeTab}</span>
              </div>
              <div className="flex items-center gap-2">
                {messages.length > 0 && (
                  <button
                    type="button"
                    onClick={reset}
                    className="text-xs text-os-text-muted hover:text-os-text"
                  >
                    Reset
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="text-os-text-muted hover:text-os-text text-sm"
                  aria-label="Close chat"
                >
                  ✕
                </button>
              </div>
            </div>

            <div className="border-b border-os-border bg-orange-50/40 px-3 py-2 overflow-x-auto shrink-0">
              <div className="flex items-center gap-1.5 whitespace-nowrap">
                <span className="text-xs font-medium text-os-primary px-1 shrink-0">Quick prompts:</span>
                {STARTER_LABELS.map((label, i) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => runStarter(CONVERSATION_STARTERS[i])}
                    disabled={busy}
                    className="text-xs rounded-full border border-os-primary/40 bg-white text-os-primary hover:bg-os-primary hover:text-white px-3 py-1 transition-colors disabled:opacity-40 shrink-0 font-medium"
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-3 flex flex-col gap-2 min-h-[260px]"
            >
              {messages.length === 0 ? (
                <div className="text-xs text-os-text-muted px-2 py-6 text-center leading-relaxed">
                  Pick a Quick Prompt above, type your own question below, or click any
                  <span className="text-os-primary font-medium"> Ask Co-Pilot →</span> link on the dashboard.
                </div>
              ) : (
                messages.map((m, i) => <ChatMessage key={i} role={m.role} content={m.content} />)
              )}
            </div>

            <ChatInput
              value={input}
              onChange={setInput}
              onSubmit={send}
              disabled={busy}
              placeholder={busy ? 'Streaming…' : `Ask about ${activeTab}…`}
            />
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-os-primary text-white px-5 py-3 shadow-lg hover:bg-os-primary-dark font-medium text-sm"
          >
            <span aria-hidden className="h-2 w-2 rounded-full bg-white" />
            Ask OpenSesame Co-Pilot →
          </button>
        )}
      </div>
    </div>
  )
}
