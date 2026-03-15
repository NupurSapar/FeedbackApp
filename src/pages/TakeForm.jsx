
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Icon from "../components/Icon";
import css from "../styles/global";
const TakeForm = ({ onNavigate }) => {
  const navigate = useNavigate();
  const { formId } = useParams();
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [rating, setRating] = useState(0);
  const [enthusiasm, setEnthusiasm] = useState(65);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([{ from: "bot", text: "Hi! 👋 I'm your survey assistant. Need help with any question? Just ask!" }]);
  const [chatInput, setChatInput] = useState("");
  const [botTyping, setBotTyping] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [started, setStarted] = useState(false);
  const [formTitle, setFormTitle] = useState("");

useEffect(() => {
  if (!started) return;
  const timer = setInterval(() => setElapsed(e => e + 1), 1000);
  return () => clearInterval(timer);
}, [started]);

  useEffect(() => {
  const savedForms = JSON.parse(localStorage.getItem("forms") || "{}");

  if (savedForms[formId]) {
    setQuestions(savedForms[formId].questions);
    setFormTitle(savedForms[formId].title || "Survey");
  }
}, [formId]);
  useEffect(() => {
    setEnthusiasm(Math.max(20, Math.min(100, 65 + (answers[current] ? 20 : 0) + Math.random() * 10 - 5)));
  }, [current, answers]);
  const formatTime = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  const progress = ((current) / questions.length) * 100;
  const sendChat = () => {
    if (!chatInput.trim()) return;
    const msg = chatInput;
    setChatMessages(prev => [...prev, { from: "user", text: msg }]);
    setChatInput("");
    setBotTyping(true);
    setTimeout(() => {
      const responses = [
        "Great question! This helps us understand your experience better. Take your time. 😊",
        "No worries! There's no right or wrong answer here — just share what feels true to you.",
        "Thanks for asking! This question is about understanding your perspective on workplace wellbeing.",
        "You're doing great! Just a few more questions left. 🌟",
      ];
      setChatMessages(prev => [...prev, { from: "bot", text: responses[Math.floor(Math.random() * responses.length)] }]);
      setBotTyping(false);
    }, 1500);
  };
  if (completed) {
    return (
      <div style={{ minHeight: "100vh", background: "linear-gradient(135deg, #EEF2FF 0%, #F0FDFA 100%)", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <style>{css}</style>
        <div className="card fade-up" style={{ padding: 48, textAlign: "center", maxWidth: 440 }}>
          <div style={{ fontSize: 64, marginBottom: 16, animation: "float 2s ease-in-out infinite" }}>🎉</div>
          <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 28, color: "#0F172A", marginBottom: 8 }}>Thank you!</h2>
          <p style={{ color: "#64748B", marginBottom: 24, lineHeight: 1.6 }}>Your response has been recorded. It will help us improve and create better experiences.</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 24 }}>
            {[["⏱️", formatTime(elapsed), "Time taken"], ["📊", `${Math.round(enthusiasm)}%`, "Enthusiasm"], ["✅", `${Object.keys(answers).length}/${questions.length}`, "Completed"]].map(([icon, val, label]) => (
              <div key={label} style={{ background: "#F8FAFC", borderRadius: 10, padding: "12px 8px" }}>
                <div style={{ fontSize: 20, marginBottom: 2 }}>{icon}</div>
                <div style={{ fontWeight: 800, color: "#1E293B", fontSize: 15 }}>{val}</div>
                <div style={{ fontSize: 11, color: "#94A3B8" }}>{label}</div>
              </div>
            ))}
          </div>
          <button className="btn-primary" style={{ width: "100%" }} onClick={() => navigate("/dashboard")}>Back to Dashboard</button>
        </div>
      </div>
    );
  }
  if (!questions || questions.length === 0) {
  return (
    <div style={{ padding: 40 }}>
      <h2>Loading form...</h2>
    </div>
  );
}

if (!started) {
  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg,#EEF2FF 0%,#F0FDFA 100%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }}>
      <style>{css}</style>

      <div className="card fade-up" style={{ padding: 48, maxWidth: 500, width: "100%", textAlign: "center" }}>

        
        <div style={{ fontSize: 48, marginBottom: 12 }}>📝</div>

        <h1 style={{
  fontSize: 28,
  marginBottom: 8
}}>
  {formTitle}
</h1>
<p style={{ color: "#64748B", marginBottom: 20 }}>
  By Dr. Nupur Sapar
</p>
        <p style={{ color: "#64748B", marginBottom: 20 }}>
          Ready to begin the quiz?
        </p>

        <div style={{
          background: "#F8FAFC",
          borderRadius: 12,
          padding: 16,
          marginBottom: 24
        }}>
          <div>
    <div style={{ fontSize: 20 }}>📊</div>
    <div style={{ fontWeight: 700 }}>{questions.length}</div>
    <div style={{ fontSize: 12, color: "#94A3B8" }}>Questions</div>
  </div>

  <div>
    <div style={{ fontSize: 20 }}>⏱</div>
    <div style={{ fontWeight: 700 }}>{Math.ceil(questions.length * 0.5)} min</div>
    <div style={{ fontSize: 12, color: "#94A3B8" }}>Estimated Time</div>
  </div>
        </div>

        <button
          className="btn-primary"
          style={{ width: "100%", fontSize: 16 }}
          onClick={() => setStarted(true)}
        >
          Start Quiz →
        </button>

      </div>
    </div>
  );
}

const q = questions[current];
  return (
    <div style={{ minHeight: "100vh", background: "#F8FAFC", display: "flex", flexDirection: "column" }}>
      <style>{css}</style>
      {/* Header */}
      <div style={{ background: "white", borderBottom: "1px solid #F1F5F9", padding: "12px 32px", display: "flex", alignItems: "center", gap: 16 }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#94A3B8", marginBottom: 6 }}>
            <span>Question {current + 1} of {questions.length}</span>
            <span>⏱ {formatTime(elapsed)}</span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
          <span style={{ fontSize: 12, color: "#64748B", fontWeight: 600 }}>Enthusiasm</span>
          <div style={{ width: 80, height: 8, background: "#F1F5F9", borderRadius: 4, overflow: "hidden" }}>
            <div style={{ height: "100%", width: `${enthusiasm}%`, background: enthusiasm > 70 ? "#10B981" : enthusiasm > 40 ? "#F59E0B" : "#EF4444", borderRadius: 4, transition: "all 0.5s" }} />
          </div>
          <span style={{ fontSize: 12, fontWeight: 700, color: enthusiasm > 70 ? "#10B981" : "#F59E0B" }}>{Math.round(enthusiasm)}%</span>
        </div>
      </div>
      {/* Content */}
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: 32 }}>
        <div style={{ width: "100%", maxWidth: 600 }}>
          <div className="card fade-up" style={{ padding: 36, marginBottom: 16 }}>
            <span className="badge badge-indigo" style={{ marginBottom: 16, display: "inline-flex" }}>Q{current + 1} · {q.type}</span>
            <h2 style={{ fontSize: 20, fontWeight: 700, color: "#0F172A", lineHeight: 1.4, marginBottom: 28 }}>{q.text}</h2>
            {q.type === "rating" && (
              <div>
                <div className="star-rating" style={{ marginBottom: 16, display: "flex", gap: 8 }}>
                  {[1,2,3,4,5].map(n => (
                    <span key={n} onClick={() => { setRating(n); setAnswers({ ...answers, [current]: n }); }} style={{ fontSize: 36, cursor: "pointer", transition: "transform 0.1s", display: "inline-block" }}>
                      {n <= (answers[current] || 0) ? "⭐" : "☆"}
                    </span>
                  ))}
                </div>
                {answers[current] && <p style={{ fontSize: 13, color: "#64748B" }}>You selected: {answers[current]} star{answers[current] > 1 ? "s" : ""}</p>}
              </div>
            )}
            {q.type === "mcq" && (
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {q.options.map((opt, i) => (
                  <div key={i} onClick={() => setAnswers({ ...answers, [current]: opt })} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 16px", borderRadius: 12, border: `2px solid ${answers[current] === opt ? "#4F46E5" : "#E2E8F0"}`, background: answers[current] === opt ? "#EEF2FF" : "white", cursor: "pointer", transition: "all 0.2s" }}>
                    <div style={{ width: 20, height: 20, borderRadius: "50%", border: `2px solid ${answers[current] === opt ? "#4F46E5" : "#CBD5E1"}`, background: answers[current] === opt ? "#4F46E5" : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      {answers[current] === opt && <Icon name="check" size={11} color="white" />}
                    </div>
                    <span style={{ fontSize: 14, color: answers[current] === opt ? "#4F46E5" : "#374151", fontWeight: answers[current] === opt ? 600 : 400 }}>{opt}</span>
                  </div>
                ))}
              </div>
            )}
            {(q.type === "short") && (
              <input className="input-field" placeholder="Type your answer here..." value={answers[current] || ""} onChange={e => setAnswers({ ...answers, [current]: e.target.value })} style={{ fontSize: 15 }} />
            )}
            {q.type === "long" && (
              <textarea className="textarea-field" rows={5} placeholder="Share your thoughts in detail..." value={answers[current] || ""} onChange={e => setAnswers({ ...answers, [current]: e.target.value })} style={{ fontSize: 14 }} />
            )}
          </div>
          {/* Enthusiasm meter visual */}
          <div className="card" style={{ padding: 14, marginBottom: 16, display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ fontSize: 12, color: "#64748B", fontWeight: 600, whiteSpace: "nowrap" }}>Engagement Level</span>
            <div style={{ flex: 1, height: 12, background: "linear-gradient(90deg, #EF4444 0%, #F59E0B 40%, #10B981 80%)", borderRadius: 6, position: "relative" }}>
              <div style={{ position: "absolute", top: -4, left: `${enthusiasm}%`, transform: "translateX(-50%)", width: 20, height: 20, background: "white", borderRadius: "50%", border: "3px solid #4F46E5", boxShadow: "0 2px 8px rgba(0,0,0,0.15)", transition: "left 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)" }} />
            </div>
            <span style={{ fontSize: 13, fontWeight: 800, color: "#4F46E5", width: 40 }}>{Math.round(enthusiasm)}%</span>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            {current > 0 && <button className="btn-secondary" style={{ flex: 1 }} onClick={() => setCurrent(c => c - 1)}>← Back</button>}
            <button className="btn-primary" style={{ flex: 2 }} onClick={() => {
              if (current < questions.length - 1) setCurrent(c => c + 1);
              else setCompleted(true);
            }}>
              {current < questions.length - 1 ? "Next Question →" : "Submit Responses ✓"}
            </button>
          </div>
        </div>
      </div>
      {/* Mascot & Chatbot */}
      <div style={{ position: "fixed", bottom: 24, right: 24, zIndex: 200 }}>
        {chatOpen && (
          <div className="card slide-in" style={{ width: 320, marginBottom: 12, overflow: "hidden", boxShadow: "0 12px 40px rgba(0,0,0,0.15)" }}>
            <div style={{ background: "linear-gradient(135deg, #4F46E5, #0D9488)", padding: "12px 14px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <span style={{ fontSize: 20 }}>🤖</span>
                <div>
                  <div style={{ color: "white", fontWeight: 700, fontSize: 13 }}>Survey Assistant</div>
                  <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 11 }}>Here to help</div>
                </div>
              </div>
              <button style={{ background: "none", border: "none", color: "white", cursor: "pointer" }} onClick={() => setChatOpen(false)}><Icon name="x" size={16} color="white" /></button>
            </div>
            <div style={{ height: 200, overflow: "auto", padding: "12px 14px", display: "flex", flexDirection: "column", gap: 8, background: "#F8FAFC" }}>
              {chatMessages.map((msg, i) => (
                <div key={i} style={{ display: "flex", justifyContent: msg.from === "user" ? "flex-end" : "flex-start" }}>
                  <div className={`chat-bubble ${msg.from}`}>{msg.text}</div>
                </div>
              ))}
              {botTyping && (
                <div style={{ display: "flex" }}>
                  <div className="chat-bubble bot" style={{ padding: "10px 14px" }}>
                    <span className="loading-dots"><span/><span/><span/></span>
                  </div>
                </div>
              )}
            </div>
            <div style={{ padding: "10px 12px", borderTop: "1px solid #F1F5F9", display: "flex", gap: 8 }}>
              <input className="input-field" placeholder="Ask anything..." value={chatInput} onChange={e => setChatInput(e.target.value)} onKeyDown={e => e.key === "Enter" && sendChat()} style={{ fontSize: 13 }} />
              <button className="btn-primary" style={{ padding: "8px 12px" }} onClick={sendChat}><Icon name="send" size={14} color="white" /></button>
            </div>
          </div>
        )}
        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          <div className="mascot" onClick={() => setChatOpen(!chatOpen)} style={{ background: chatOpen ? "transparent" : "white", borderRadius: "50%", boxShadow: chatOpen ? "none" : "0 4px 20px rgba(79,70,229,0.3)", border: chatOpen ? "none" : "3px solid #EEF2FF" }}>
            🤖
          </div>
        </div>
      </div>
    </div>
  );
};
export default TakeForm;
