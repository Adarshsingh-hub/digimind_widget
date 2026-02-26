import { useState, useRef, useEffect } from 'react'
export default function ChatWidget({ apiUrl, brandName, brandColor }) {
const [open, setOpen] = useState(false)
const [messages, setMessages] = useState([
{ role: 'bot', text: 'Hi! How can I help you today?' }
])
const [input, setInput] = useState('')
const [loading, setLoading] = useState(false)
const [sessionId, setSessionId] = useState(null)
const bottomRef = useRef(null)
// Auto-scroll on new message
useEffect(() => {
bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
}, [messages])
async function sendMessage() {
if (!input.trim() || loading) return
const userMsg = input.trim()
setInput('')
setMessages(prev => [...prev, { role:'user', text:userMsg }])
setLoading(true)
try {
const res = await fetch(apiUrl + '/chat', {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify({ message: userMsg, session_id: sessionId })
})
const data = await res.json()
setSessionId(data.session_id)
setMessages(prev => [...prev, { role:'bot', text:data.answer }])
} catch {
setMessages(prev => [...prev,
    { role:'bot', text:'Something went wrong. Please try again.' }])
    } finally { setLoading(false) }
    }
    const color = brandColor || '#4F46E5'
    return (
  <div style={{ position: "fixed", bottom: "20px", right: "20px", zIndex: 9999 }}>
    
    {/* Chat Window */}
    {open && (
      <div style={{
        width: "340px",
        height: "480px",
        background: "white",
        borderRadius: "12px",
        boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        marginBottom: "10px"
      }}>
        
        {/* Header */}
        <div style={{
          background: color,
          color: "white",
          padding: "12px",
          fontWeight: "bold"
        }}>
          {brandName || "Support"}
        </div>

        {/* Messages */}
        <div style={{
          flex: 1,
          padding: "10px",
          overflowY: "auto",
          fontSize: "14px"
        }}>
          {messages.map((msg, i) => (
            <div
              key={i}
              style={{
                marginBottom: "10px",
                textAlign: msg.role === "user" ? "right" : "left"
              }}
            >
              <span style={{
                display: "inline-block",
                padding: "8px 12px",
                borderRadius: "10px",
                background: msg.role === "user" ? color : "#eee",
                color: msg.role === "user" ? "white" : "#333"
              }}>
                {msg.text}
              </span>
            </div>
          ))}
          <div ref={bottomRef}></div>
        </div>

        {/* Input */}
        <div style={{
          display: "flex",
          padding: "10px",
          borderTop: "1px solid #eee"
        }}>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a message..."
            style={{
              flex: 1,
              padding: "8px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              outline: "none"
            }}
          />
          <button
            onClick={sendMessage}
            style={{
              marginLeft: "8px",
              background: color,
              color: "white",
              border: "none",
              borderRadius: "8px",
              padding: "8px 12px",
              cursor: "pointer"
            }}
          >
            Send
          </button>
        </div>

      </div>
    )}

    {/* Floating Button */}
    <button
      onClick={() => setOpen(!open)}
      style={{
        width: "56px",
        height: "56px",
        borderRadius: "50%",
        border: "none",
        background: color,
        color: "white",
        fontSize: "20px",
        cursor: "pointer",
        boxShadow: "0 4px 10px rgba(0,0,0,0.2)"
      }}
    >
      💬
    </button>

  </div>
)

}