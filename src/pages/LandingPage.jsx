import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

// ── tiny hook: returns true once element enters viewport ──────────────────────
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

// ── tiny icon set (SVG paths) ─────────────────────────────────────────────────
const ICONS = {
  brain: <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 0 1-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 0 1 4.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15M14.25 3.104c.251.023.501.05.75.082M19.8 15a2.25 2.25 0 0 1-2.025 2.245L12 18M19.8 15h-1.05M5 14.5a2.25 2.25 0 0 0 2.025 2.245L12 18M5 14.5H3.95m8.05 3.5v1.5" />,
  analytics: <><path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75Z" /><path strokeLinecap="round" strokeLinejoin="round" d="M9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" /></>,
  alert: <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />,
  zap: <path strokeLinecap="round" strokeLinejoin="round" d="m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z" />,
  users: <><path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" /></>,
  sparkles: <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z" />,
};

function Icon({ name, size = 20, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={1.8}>
      {ICONS[name]}
    </svg>
  );
}

// ── Hero illustration: mini dashboard mockup ──────────────────────────────────
function HeroDashboard() {
  const bars = [62, 84, 47, 91, 73, 55, 88, 66];
  const sentiments = [
    { label: "Positive", pct: 68, color: "#0D9488" },
    { label: "Neutral",  pct: 21, color: "#6366F1" },
    { label: "Negative", pct: 11, color: "#F43F5E" },
  ];
  return (
    <div style={{
      position: "relative",
      width: "100%",
      maxWidth: 560,
      margin: "0 auto",
      perspective: 1000,
    }}>
      {/* glow */}
      <div style={{
        position: "absolute", inset: -40,
        background: "radial-gradient(ellipse at 60% 50%, rgba(79,70,229,0.18) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      {/* main card */}
      <div style={{
        background: "white",
        borderRadius: 20,
        boxShadow: "0 32px 80px rgba(15,23,42,0.14), 0 8px 24px rgba(79,70,229,0.08)",
        overflow: "hidden",
        transform: "rotateY(-4deg) rotateX(2deg)",
        transformStyle: "preserve-3d",
        border: "1px solid #E8ECF4",
      }}>
        {/* top bar */}
        <div style={{
          background: "linear-gradient(135deg,#4F46E5,#0D9488)",
          padding: "14px 20px",
          display: "flex", alignItems: "center", gap: 8,
        }}>
          {["#FF5F57","#FFBD2E","#28CA41"].map(c => (
            <div key={c} style={{ width:10,height:10,borderRadius:"50%",background:c,opacity:.85 }} />
          ))}
          <span style={{ color:"rgba(255,255,255,0.8)", fontSize:12, marginLeft:8, fontFamily:"monospace" }}>
            InsightForm AI · Live Dashboard
          </span>
        </div>

        <div style={{ padding: "20px 22px", display:"flex", gap:16 }}>
          {/* left: bar chart */}
          <div style={{ flex:1 }}>
            <p style={{ fontSize:10, fontWeight:700, color:"#94A3B8", letterSpacing:1, marginBottom:12, textTransform:"uppercase" }}>
              Response Volume
            </p>
            <div style={{ display:"flex", alignItems:"flex-end", gap:5, height:72 }}>
              {bars.map((h,i) => (
                <div key={i} style={{
                  flex:1, background: i === 7
                    ? "linear-gradient(180deg,#4F46E5,#0D9488)"
                    : "#EEF2FF",
                  borderRadius:4, height:`${h}%`,
                  transition:"height .6s ease",
                }} />
              ))}
            </div>
            <div style={{ display:"flex", justifyContent:"space-between", marginTop:6 }}>
              {["M","T","W","T","F","S","S","T"].map((d,i) => (
                <span key={i} style={{ fontSize:9, color:"#CBD5E1", flex:1, textAlign:"center" }}>{d}</span>
              ))}
            </div>
          </div>

          {/* right: sentiment */}
          <div style={{ width:130 }}>
            <p style={{ fontSize:10, fontWeight:700, color:"#94A3B8", letterSpacing:1, marginBottom:12, textTransform:"uppercase" }}>
              Sentiment
            </p>
            {sentiments.map(s => (
              <div key={s.label} style={{ marginBottom:9 }}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:3 }}>
                  <span style={{ fontSize:10, color:"#64748B", fontWeight:600 }}>{s.label}</span>
                  <span style={{ fontSize:10, color:s.color, fontWeight:700 }}>{s.pct}%</span>
                </div>
                <div style={{ height:5, background:"#F1F5F9", borderRadius:99 }}>
                  <div style={{ width:`${s.pct}%`, height:"100%", background:s.color, borderRadius:99 }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI insight strip */}
        <div style={{
          margin:"0 22px 20px",
          background:"#F8FAFF",
          border:"1px solid #E0E7FF",
          borderRadius:12,
          padding:"10px 14px",
          display:"flex", alignItems:"flex-start", gap:10,
        }}>
          <div style={{ width:28,height:28,borderRadius:8,background:"linear-gradient(135deg,#4F46E5,#0D9488)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0 }}>
            <Icon name="sparkles" size={14} color="white" />
          </div>
          <div>
            <p style={{ fontSize:11, fontWeight:700, color:"#4F46E5", marginBottom:2 }}>AI Insight</p>
            <p style={{ fontSize:11, color:"#64748B", lineHeight:1.5 }}>
              68% of respondents feel <strong style={{color:"#0D9488"}}>positively</strong> about onboarding speed. Consider highlighting this in marketing.
            </p>
          </div>
        </div>

        {/* bottom row: stats */}
        {[
          { label:"Responses", val:"1,284" },
          { label:"Avg Score", val:"4.7 / 5" },
          { label:"Reliability", val:"94%" },
        ].reduce((rows, item, i) => {
          if (i === 0) rows.push([]);
          rows[rows.length-1].push(item);
          return rows;
        }, []).map((row, ri) => (
          <div key={ri} style={{ display:"flex", borderTop:"1px solid #F1F5F9" }}>
            {row.map((item, ii) => (
              <div key={ii} style={{
                flex:1, padding:"12px 0", textAlign:"center",
                borderRight: ii < row.length-1 ? "1px solid #F1F5F9" : "none",
              }}>
                <p style={{ fontSize:15, fontWeight:800, color:"#1E293B" }}>{item.val}</p>
                <p style={{ fontSize:10, color:"#94A3B8", marginTop:2 }}>{item.label}</p>
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* floating badge */}
      <div style={{
        position:"absolute", top:-16, right:-12,
        background:"white", border:"1px solid #E0E7FF",
        borderRadius:12, padding:"8px 14px",
        boxShadow:"0 8px 24px rgba(79,70,229,0.15)",
        display:"flex", alignItems:"center", gap:8,
        fontSize:12, fontWeight:700, color:"#4F46E5",
      }}>
        <div style={{ width:8,height:8,borderRadius:"50%",background:"#22C55E",boxShadow:"0 0 0 3px rgba(34,197,94,0.2)" }} />
        Live Analysis
      </div>
    </div>
  );
}

// ── main component ─────────────────────────────────────────────────────────────
const LandingPage = () => {
  const navigate = useNavigate();
  const [heroVisible, setHeroVisible] = useState(false);
  const [featRef, featInView] = useInView(0.1);
  const [ctaRef, ctaInView] = useInView(0.2);
  const [statsRef, statsInView] = useInView(0.2);

  useEffect(() => { setTimeout(() => setHeroVisible(true), 120); }, []);

  const features = [
    { icon:"brain",     title:"AI Question Generation",  desc:"Generate smart, contextual questions from a simple prompt using advanced LLMs.",       color:"#4F46E5", bg:"#EEF2FF" },
    { icon:"analytics", title:"Sentiment Analysis",       desc:"Deep sentiment scoring across all text responses with emotional tone mapping.",         color:"#0D9488", bg:"#F0FDFA" },
    { icon:"alert",     title:"Contradiction Detection",  desc:"ML-powered reliability scoring that identifies inconsistent answer patterns.",          color:"#D97706", bg:"#FFFBEB" },
    { icon:"zap",       title:"Real-time Insights",       desc:"Live analytics dashboard with AI-generated improvement suggestions.",                   color:"#7C3AED", bg:"#F5F3FF" },
    { icon:"users",     title:"Engagement Tracking",      desc:"Monitor enthusiasm levels and time-on-page for each respondent.",                       color:"#DC2626", bg:"#FFF1F2" },
    { icon:"sparkles",  title:"Word Cloud Analysis",      desc:"Visual representation of key themes emerging from open-ended responses.",               color:"#0369A1", bg:"#EFF6FF" },
  ];

  const stats = [
    { val:"50K+", label:"Surveys created" },
    { val:"2.4M", label:"Responses analyzed" },
    { val:"98%",  label:"Accuracy rate" },
    { val:"4.9★", label:"User rating" },
  ];

  return (
    <div style={{ minHeight:"100vh", background:"#F8FAFC", fontFamily:"'Plus Jakarta Sans', sans-serif", overflowX:"hidden" }}>

      {/* ── global styles ── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=DM+Serif+Display:ital@0;1&display=swap');
        *, *::before, *::after { margin:0; padding:0; box-sizing:border-box; }
        .btn-primary {
          background: linear-gradient(135deg,#4F46E5,#0D9488);
          color: white; border:none; cursor:pointer;
          padding: 10px 20px; border-radius:10px;
          font-family:'Plus Jakarta Sans',sans-serif; font-size:14px; font-weight:700;
          transition: opacity .2s, transform .2s, box-shadow .2s;
          box-shadow: 0 4px 14px rgba(79,70,229,0.35);
        }
        .btn-primary:hover { opacity:.92; transform:translateY(-1px); box-shadow:0 6px 20px rgba(79,70,229,0.4); }
        .btn-secondary {
          background: white; color:#1E293B; border:1.5px solid #E2E8F0;
          cursor:pointer; padding: 10px 20px; border-radius:10px;
          font-family:'Plus Jakarta Sans',sans-serif; font-size:14px; font-weight:600;
          transition: border-color .2s, transform .2s, box-shadow .2s;
        }
        .btn-secondary:hover { border-color:#C7D2FE; transform:translateY(-1px); box-shadow:0 4px 12px rgba(0,0,0,0.06); }
        .card {
          background:white; border-radius:16px; border:1px solid #F1F5F9;
          box-shadow:0 2px 8px rgba(15,23,42,0.05);
          transition: transform .25s, box-shadow .25s;
        }
        .card:hover { transform:translateY(-4px); box-shadow:0 12px 32px rgba(15,23,42,0.1); }
        .gradient-text {
          background: linear-gradient(135deg,#4F46E5 30%,#0D9488);
          -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text;
        }
        .badge-indigo {
          background:#EEF2FF; color:#4F46E5; border:1px solid #C7D2FE;
          padding:5px 12px; border-radius:99px; font-size:12px; font-weight:700;
          display:inline-flex; align-items:center; gap:5px;
        }
        /* subtle grid bg */
        .dot-grid {
          background-image: radial-gradient(circle, #CBD5E1 1px, transparent 1px);
          background-size: 28px 28px;
        }
      `}</style>

      {/* ── Navbar ── */}
      <nav style={{
        background:"rgba(255,255,255,0.88)", backdropFilter:"blur(14px)",
        borderBottom:"1px solid #F1F5F9", padding:"0 48px", height:64,
        display:"flex", alignItems:"center", justifyContent:"space-between",
        position:"sticky", top:0, zIndex:100,
      }}>
        <div style={{ display:"flex", alignItems:"center", gap:8 }}>
          <div style={{
            width:32, height:32, background:"linear-gradient(135deg,#4F46E5,#0D9488)",
            borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center",
          }}>
            <Icon name="brain" size={18} color="white" />
          </div>
          <span style={{ fontWeight:800, fontSize:16, color:"#1E293B" }}>
            InsightForm <span style={{ color:"#4F46E5" }}>AI</span>
          </span>
        </div>
        <div style={{ display:"flex", gap:12 }}>
          <button className="btn-secondary" onClick={() => navigate("/login")}>Sign In</button>
          <button className="btn-primary"   onClick={() => navigate("/signup")}>Get Started Free</button>
        </div>
      </nav>

      {/* ── Hero ── */}
      <div className="dot-grid" style={{ borderBottom:"1px solid #F1F5F9" }}>
        <div style={{
          maxWidth:1160, margin:"0 auto", padding:"72px 40px 80px",
          display:"grid", gridTemplateColumns:"1fr 1fr", gap:48, alignItems:"center",
        }}>
          {/* copy */}
          <div style={{
            opacity: heroVisible ? 1 : 0,
            transform: heroVisible ? "none" : "translateX(-28px)",
            transition:"all 0.75s cubic-bezier(0.16,1,0.3,1)",
          }}>
            <span className="badge-indigo" style={{ marginBottom:20 }}>
              <Icon name="sparkles" size={12} />Powered by Advanced AI
            </span>

            <h1 style={{
              fontFamily:"'DM Serif Display',serif", fontSize:58, fontWeight:400,
              color:"#0F172A", lineHeight:1.1, marginBottom:20,
            }}>
              Feedback Analysis<br />
              <span className="gradient-text" style={{ fontStyle:"italic" }}>Reimagined with AI</span>
            </h1>

            <p style={{ fontSize:17, color:"#64748B", lineHeight:1.75, marginBottom:36, maxWidth:460 }}>
              Create intelligent surveys, detect contradictions, analyze sentiment,
              and get AI-powered insights — all in one beautiful platform.
            </p>

            <div style={{ display:"flex", gap:12, flexWrap:"wrap" }}>
              <button className="btn-primary"   style={{ padding:"13px 28px", fontSize:15 }} onClick={() => navigate("/signup")}>
                Start Building Free →
              </button>
              <button className="btn-secondary" style={{ padding:"13px 28px", fontSize:15 }} onClick={() => navigate("/login")}>
                View Demo
              </button>
            </div>

            {/* social proof */}
            <div style={{ display:"flex", alignItems:"center", gap:12, marginTop:28 }}>
              <div style={{ display:"flex" }}>
                {["#4F46E5","#0D9488","#7C3AED","#DC2626"].map((c,i) => (
                  <div key={i} style={{
                    width:28, height:28, borderRadius:"50%", background:c,
                    border:"2px solid white", marginLeft: i ? -8 : 0,
                    display:"flex", alignItems:"center", justifyContent:"center",
                    fontSize:10, fontWeight:700, color:"white",
                  }}>
                    {String.fromCharCode(65+i)}
                  </div>
                ))}
              </div>
              <p style={{ fontSize:13, color:"#64748B" }}>
                <strong style={{ color:"#1E293B" }}>2,400+</strong> teams already using InsightForm
              </p>
            </div>
          </div>

          {/* illustration */}
          <div style={{
            opacity: heroVisible ? 1 : 0,
            transform: heroVisible ? "none" : "translateX(28px)",
            transition:"all 0.85s cubic-bezier(0.16,1,0.3,1) 0.1s",
          }}>
            <HeroDashboard />
          </div>
        </div>
      </div>

      {/* ── Stats bar ── */}
      <div ref={statsRef} style={{ background:"white", borderBottom:"1px solid #F1F5F9" }}>
        <div style={{
          maxWidth:1160, margin:"0 auto", padding:"28px 40px",
          display:"grid", gridTemplateColumns:"repeat(4,1fr)",
        }}>
          {stats.map((s,i) => (
            <div key={i} style={{
              textAlign:"center",
              borderRight: i < stats.length-1 ? "1px solid #F1F5F9" : "none",
              opacity: statsInView ? 1 : 0,
              transform: statsInView ? "none" : "translateY(16px)",
              transition: `all 0.55s ease ${0.08*i}s`,
            }}>
              <p style={{ fontFamily:"'DM Serif Display',serif", fontSize:30, color:"#1E293B" }}>{s.val}</p>
              <p style={{ fontSize:12, color:"#94A3B8", marginTop:2 }}>{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Features ── */}
      <div ref={featRef} style={{ maxWidth:1160, margin:"0 auto", padding:"80px 40px" }}>
        <div style={{ textAlign:"center", marginBottom:52 }}>
          <h2 style={{
            fontFamily:"'DM Serif Display',serif", fontSize:38, color:"#0F172A", marginBottom:10,
            opacity: featInView ? 1 : 0,
            transform: featInView ? "none" : "translateY(20px)",
            transition:"all 0.6s ease",
          }}>
            Everything you need to
          </h2>
          <p style={{
            color:"#64748B", fontSize:16,
            opacity: featInView ? 1 : 0,
            transform: featInView ? "none" : "translateY(16px)",
            transition:"all 0.6s ease 0.1s",
          }}>
            understand what your audience truly thinks
          </p>
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:20 }}>
          {features.map((f,i) => (
            <div key={i} className="card" style={{
              padding:24,
              opacity: featInView ? 1 : 0,
              transform: featInView ? "none" : "translateY(24px)",
              transition: `all 0.55s ease ${0.08*i}s`,
            }}>
              <div style={{
                width:44, height:44, background:f.bg, borderRadius:12,
                display:"flex", alignItems:"center", justifyContent:"center", marginBottom:14,
              }}>
                <Icon name={f.icon} size={22} color={f.color} />
              </div>
              <h3 style={{ fontSize:15, fontWeight:700, color:"#1E293B", marginBottom:6 }}>{f.title}</h3>
              <p style={{ fontSize:13.5, color:"#64748B", lineHeight:1.65 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── How it works ── */}
      <HowItWorks />

      {/* ── CTA ── */}
      <div ref={ctaRef} style={{ maxWidth:1160, margin:"0 auto", padding:"0 40px 80px" }}>
        <div style={{
          background:"linear-gradient(135deg,#4F46E5 0%,#0D9488 100%)",
          borderRadius:24, padding:"56px 48px", textAlign:"center", color:"white",
          position:"relative", overflow:"hidden",
          opacity: ctaInView ? 1 : 0,
          transform: ctaInView ? "none" : "translateY(32px)",
          transition:"all 0.65s ease",
        }}>
          {/* decorative circles */}
          <div style={{ position:"absolute", top:-60, right:-60, width:240, height:240, borderRadius:"50%", background:"rgba(255,255,255,0.07)" }} />
          <div style={{ position:"absolute", bottom:-80, left:-40, width:280, height:280, borderRadius:"50%", background:"rgba(255,255,255,0.05)" }} />

          <h2 style={{ fontFamily:"'DM Serif Display',serif", fontSize:38, marginBottom:14, position:"relative" }}>
            Ready to get smarter feedback?
          </h2>
          <p style={{ opacity:.85, marginBottom:32, fontSize:16, position:"relative" }}>
            Join thousands of researchers and product teams using InsightForm AI.
          </p>
          <button
            className="btn-primary"
            style={{
              background:"white", color:"#4F46E5", padding:"14px 36px",
              fontSize:15, boxShadow:"0 8px 30px rgba(0,0,0,0.22)", position:"relative",
            }}
            onClick={() => navigate("/signup")}
          >
            Get Started — It's Free
          </button>
        </div>
      </div>

    </div>
  );
};

// ── How it works section ───────────────────────────────────────────────────────
function HowItWorks() {
  const [ref, inView] = useInView(0.1);
  const steps = [
    { num:"01", title:"Create your survey",    desc:"Describe your goal and let AI generate the perfect set of questions in seconds.",     color:"#4F46E5" },
    { num:"02", title:"Collect responses",     desc:"Share your form link anywhere. Our system tracks engagement in real-time.",           color:"#0D9488" },
    { num:"03", title:"Get AI insights",       desc:"Automatically receive sentiment scores, contradiction flags, and improvement tips.", color:"#7C3AED" },
  ];
  return (
    <div style={{ background:"white", borderTop:"1px solid #F1F5F9", borderBottom:"1px solid #F1F5F9" }}>
      <div ref={ref} style={{ maxWidth:1160, margin:"0 auto", padding:"80px 40px" }}>
        <div style={{ textAlign:"center", marginBottom:52 }}>
          <h2 style={{
            fontFamily:"'DM Serif Display',serif", fontSize:38, color:"#0F172A", marginBottom:10,
            opacity:inView?1:0, transform:inView?"none":"translateY(20px)", transition:"all 0.6s ease",
          }}>
            How it works
          </h2>
          <p style={{ color:"#64748B", fontSize:16, opacity:inView?1:0, transform:inView?"none":"translateY(16px)", transition:"all 0.6s ease 0.1s" }}>
            From idea to insight in three simple steps
          </p>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:24 }}>
          {steps.map((s,i) => (
            <div key={i} style={{
              padding:"32px 28px", borderRadius:18, border:"1.5px solid #F1F5F9",
              background:"#FAFBFF", position:"relative", overflow:"hidden",
              opacity:inView?1:0, transform:inView?"none":"translateY(28px)",
              transition:`all 0.6s ease ${0.12*i}s`,
            }}>
              <div style={{
                position:"absolute", top:-10, right:-10,
                fontFamily:"'DM Serif Display',serif", fontSize:80, fontWeight:400,
                color: s.color, opacity:.07, lineHeight:1, pointerEvents:"none",
              }}>
                {s.num}
              </div>
              <div style={{
                width:36, height:36, borderRadius:10, background:s.color,
                display:"flex", alignItems:"center", justifyContent:"center", marginBottom:16,
              }}>
                <span style={{ color:"white", fontWeight:800, fontSize:13 }}>{s.num}</span>
              </div>
              <h3 style={{ fontSize:16, fontWeight:700, color:"#1E293B", marginBottom:8 }}>{s.title}</h3>
              <p style={{ fontSize:13.5, color:"#64748B", lineHeight:1.65 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default LandingPage;