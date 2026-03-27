import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Icon from "../components/Icon";
import css from "../styles/global";

const Analytics = () => {
  const [tab, setTab] = useState("sentiment");
  const [animate, setAnimate] = useState(false);
  const [mlData, setMlData] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => { setTimeout(() => setAnimate(true), 100); }, []);

  const runMLPipeline = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://127.0.0.1:5000/api/mock-analyze");
      const data = await res.json();
      setMlData(data);
    } catch(err) {
      console.error(err);
      alert("Failed to connect to ML backend. Please ensure the Python server is running.");
    }
    setLoading(false);
  };

  const wordCloudData = [
    { word: "Excellent", size: 28, color: "#4F46E5" }, { word: "Helpful", size: 22, color: "#0D9488" },
    { word: "Improvement", size: 19, color: "#D97706" }, { word: "Communication", size: 25, color: "#7C3AED" },
    { word: "Support", size: 21, color: "#0369A1" }, { word: "Training", size: 16, color: "#DC2626" },
    { word: "Team", size: 24, color: "#16A34A" }, { word: "Process", size: 18, color: "#D97706" },
    { word: "Leadership", size: 20, color: "#4F46E5" }, { word: "Culture", size: 23, color: "#0D9488" },
    { word: "Balance", size: 17, color: "#7C3AED" }, { word: "Growth", size: 26, color: "#16A34A" },
  ];

  const contradictionData = [
    { q1: "I am satisfied with my work", q2: "I often feel stressed", score: 0.74, severity: "high" },
    { q1: "Management is transparent", q2: "I lack clear direction", score: 0.58, severity: "medium" },
    { q1: "Team collaboration is good", q2: "I work mostly alone", score: 0.42, severity: "low" },
  ];

  const sentimentData = [62, 58, 71, 68, 74, 79, 77, 82, 85, 88, 84, 90];

  return (
    <div className="fade-in">
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 24, fontWeight: 800, color: "#0F172A", marginBottom: 4 }}>Advanced Analytics</h1>
        <p style={{ color: "#64748B", fontSize: 14 }}>AI-powered insights from your feedback data</p>
      </div>

      {/* Tabs */}
      <div style={{ background: "#F1F5F9", borderRadius: 12, padding: 4, display: "inline-flex", gap: 2, marginBottom: 24 }}>
        {[["sentiment", "Sentiment"], ["wordcloud", "Word Cloud"], ["contradiction", "Contradictions"], ["reliability", "Reliability"]].map(([key, label]) => (
          <button key={key} className={`tab-btn ${tab === key ? "active" : ""}`} onClick={() => setTab(key)}>{label}</button>
        ))}
      </div>

      {tab === "sentiment" && (
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 20 }}>
          <div className="card" style={{ padding: 24 }}>
            <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 4, color: "#1E293B" }}>Sentiment Trend Analysis</h3>
            <p style={{ fontSize: 12.5, color: "#94A3B8", marginBottom: 20 }}>Monthly average sentiment scores across all forms</p>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 160, paddingBottom: 20, position: "relative" }}>
              {[0, 25, 50, 75, 100].map(v => (
                <div key={v} style={{ position: "absolute", left: 0, bottom: `${v * 1.4}px`, width: "100%", borderTop: "1px dashed #F1F5F9", fontSize: 10, color: "#CBD5E1" }}>{v}%</div>
              ))}
              {sentimentData.map((h, i) => (
                <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4, height: "100%", position: "relative", zIndex: 1 }}>
                  <div style={{ flex: 1, width: "100%", display: "flex", alignItems: "flex-end" }}>
                    <div style={{ width: "100%", height: animate ? `${h}%` : "0%", background: h > 80 ? "linear-gradient(180deg, #10B981, #059669)" : "linear-gradient(180deg, #6366F1, #4F46E5)", borderRadius: "5px 5px 0 0", transition: `height 0.9s cubic-bezier(0.34,1.56,0.64,1) ${i * 0.06}s`, position: "relative" }}>
                      <div style={{ position: "absolute", top: -20, left: "50%", transform: "translateX(-50%)", fontSize: 10, fontWeight: 700, color: "#475569" }}>{h}%</div>
                    </div>
                  </div>
                  <span style={{ fontSize: 9.5, color: "#94A3B8" }}>M{i + 1}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div className="card" style={{ padding: 20 }}>
              <h3 style={{ fontSize: 13.5, fontWeight: 700, marginBottom: 14, color: "#1E293B" }}>Emotion Breakdown</h3>
              {[["😊 Joy", 42, "#10B981"], ["😌 Satisfaction", 32, "#4F46E5"], ["😐 Neutral", 14, "#94A3B8"], ["😟 Frustration", 8, "#F59E0B"], ["😡 Anger", 4, "#EF4444"]].map(([label, pct, color]) => (
                <div key={label} style={{ marginBottom: 8 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 3 }}>
                    <span style={{ color: "#475569" }}>{label}</span>
                    <span style={{ fontWeight: 700, color }}>{pct}%</span>
                  </div>
                  <div className="progress-bar">
                    <div style={{ height: "100%", width: animate ? `${pct}%` : "0%", background: color, borderRadius: 3, transition: "width 1s ease" }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="card" style={{ padding: 20, background: "linear-gradient(135deg, #EEF2FF, #F0FDFA)" }}>
              <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 8 }}>
                <Icon name="brain" size={16} color="#4F46E5" />
                <span style={{ fontSize: 13, fontWeight: 700, color: "#1E293B" }}>AI Suggestion</span>
              </div>
              <p style={{ fontSize: 12.5, color: "#475569", lineHeight: 1.6 }}>
                Response quality improved 18% when forms were shortened to under 8 questions. Consider splitting your 12-question survey into focused micro-surveys.
              </p>
            </div>
          </div>
        </div>
      )}

      {tab === "wordcloud" && (
        <div className="card" style={{ padding: 28 }}>
          <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 4, color: "#1E293B" }}>Response Word Cloud</h3>
          <p style={{ fontSize: 12.5, color: "#94A3B8", marginBottom: 24 }}>Most frequent themes in open-ended responses. Size indicates frequency.</p>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: 6, padding: "20px 0", minHeight: 200 }}>
            {wordCloudData.map((w, i) => (
              <div key={i} className="word-cloud-word fade-up" style={{ fontSize: w.size, color: w.color, background: w.color + "15", fontWeight: 700, padding: `${4 + w.size / 10}px ${8 + w.size / 8}px`, animationDelay: `${i * 0.05}s`, borderRadius: 8 }}>
                {w.word}
              </div>
            ))}
          </div>
          <div style={{ marginTop: 20, display: "flex", gap: 12, flexWrap: "wrap" }}>
            {[["Positive themes", "#10B981", "Excellent, Helpful, Growth, Team, Culture"], ["Neutral themes", "#94A3B8", "Process, Communication, Training"], ["Improvement areas", "#F59E0B", "Balance, Support, Leadership"]].map(([label, color, words]) => (
              <div key={label} style={{ flex: 1, background: "#F8FAFC", borderRadius: 10, padding: "10px 14px", minWidth: 180 }}>
                <div style={{ display: "flex", gap: 6, alignItems: "center", marginBottom: 4 }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: color }} />
                  <span style={{ fontSize: 12, fontWeight: 700, color: "#374151" }}>{label}</span>
                </div>
                <span style={{ fontSize: 11.5, color: "#64748B" }}>{words}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "contradiction" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          <div className="card" style={{ padding: 24 }}>
            <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 4, color: "#1E293B" }}>Contradiction Detection</h3>
            <p style={{ fontSize: 12.5, color: "#94A3B8", marginBottom: 20 }}>Pairs of questions with contradictory answer patterns</p>
            {contradictionData.map((c, i) => (
              <div key={i} style={{ background: "#FFF9F0", border: "1px solid #FED7AA", borderRadius: 12, padding: 16, marginBottom: 12 }}>
                <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
                  <span className={`badge ${c.severity === "high" ? "badge-red" : c.severity === "medium" ? "badge-amber" : "badge-teal"}`}>
                    {c.severity} contradiction
                  </span>
                  <span style={{ fontSize: 12, color: "#78350F", fontWeight: 600, marginLeft: "auto" }}>{Math.round(c.score * 100)}% score</span>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", gap: 8, alignItems: "center" }}>
                  <div style={{ background: "#EEF2FF", borderRadius: 8, padding: "8px 10px", fontSize: 12, color: "#3730A3", fontStyle: "italic" }}>"{c.q1}"</div>
                  <div style={{ color: "#EF4444", fontSize: 18 }}>↔</div>
                  <div style={{ background: "#FEF2F2", borderRadius: 8, padding: "8px 10px", fontSize: 12, color: "#991B1B", fontStyle: "italic" }}>"{c.q2}"</div>
                </div>
                <div style={{ marginTop: 10 }}>
                  <div className="progress-bar">
                    <div style={{ height: "100%", width: animate ? `${c.score * 100}%` : "0%", background: c.severity === "high" ? "#EF4444" : c.severity === "medium" ? "#F59E0B" : "#0D9488", borderRadius: 3, transition: "width 1.2s ease" }} />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div className="card" style={{ padding: 24 }}>
              <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 16, color: "#1E293B" }}>Reliability Distribution</h3>
              <div style={{ display: "flex", justifyContent: "center" }}>
                <svg width="180" height="180" viewBox="0 0 180 180">
                  <defs>
                    <linearGradient id="arc1" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#4F46E5" />
                      <stop offset="100%" stopColor="#0D9488" />
                    </linearGradient>
                  </defs>
                  <circle cx="90" cy="90" r="70" fill="none" stroke="#F1F5F9" strokeWidth="20" />
                  <circle cx="90" cy="90" r="70" fill="none" stroke="url(#arc1)" strokeWidth="20" strokeDasharray="308 440" strokeDashoffset="110" strokeLinecap="round" />
                  <text x="90" y="82" textAnchor="middle" fontSize="24" fontWeight="800" fill="#1E293B">70%</text>
                  <text x="90" y="102" textAnchor="middle" fontSize="11" fill="#94A3B8">Reliability</text>
                </svg>
              </div>
              {[["High reliability (>80%)", "34%", "#10B981"], ["Medium reliability (50-80%)", "48%", "#F59E0B"], ["Low reliability (<50%)", "18%", "#EF4444"]].map(([label, pct, color]) => (
                <div key={label} style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 8 }}>
                  <div style={{ width: 10, height: 10, borderRadius: "50%", background: color, flexShrink: 0 }} />
                  <span style={{ fontSize: 12, color: "#475569", flex: 1 }}>{label}</span>
                  <span style={{ fontSize: 13, fontWeight: 700, color }}>{pct}</span>
                </div>
              ))}
            </div>

            <div className="card" style={{ padding: 20, background: "linear-gradient(135deg, #FFF1F2, #FFF9F0)" }}>
              <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 10 }}>
                <Icon name="alert" size={16} color="#DC2626" />
                <span style={{ fontSize: 13, fontWeight: 700, color: "#991B1B" }}>Action Required</span>
              </div>
              <p style={{ fontSize: 12.5, color: "#7F1D1D", lineHeight: 1.6, marginBottom: 10 }}>
                18% of respondents show low reliability scores. Their contradictory answers suggest disengagement or misunderstanding of questions.
              </p>
              <button className="btn-secondary" style={{ fontSize: 12, padding: "7px 14px", borderColor: "#FCA5A5", color: "#DC2626" }}>
                Review flagged responses →
              </button>
            </div>
          </div>
        </div>
      )}

      {tab === "reliability" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20 }}>
          {!mlData ? (
            <div className="card fade-in" style={{ padding: 48, gridColumn: "span 3", textAlign: "center", background: "#F8FAFC" }}>
              <div style={{ width: 64, height: 64, background: "white", borderRadius: 16, display: "inline-flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 12px rgba(0,0,0,0.05)", marginBottom: 20 }}>
                <Icon name="brain" size={32} color="#4F46E5" />
              </div>
              <h3 style={{ fontSize: 20, fontWeight: 800, color: "#1E293B", marginBottom: 8 }}>Intelligent Response Analysis</h3>
              <p style={{ color: "#64748B", fontSize: 14, maxWidth: 500, margin: "0 auto 32px", lineHeight: 1.6 }}>
                Run our trained Logistic Regression pipeline to extract behavioral features, evaluate consistency, and generate a reliability-weighted satisfaction score.
              </p>
              <button 
                className="btn-primary" 
                style={{ padding: "14px 32px", fontSize: 15 }}
                onClick={runMLPipeline} 
                disabled={loading}
              >
                {loading ? "Processing via Model..." : "Evaluate 100 Responses with ML"}
              </button>
            </div>
          ) : (
            <>
              {[
                ["Normal Satisfaction Score", mlData.normal_score + "%", "#94A3B8", "Unweighted average"], 
                ["Reliability Weighted Score", mlData.weighted_score + "%", "#4F46E5", `Diff: ${mlData.percent_difference > 0 ? '+' : ''}${mlData.percent_difference}%`], 
                ["Overall Reliability", mlData.overall_reliability + "%", "#0D9488", "Average classification prob"]
              ].map(([label, val, color, sub]) => (
                <div key={label} className="card fade-in" style={{ padding: 24, textAlign: "center" }}>
                  <div style={{ position: "relative", display: "inline-block", marginBottom: 16 }}>
                    <svg width="100" height="100" viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="40" fill="none" stroke="#F1F5F9" strokeWidth="10"/>
                      <circle cx="50" cy="50" r="40" fill="none" stroke={color} strokeWidth="10" strokeDasharray={`${parseFloat(val) * 2.51} 251`} strokeDashoffset="63" strokeLinecap="round" style={{ transition: "stroke-dasharray 1.5s ease" }}/>
                      <text x="50" y="55" textAnchor="middle" fontSize="18" fontWeight="800" fill="#1E293B">{val}</text>
                    </svg>
                  </div>
                  <h3 style={{ fontSize: 14, fontWeight: 700, color: "#1E293B", marginBottom: 4 }}>{label}</h3>
                  <p style={{ fontSize: 12, color: "#64748B" }}>{sub}</p>
                </div>
              ))}
              
              <div className="card fade-in" style={{ padding: 24, gridColumn: "span 3", animationDelay: "0.1s" }}>
                <h3 style={{ fontSize: 14, fontWeight: 700, color: "#1E293B", marginBottom: 16 }}>Model Predictions (Class 1 Reliability Probability)</h3>
                <div style={{ display: "flex", gap: "20px" }}>
                  <div style={{ flex: 1, background: "#F0FDF4", padding: 20, borderRadius: 12, border: "1px solid #BBF7D0" }}>
                    <div style={{ color: "#16A34A", fontWeight: "900", fontSize: 24, marginBottom: 4 }}>{mlData.reliability_distribution.high}%</div>
                    <div style={{ fontSize: 13, color: "#14532D", fontWeight: 600 }}>High Reliability</div>
                    <div style={{ fontSize: 11, color: "#16A34A", marginTop: 4 }}>P(Serious) &gt; 80%</div>
                  </div>
                  <div style={{ flex: 1, background: "#FFFBEB", padding: 20, borderRadius: 12, border: "1px solid #FDE68A" }}>
                    <div style={{ color: "#D97706", fontWeight: "900", fontSize: 24, marginBottom: 4 }}>{mlData.reliability_distribution.medium}%</div>
                    <div style={{ fontSize: 13, color: "#92400E", fontWeight: 600 }}>Medium Reliability</div>
                    <div style={{ fontSize: 11, color: "#D97706", marginTop: 4 }}>P(Serious) 50% - 80%</div>
                  </div>
                  <div style={{ flex: 1, background: "#FEF2F2", padding: 20, borderRadius: 12, border: "1px solid #FECACA" }}>
                    <div style={{ color: "#DC2626", fontWeight: "900", fontSize: 24, marginBottom: 4 }}>{mlData.reliability_distribution.low}%</div>
                    <div style={{ fontSize: 13, color: "#7F1D1D", fontWeight: 600 }}>Low Reliability</div>
                    <div style={{ fontSize: 11, color: "#DC2626", marginTop: 4 }}>P(Cas/Bot) &gt; 50%</div>
                  </div>
                </div>
              </div>
            </>
          )}

          <div className="card" style={{ padding: 24, gridColumn: "span 3" }}>
            <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 16 }}>
              <div style={{ width: 28, height: 28, background: "linear-gradient(135deg, #4F46E5, #0D9488)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon name="brain" size={14} color="white" />
              </div>
              <h3 style={{ fontSize: 14, fontWeight: 700, color: "#1E293B" }}>AI-Generated Improvement Suggestions</h3>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
              {[
                { icon: "📝", title: "Simplify Question 7", desc: "The phrasing is ambiguous and causing contradictory responses. Rephrase to be more direct." },
                { icon: "✂️", title: "Reduce Form Length", desc: "Engagement drops 40% after question 8. Split into 2 focused surveys of ≤8 questions." },
                { icon: "🎯", title: "Add Validation Logic", desc: "Use conditional logic to skip irrelevant questions and improve completion rates by ~25%." },
              ].map((s, i) => (
                <div key={i} style={{ background: "#F8FAFC", borderRadius: 12, padding: 16 }}>
                  <div style={{ fontSize: 24, marginBottom: 8 }}>{s.icon}</div>
                  <h4 style={{ fontSize: 13, fontWeight: 700, color: "#1E293B", marginBottom: 4 }}>{s.title}</h4>
                  <p style={{ fontSize: 12, color: "#64748B", lineHeight: 1.5 }}>{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Analytics;