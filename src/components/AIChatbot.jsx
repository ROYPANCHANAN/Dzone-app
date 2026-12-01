import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FaRobot, FaTimes, FaMinus, FaPaperPlane, FaComments } from 'react-icons/fa'
import { askAI } from '../services/api.js'

const WELCOME =
  "Welcome to Glamour World! ✨ How can we help you look and feel your best today?"

const QUICK_REPLIES = [
  'Our services',
  'Prices',
  'Opening hours',
  'Thursday closed?',
  'Book appointment',
  'Contact details',
]

export default function AIChatbot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([{ from: 'bot', text: WELCOME }])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const scrollRef = useRef(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, typing, open])

  const send = async (text) => {
    const clean = text.trim()
    if (!clean || typing) return
    setMessages((m) => [...m, { from: 'user', text: clean }])
    setInput('')
    setTyping(true)
    try {
      const { reply } = await askAI(clean)
      setMessages((m) => [...m, { from: 'bot', text: reply }])
    } catch {
      setMessages((m) => [
        ...m,
        { from: 'bot', text: 'Sorry, I had a little trouble there. Please try again.' },
      ])
    } finally {
      setTyping(false)
    }
  }

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            className="chat-window"
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.96 }}
            transition={{ duration: 0.25 }}
          >
            <div className="chat-header">
              <span className="avatar">
                <FaRobot />
              </span>
              <span className="who">
                <span className="name d-block">Glamour World Assistant</span>
                <span className="status">● Online</span>
              </span>
              <button
                className="nav-icon-btn"
                onClick={() => setOpen(false)}
                aria-label="Minimize chat"
              >
                <FaMinus />
              </button>
              <button
                className="nav-icon-btn"
                onClick={() => {
                  setOpen(false)
                  setMessages([{ from: 'bot', text: WELCOME }])
                }}
                aria-label="Close chat"
              >
                <FaTimes />
              </button>
            </div>

            <div className="chat-messages" ref={scrollRef}>
              {messages.map((msg, i) => (
                <div key={i} className={`chat-bubble ${msg.from}`}>
                  {msg.text}
                </div>
              ))}
              {typing && (
                <div className="chat-bubble bot">
                  <span className="typing-dots">
                    <span />
                    <span />
                    <span />
                  </span>
                </div>
              )}
            </div>

            <div className="chat-quick">
              {QUICK_REPLIES.map((q) => (
                <button key={q} onClick={() => send(q)}>
                  {q}
                </button>
              ))}
            </div>

            <form
              className="chat-input"
              onSubmit={(e) => {
                e.preventDefault()
                send(input)
              }}
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your message…"
              />
              <button type="submit" aria-label="Send">
                <FaPaperPlane />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {!open && (
        <motion.button
          className="chatbot-fab"
          onClick={() => setOpen(true)}
          aria-label="Open chat"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 1.2, type: 'spring', stiffness: 260 }}
        >
          <FaComments />
        </motion.button>
      )}
    </>
  )
}
