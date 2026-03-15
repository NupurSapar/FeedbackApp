import { useState, useEffect, useRef } from "react";

const theme = {
  indigo: "#4F46E5",
  indigoLight: "#6366F1",
  indigoDark: "#3730A3",
  teal: "#0D9488",
  tealLight: "#14B8A6",
  white: "#FFFFFF",
  gray50: "#F8FAFC",
  gray100: "#F1F5F9",
  gray200: "#E2E8F0",
  gray300: "#CBD5E1",
  gray400: "#94A3B8",
  gray500: "#64748B",
  gray600: "#475569",
  gray700: "#334155",
  gray800: "#1E293B",
  gray900: "#0F172A",
};

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=DM+Serif+Display:ital@0;1&display=swap');
  
  * { box-sizing: border-box; margin: 0; padding: 0; }
  
  body {
    font-family: 'Plus Jakarta Sans', sans-serif;
    background: #F8FAFC;
    color: #1E293B;
    line-height: 1.6;
  }

  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: #F1F5F9; }
  ::-webkit-scrollbar-thumb { background: #CBD5E1; border-radius: 3px; }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  @keyframes slideIn {
    from { opacity: 0; transform: translateX(-20px); }
    to { opacity: 1; transform: translateX(0); }
  }
  @keyframes pulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.05); }
  }
  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-8px); }
  }
  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
  @keyframes shimmer {
    0% { background-position: -200% 0; }
    100% { background-position: 200% 0; }
  }
  @keyframes bounce {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-4px); }
  }
  @keyframes mascotWave {
    0%, 100% { transform: rotate(0deg); }
    25% { transform: rotate(-10deg); }
    75% { transform: rotate(10deg); }
  }
  @keyframes progressFill {
    from { width: 0%; }
    to { width: var(--target-width); }
  }
  @keyframes gradientShift {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }
  @keyframes ripple {
    to { transform: scale(4); opacity: 0; }
  }
  @keyframes dotPulse {
    0%, 80%, 100% { transform: scale(0); opacity: 0.5; }
    40% { transform: scale(1); opacity: 1; }
  }

  .fade-up { animation: fadeUp 0.5s ease forwards; }
  .fade-in { animation: fadeIn 0.4s ease forwards; }
  .slide-in { animation: slideIn 0.4s ease forwards; }
  .float { animation: float 3s ease-in-out infinite; }
  .pulse-anim { animation: pulse 2s ease-in-out infinite; }

  .btn-primary {
    background: linear-gradient(135deg, #4F46E5, #6366F1);
    color: white;
    border: none;
    padding: 10px 20px;
    border-radius: 10px;
    font-family: 'Plus Jakarta Sans', sans-serif;
    font-weight: 600;
    font-size: 14px;
    cursor: pointer;
    transition: all 0.2s;
    position: relative;
    overflow: hidden;
  }
  .btn-primary:hover {
    transform: translateY(-1px);
    box-shadow: 0 8px 25px rgba(79, 70, 229, 0.35);
  }
  .btn-primary:active { transform: translateY(0); }

  .btn-secondary {
    background: white;
    color: #4F46E5;
    border: 1.5px solid #E2E8F0;
    padding: 10px 20px;
    border-radius: 10px;
    font-family: 'Plus Jakarta Sans', sans-serif;
    font-weight: 600;
    font-size: 14px;
    cursor: pointer;
    transition: all 0.2s;
  }
  .btn-secondary:hover {
    border-color: #4F46E5;
    background: #F5F3FF;
    transform: translateY(-1px);
  }

  .btn-teal {
    background: linear-gradient(135deg, #0D9488, #14B8A6);
    color: white;
    border: none;
    padding: 10px 20px;
    border-radius: 10px;
    font-family: 'Plus Jakarta Sans', sans-serif;
    font-weight: 600;
    font-size: 14px;
    cursor: pointer;
    transition: all 0.2s;
  }
  .btn-teal:hover {
    transform: translateY(-1px);
    box-shadow: 0 8px 25px rgba(13, 148, 136, 0.35);
  }

  .card {
    background: white;
    border-radius: 16px;
    box-shadow: 0 1px 3px rgba(0,0,0,0.04), 0 4px 16px rgba(0,0,0,0.05);
    border: 1px solid #F1F5F9;
    transition: all 0.25s;
  }
  .card:hover { box-shadow: 0 4px 24px rgba(0,0,0,0.09); }

  .input-field {
    width: 100%;
    padding: 10px 14px;
    border: 1.5px solid #E2E8F0;
    border-radius: 10px;
    font-family: 'Plus Jakarta Sans', sans-serif;
    font-size: 14px;
    color: #334155;
    outline: none;
    transition: border-color 0.2s, box-shadow 0.2s;
    background: white;
  }
  .input-field:focus {
    border-color: #6366F1;
    box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
  }
  .input-field::placeholder { color: #94A3B8; }

  .textarea-field {
    width: 100%;
    padding: 10px 14px;
    border: 1.5px solid #E2E8F0;
    border-radius: 10px;
    font-family: 'Plus Jakarta Sans', sans-serif;
    font-size: 14px;
    color: #334155;
    outline: none;
    transition: border-color 0.2s;
    resize: vertical;
    background: white;
  }
  .textarea-field:focus {
    border-color: #6366F1;
    box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
  }

  .nav-item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 14px;
    border-radius: 10px;
    cursor: pointer;
    transition: all 0.2s;
    font-size: 14px;
    font-weight: 500;
    color: #64748B;
    text-decoration: none;
  }
  .nav-item:hover { background: #F1F5F9; color: #334155; }
  .nav-item.active { background: #EEF2FF; color: #4F46E5; font-weight: 600; }

  .badge {
    display: inline-flex;
    align-items: center;
    padding: 3px 10px;
    border-radius: 20px;
    font-size: 12px;
    font-weight: 600;
  }
  .badge-indigo { background: #EEF2FF; color: #4F46E5; }
  .badge-teal { background: #F0FDFA; color: #0D9488; }
  .badge-green { background: #F0FDF4; color: #16A34A; }
  .badge-amber { background: #FFFBEB; color: #D97706; }
  .badge-red { background: #FFF1F2; color: #E11D48; }

  .gradient-text {
    background: linear-gradient(135deg, #4F46E5, #0D9488);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .loading-dots span {
    display: inline-block;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #4F46E5;
    margin: 0 2px;
    animation: dotPulse 1.4s infinite ease-in-out;
  }
  .loading-dots span:nth-child(2) { animation-delay: 0.2s; }
  .loading-dots span:nth-child(3) { animation-delay: 0.4s; }

  .progress-bar {
    height: 6px;
    background: #E2E8F0;
    border-radius: 3px;
    overflow: hidden;
  }
  .progress-fill {
    height: 100%;
    background: linear-gradient(90deg, #4F46E5, #0D9488);
    border-radius: 3px;
    transition: width 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
  }

  .tooltip {
    position: relative;
  }
  .tooltip:hover::after {
    content: attr(data-tip);
    position: absolute;
    bottom: calc(100% + 6px);
    left: 50%;
    transform: translateX(-50%);
    background: #1E293B;
    color: white;
    font-size: 12px;
    padding: 5px 10px;
    border-radius: 6px;
    white-space: nowrap;
    pointer-events: none;
    z-index: 100;
  }

  .mesh-bg {
    background: radial-gradient(ellipse at 20% 50%, rgba(99, 102, 241, 0.08) 0%, transparent 60%),
                radial-gradient(ellipse at 80% 20%, rgba(13, 148, 136, 0.06) 0%, transparent 50%),
                radial-gradient(ellipse at 60% 80%, rgba(99, 102, 241, 0.05) 0%, transparent 40%),
                #F8FAFC;
  }

  .chat-bubble {
    max-width: 80%;
    padding: 10px 14px;
    border-radius: 12px;
    font-size: 13.5px;
    line-height: 1.5;
    animation: fadeUp 0.3s ease;
  }
  .chat-bubble.bot {
    background: #F1F5F9;
    color: #334155;
    border-bottom-left-radius: 4px;
  }
  .chat-bubble.user {
    background: linear-gradient(135deg, #4F46E5, #6366F1);
    color: white;
    border-bottom-right-radius: 4px;
    margin-left: auto;
  }

  select.input-field {
    appearance: none;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%2394A3B8' d='M6 8L1 3h10z'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 12px center;
    padding-right: 32px;
  }

  .tab-btn {
    padding: 8px 16px;
    border-radius: 8px;
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
    border: none;
    background: transparent;
    color: #64748B;
    font-family: 'Plus Jakarta Sans', sans-serif;
    transition: all 0.2s;
  }
  .tab-btn.active {
    background: white;
    color: #4F46E5;
    box-shadow: 0 1px 4px rgba(0,0,0,0.08);
  }
  .tab-btn:hover:not(.active) { color: #334155; }

  .star-rating span {
    font-size: 28px;
    cursor: pointer;
    transition: transform 0.1s;
    display: inline-block;
  }
  .star-rating span:hover { transform: scale(1.2); }

  .enthusiasm-bar {
    height: 20px;
    background: linear-gradient(90deg, #EF4444, #F59E0B, #10B981);
    border-radius: 10px;
    position: relative;
    overflow: visible;
  }

  .contradiction-line {
    stroke: #EF4444;
    stroke-width: 2;
    stroke-dasharray: 6,4;
    opacity: 0.7;
  }

  .word-cloud-word {
    display: inline-block;
    margin: 4px;
    padding: 4px 10px;
    border-radius: 6px;
    transition: transform 0.2s;
    cursor: default;
  }
  .word-cloud-word:hover { transform: scale(1.08); }

  .mascot {
    width: 60px;
    height: 60px;
    animation: float 2.5s ease-in-out infinite;
    cursor: pointer;
    transition: transform 0.2s;
    font-size: 36px;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .mascot:hover { transform: scale(1.1); }

  .chart-bar {
    display: flex;
    align-items: flex-end;
    gap: 8px;
    height: 120px;
  }
  .chart-bar-item {
    flex: 1;
    border-radius: 6px 6px 0 0;
    transition: height 0.8s cubic-bezier(0.34, 1.56, 0.64, 1);
    cursor: pointer;
    position: relative;
  }
  .chart-bar-item:hover { filter: brightness(1.1); }

  .donut-chart {
    position: relative;
    width: 120px;
    height: 120px;
  }

  .form-question-card {
    background: white;
    border: 1.5px solid #E2E8F0;
    border-radius: 14px;
    padding: 18px;
    transition: all 0.2s;
    position: relative;
  }
  .form-question-card:hover { border-color: #A5B4FC; box-shadow: 0 4px 16px rgba(99, 102, 241, 0.1); }
  .form-question-card.selected { border-color: #6366F1; box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1); }

  .sidebar {
    width: 240px;
    min-height: 100vh;
    background: white;
    border-right: 1px solid #F1F5F9;
    padding: 0;
    display: flex;
    flex-direction: column;
    position: fixed;
    left: 0;
    top: 0;
    z-index: 50;
    box-shadow: 2px 0 20px rgba(0,0,0,0.04);
  }

  .main-content {
    margin-left: 240px;
    min-height: 100vh;
    padding: 32px;
  }

  .modal-overlay {
    position: fixed;
    inset: 0;
    background: rgba(15, 23, 42, 0.4);
    backdrop-filter: blur(4px);
    z-index: 1000;
    display: flex;
    align-items: center;
    justify-content: center;
    animation: fadeIn 0.2s ease;
  }

  .modal-card {
    background: white;
    border-radius: 20px;
    padding: 28px;
    width: 480px;
    max-width: 90vw;
    animation: fadeUp 0.3s ease;
    box-shadow: 0 20px 60px rgba(0,0,0,0.15);
  }

  .sentiment-arc {
    transition: stroke-dashoffset 1s cubic-bezier(0.34, 1.56, 0.64, 1);
  }
`;

// ═══════════════════════════════ ICONS ═══════════════════════════════
const Icon = ({ name, size = 18, color = "currentColor" }) => {
  const icons = {
    home: <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>,
    forms: <><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M7 8h10M7 12h6M7 16h8"/></>,
    analytics: <><path d="M18 20V10"/><path d="M12 20V4"/><path d="M6 20v-6"/></>,
    profile: <><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></>,
    plus: <><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></>,
    settings: <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></>,
    logout: <><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></>,
    star: <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>,
    brain: <><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96-.46 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z"/><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96-.46 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z"/></>,
    zap: <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>,
    eye: <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></>,
    edit: <><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></>,
    trash: <><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></>,
    copy: <><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 0 2 2v1"/></>,
    share: <><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></>,
    check: <polyline points="20 6 9 17 4 12"/>,
    x: <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>,
    chevronRight: <polyline points="9 18 15 12 9 6"/>,
    chevronDown: <polyline points="6 9 12 15 18 9"/>,
    message: <><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 0 2 2z"/></>,
    send: <><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></>,
    link: <><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></>,
    info: <><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></>,
    alert: <><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></>,
    users: <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></>,
    clock: <><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>,
    trending: <><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></>,
    filter: <><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></>,
    download: <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></>,
    sparkles: <><path d="M12 3l1.45 3.1L17 7.55l-3.1 1.45L12.45 12 11 8.9 7.55 7.45 10.55 6 12 3z"/><path d="M5 17l.73 1.57L7.3 19.3l-1.57.73L5 21.6l-.73-1.57L2.7 19.3l1.57-.73L5 17z"/></>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {icons[name]}
    </svg>
  );
};

// ═══════════════════════════════ MOCK DATA ═══════════════════════════
const mockForms = [
  { id: 1, title: "Employee Satisfaction Q4", responses: 142, sentiment: 78, created: "Dec 10, 2024", status: "active", questions: 12 },
  { id: 2, title: "Product Feature Feedback", responses: 89, sentiment: 65, created: "Dec 5, 2024", status: "active", questions: 8 },
  { id: 3, title: "Onboarding Experience Survey", responses: 234, sentiment: 82, created: "Nov 28, 2024", status: "closed", questions: 15 },
  { id: 4, title: "Customer NPS Survey", responses: 567, sentiment: 71, created: "Nov 15, 2024", status: "closed", questions: 6 },
];

const mockInsights = [
  { type: "positive", text: "Response rate increased 23% compared to last month's surveys.", icon: "trending" },
  { type: "warning", text: "Questions 3 and 7 show high contradiction rate (68%). Consider revising.", icon: "alert" },
  { type: "info", text: "Engagement drops significantly after the 8th question. Shorter forms recommended.", icon: "info" },
  { type: "positive", text: "Text responses show strong satisfaction with onboarding process.", icon: "check" },
];

// ═══════════════════════════════ LANDING PAGE ═══════════════════════
const LandingPage = ({ onNavigate }) => {
  const [visible, setVisible] = useState(false);
  useEffect(() => { setTimeout(() => setVisible(true), 100); }, []);

  const features = [
    { icon: "brain", title: "AI Question Generation", desc: "Generate smart, contextual feedback questions from a simple prompt using advanced LLMs.", color: "#4F46E5", bg: "#EEF2FF" },
    { icon: "analytics", title: "Sentiment Analysis", desc: "Deep sentiment scoring across all text responses with emotional tone mapping.", color: "#0D9488", bg: "#F0FDFA" },
    { icon: "alert", title: "Contradiction Detection", desc: "ML-powered reliability scoring that identifies inconsistent answer patterns.", color: "#D97706", bg: "#FFFBEB" },
    { icon: "zap", title: "Real-time Insights", desc: "Live analytics dashboard with AI-generated improvement suggestions.", color: "#7C3AED", bg: "#F5F3FF" },
    { icon: "users", title: "Engagement Tracking", desc: "Monitor enthusiasm levels and time-on-page for each respondent.", color: "#DC2626", bg: "#FFF1F2" },
    { icon: "sparkles", title: "Word Cloud Analysis", desc: "Visual representation of key themes emerging from open-ended responses.", color: "#0369A1", bg: "#EFF6FF" },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "#F8FAFC", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <style>{css}</style>
      {/* Navbar */}
      <nav style={{ background: "rgba(255,255,255,0.85)", backdropFilter: "blur(12px)", borderBottom: "1px solid #F1F5F9", padding: "0 48px", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 32, height: 32, background: "linear-gradient(135deg, #4F46E5, #0D9488)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icon name="brain" size={18} color="white" />
          </div>
          <span style={{ fontWeight: 800, fontSize: 16, color: "#1E293B" }}>InsightForm <span style={{ color: "#4F46E5" }}>AI</span></span>
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          <button className="btn-secondary" onClick={() => onNavigate("login")}>Sign In</button>
          <button className="btn-primary" onClick={() => onNavigate("signup")}>Get Started Free</button>
        </div>
      </nav>

      {/* Hero */}
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "80px 32px 60px" }}>
        <div style={{ textAlign: "center", opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(24px)", transition: "all 0.7s ease" }}>
          <span className="badge badge-indigo" style={{ marginBottom: 20, display: "inline-flex" }}>
            <Icon name="sparkles" size={12} /> &nbsp; Powered by Advanced AI
          </span>
          <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 62, fontWeight: 400, color: "#0F172A", lineHeight: 1.1, marginBottom: 20 }}>
            Feedback Analysis<br />
            <span className="gradient-text" style={{ fontStyle: "italic" }}>Reimagined with AI</span>
          </h1>
          <p style={{ fontSize: 18, color: "#64748B", maxWidth: 560, margin: "0 auto 36px", lineHeight: 1.7 }}>
            Create intelligent surveys, detect contradictions, analyze sentiment, and get AI-powered insights — all in one beautiful platform.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
            <button className="btn-primary" style={{ padding: "13px 28px", fontSize: 15 }} onClick={() => onNavigate("signup")}>
              Start Building Free →
            </button>
            <button className="btn-secondary" style={{ padding: "13px 28px", fontSize: 15 }} onClick={() => onNavigate("login")}>
              View Demo
            </button>
          </div>
        </div>

        {/* Hero Dashboard Preview */}
        <div style={{ marginTop: 60, opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(32px)", transition: "all 0.8s ease 0.2s" }}>
          <div style={{ background: "white", borderRadius: 20, boxShadow: "0 20px 80px rgba(79, 70, 229, 0.12), 0 4px 20px rgba(0,0,0,0.06)", border: "1px solid #F1F5F9", padding: 24, overflow: "hidden" }}>
            <div style={{ display: "flex", gap: 12, marginBottom: 20 }}>
              {[["Total Forms", "24", "#4F46E5", "#EEF2FF"], ["Responses", "1,847", "#0D9488", "#F0FDFA"], ["Avg Sentiment", "74%", "#7C3AED", "#F5F3FF"], ["Engagement", "86%", "#D97706", "#FFFBEB"]].map(([label, val, color, bg]) => (
                <div key={label} style={{ flex: 1, background: bg, borderRadius: 12, padding: "14px 16px" }}>
                  <div style={{ fontSize: 11, color: "#64748B", fontWeight: 600, marginBottom: 4 }}>{label}</div>
                  <div style={{ fontSize: 22, fontWeight: 800, color }}>{val}</div>
                </div>
              ))}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div style={{ background: "#F8FAFC", borderRadius: 12, padding: 16, height: 100 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: "#64748B", marginBottom: 8 }}>SENTIMENT OVER TIME</div>
                <div style={{ display: "flex", alignItems: "flex-end", gap: 4, height: 60 }}>
                  {[55,62,58,70,74,68,82,79,85,88,76,84].map((h, i) => (
                    <div key={i} style={{ flex: 1, height: `${h}%`, background: `linear-gradient(180deg, #6366F1, #4F46E5)`, borderRadius: "3px 3px 0 0", opacity: 0.7 + (i * 0.025) }} />
                  ))}
                </div>
              </div>
              <div style={{ background: "#F8FAFC", borderRadius: 12, padding: 16, height: 100 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: "#64748B", marginBottom: 8 }}>AI INSIGHTS PANEL</div>
                {["Contradiction detected in Q3-Q7", "Engagement drops after Q8", "Positive sentiment: 74%"].map((text, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                    <div style={{ width: 5, height: 5, borderRadius: "50%", background: ["#EF4444", "#F59E0B", "#10B981"][i] }} />
                    <span style={{ fontSize: 10.5, color: "#475569" }}>{text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Features */}
        <div style={{ marginTop: 80 }}>
          <h2 style={{ textAlign: "center", fontFamily: "'DM Serif Display', serif", fontSize: 36, marginBottom: 8, color: "#0F172A" }}>Everything you need to</h2>
          <p style={{ textAlign: "center", color: "#64748B", marginBottom: 48, fontSize: 16 }}>understand what your audience truly thinks</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
            {features.map((f, i) => (
              <div key={i} className="card" style={{ padding: 24, opacity: visible ? 1 : 0, transform: visible ? "none" : "translateY(20px)", transition: `all 0.6s ease ${0.1 * i}s` }}>
                <div style={{ width: 44, height: 44, background: f.bg, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 14 }}>
                  <Icon name={f.icon} size={22} color={f.color} />
                </div>
                <h3 style={{ fontSize: 15, fontWeight: 700, color: "#1E293B", marginBottom: 6 }}>{f.title}</h3>
                <p style={{ fontSize: 13.5, color: "#64748B", lineHeight: 1.6 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div style={{ marginTop: 80, background: "linear-gradient(135deg, #4F46E5 0%, #0D9488 100%)", borderRadius: 24, padding: "48px 40px", textAlign: "center", color: "white" }}>
          <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 36, marginBottom: 12 }}>Ready to get smarter feedback?</h2>
          <p style={{ opacity: 0.85, marginBottom: 28, fontSize: 16 }}>Join thousands of researchers and product teams using InsightForm AI.</p>
          <button className="btn-primary" style={{ background: "white", color: "#4F46E5", padding: "13px 32px", fontSize: 15, boxShadow: "0 8px 30px rgba(0,0,0,0.2)" }} onClick={() => onNavigate("signup")}>
            Get Started — It's Free
          </button>
        </div>
      </div>
    </div>
  );
};

// ═══════════════════════════════ AUTH PAGES ══════════════════════════
const AuthPage = ({ type, onNavigate }) => {
  const [form, setForm] = useState({ email: "", password: "", name: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); onNavigate("dashboard"); }, 1500);
  };

  return (
    <div style={{ minHeight: "100vh", display: "grid", gridTemplateColumns: "1fr 1fr" }}>
      <style>{css}</style>
      {/* Left panel */}
      <div style={{ background: "linear-gradient(135deg, #4338CA 0%, #0F766E 100%)", display: "flex", flexDirection: "column", justifyContent: "center", padding: "60px 56px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -80, right: -80, width: 300, height: 300, background: "rgba(255,255,255,0.06)", borderRadius: "50%" }} />
        <div style={{ position: "absolute", bottom: -60, left: -60, width: 240, height: 240, background: "rgba(255,255,255,0.04)", borderRadius: "50%" }} />
        <div style={{ position: "relative" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 48 }}>
            <div style={{ width: 36, height: 36, background: "rgba(255,255,255,0.2)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Icon name="brain" size={20} color="white" />
            </div>
            <span style={{ color: "white", fontWeight: 800, fontSize: 18 }}>InsightForm AI</span>
          </div>
          <h2 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 42, color: "white", lineHeight: 1.2, marginBottom: 20 }}>
            Understand your<br />audience deeply
          </h2>
          <p style={{ color: "rgba(255,255,255,0.75)", fontSize: 15, lineHeight: 1.7, marginBottom: 40 }}>
            AI-powered feedback analytics that reveals sentiment, detects contradictions, and generates actionable insights automatically.
          </p>
          {[["74%", "Average sentiment accuracy"], ["3.2x", "More insights than traditional tools"], ["2 min", "Average form creation time"]].map(([val, label]) => (
            <div key={val} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
              <span style={{ fontSize: 20, fontWeight: 800, color: "#A5F3FC" }}>{val}</span>
              <span style={{ color: "rgba(255,255,255,0.7)", fontSize: 14 }}>{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Right panel */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", background: "#F8FAFC", padding: 40 }}>
        <div className="card fade-up" style={{ width: 400, padding: 36 }}>
          <h2 style={{ fontSize: 24, fontWeight: 800, color: "#0F172A", marginBottom: 6 }}>
            {type === "login" ? "Welcome back" : "Create your account"}
          </h2>
          <p style={{ color: "#64748B", fontSize: 14, marginBottom: 28 }}>
            {type === "login" ? "Sign in to your InsightForm AI account" : "Start analyzing feedback with AI today"}
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {type === "signup" && (
              <div>
                <label style={{ fontSize: 13, fontWeight: 600, color: "#374151", display: "block", marginBottom: 6 }}>Full Name</label>
                <input className="input-field" placeholder="Dr. Jane Smith" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
              </div>
            )}
            <div>
              <label style={{ fontSize: 13, fontWeight: 600, color: "#374151", display: "block", marginBottom: 6 }}>Email Address</label>
              <input className="input-field" type="email" placeholder="jane@university.edu" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
            </div>
            <div>
              <label style={{ fontSize: 13, fontWeight: 600, color: "#374151", display: "block", marginBottom: 6 }}>Password</label>
              <input className="input-field" type="password" placeholder="••••••••" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
            </div>
            {type === "login" && (
              <div style={{ textAlign: "right" }}>
                <span style={{ fontSize: 13, color: "#4F46E5", cursor: "pointer", fontWeight: 600 }}>Forgot password?</span>
              </div>
            )}
            <button className="btn-primary" style={{ width: "100%", padding: "12px", marginTop: 4, fontSize: 15 }} onClick={handleSubmit} disabled={loading}>
              {loading ? <span className="loading-dots"><span/><span/><span/></span> : (type === "login" ? "Sign In" : "Create Account")}
            </button>
            <div style={{ textAlign: "center", fontSize: 13.5, color: "#64748B" }}>
              {type === "login" ? "Don't have an account? " : "Already have an account? "}
              <span style={{ color: "#4F46E5", fontWeight: 600, cursor: "pointer" }} onClick={() => onNavigate(type === "login" ? "signup" : "login")}>
                {type === "login" ? "Sign up free" : "Sign in"}
              </span>
            </div>
          </div>

          <div style={{ marginTop: 20, paddingTop: 20, borderTop: "1px solid #F1F5F9", display: "flex", gap: 10 }}>
            {["Google", "Microsoft"].map(p => (
              <button key={p} className="btn-secondary" style={{ flex: 1, padding: "10px", fontSize: 13 }}>Continue with {p}</button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// ═══════════════════════════════ LAYOUT WRAPPER ══════════════════════
const AppLayout = ({ page, onNavigate, children }) => {
  const navItems = [
    { key: "dashboard", icon: "home", label: "Dashboard" },
    { key: "my-forms", icon: "forms", label: "My Forms" },
    { key: "create-form", icon: "plus", label: "Create Form" },
    { key: "analytics", icon: "analytics", label: "Analytics" },
    { key: "profile", icon: "profile", label: "Profile" },
    { key: "settings", icon: "settings", label: "Settings" },
  ];

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <style>{css}</style>
      <aside className="sidebar">
        <div style={{ padding: "20px 16px 14px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 32, height: 32, background: "linear-gradient(135deg, #4F46E5, #0D9488)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Icon name="brain" size={16} color="white" />
            </div>
            <span style={{ fontWeight: 800, fontSize: 15, color: "#1E293B" }}>InsightForm <span style={{ color: "#4F46E5" }}>AI</span></span>
          </div>
        </div>
        <div style={{ padding: "8px 10px", flex: 1 }}>
          {navItems.map(item => (
            <div key={item.key} className={`nav-item ${page === item.key ? "active" : ""}`} onClick={() => onNavigate(item.key)}>
              <Icon name={item.icon} size={17} />
              {item.label}
              {item.key === "create-form" && <span className="badge badge-indigo" style={{ marginLeft: "auto", fontSize: 10, padding: "1px 7px" }}>New</span>}
            </div>
          ))}
        </div>
        <div style={{ padding: "12px 10px", borderTop: "1px solid #F1F5F9" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", borderRadius: 10, background: "#F8FAFC", marginBottom: 6 }}>
            <div style={{ width: 32, height: 32, borderRadius: "50%", background: "linear-gradient(135deg, #4F46E5, #6366F1)", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 700, fontSize: 13 }}>JS</div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#1E293B" }}>Dr. Jane Smith</div>
              <div style={{ fontSize: 11, color: "#94A3B8" }}>Pro Plan</div>
            </div>
          </div>
          <div className="nav-item" onClick={() => onNavigate("landing")} style={{ color: "#EF4444" }}>
            <Icon name="logout" size={16} color="#EF4444" />
            Sign Out
          </div>
        </div>
      </aside>
      <main className="main-content mesh-bg">{children}</main>
    </div>
  );
};

// ═══════════════════════════════ DASHBOARD ════════════════════════════
const Dashboard = ({ onNavigate }) => {
  const [animate, setAnimate] = useState(false);
  useEffect(() => { setTimeout(() => setAnimate(true), 100); }, []);

  const stats = [
    { label: "Total Forms", value: "24", change: "+3 this month", icon: "forms", color: "#4F46E5", bg: "#EEF2FF" },
    { label: "Total Responses", value: "1,847", change: "+234 this week", icon: "users", color: "#0D9488", bg: "#F0FDFA" },
    { label: "Avg Sentiment", value: "74%", change: "+5% vs last month", icon: "trending", color: "#7C3AED", bg: "#F5F3FF" },
    { label: "Engagement Rate", value: "86%", change: "Top 10% of users", icon: "zap", color: "#D97706", bg: "#FFFBEB" },
  ];

  const barData = [45, 62, 78, 55, 88, 72, 94, 67, 82, 90, 73, 86];
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

  return (
    <div className="fade-in">
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 24, fontWeight: 800, color: "#0F172A", marginBottom: 4 }}>Good morning, Dr. Smith 👋</h1>
        <p style={{ color: "#64748B", fontSize: 14 }}>Here's what's happening with your feedback forms today.</p>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }}>
        {stats.map((s, i) => (
          <div key={i} className="card" style={{ padding: 20, opacity: animate ? 1 : 0, transform: animate ? "none" : "translateY(16px)", transition: `all 0.5s ease ${i * 0.08}s` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
              <div style={{ width: 40, height: 40, background: s.bg, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon name={s.icon} size={20} color={s.color} />
              </div>
              <span style={{ fontSize: 11, color: "#10B981", fontWeight: 600, background: "#F0FDF4", padding: "2px 8px", borderRadius: 6 }}>↑</span>
            </div>
            <div style={{ fontSize: 26, fontWeight: 800, color: "#0F172A", marginBottom: 2 }}>{s.value}</div>
            <div style={{ fontSize: 12, color: "#94A3B8", fontWeight: 500 }}>{s.label}</div>
            <div style={{ fontSize: 11.5, color: "#64748B", marginTop: 4 }}>{s.change}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20, marginBottom: 20 }}>
        {/* Bar chart */}
        <div className="card" style={{ padding: 20, gridColumn: "span 2", opacity: animate ? 1 : 0, transition: "all 0.6s ease 0.3s" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <div>
              <h3 style={{ fontSize: 14, fontWeight: 700, color: "#1E293B" }}>Response Sentiment Over Time</h3>
              <p style={{ fontSize: 12, color: "#94A3B8" }}>Monthly average sentiment score</p>
            </div>
            <span className="badge badge-teal">2024</span>
          </div>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height: 130, paddingBottom: 4 }}>
            {barData.map((h, i) => (
              <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4, height: "100%" }}>
                <div style={{ flex: 1, width: "100%", display: "flex", alignItems: "flex-end" }}>
                  <div style={{ width: "100%", height: animate ? `${h}%` : "0%", background: h > 80 ? "linear-gradient(180deg, #0D9488, #14B8A6)" : "linear-gradient(180deg, #6366F1, #4F46E5)", borderRadius: "4px 4px 0 0", transition: `height 0.8s ease ${i * 0.05}s`, opacity: 0.85 }} />
                </div>
                <span style={{ fontSize: 9, color: "#94A3B8" }}>{months[i]}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Donut + sentiment */}
        <div className="card" style={{ padding: 20, opacity: animate ? 1 : 0, transition: "all 0.6s ease 0.4s" }}>
          <h3 style={{ fontSize: 14, fontWeight: 700, color: "#1E293B", marginBottom: 16 }}>Sentiment Distribution</h3>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 16 }}>
            <svg width="110" height="110" viewBox="0 0 42 42">
              <circle cx="21" cy="21" r="15.9" fill="none" stroke="#F1F5F9" strokeWidth="6"/>
              <circle cx="21" cy="21" r="15.9" fill="none" stroke="#4F46E5" strokeWidth="6" strokeDasharray="74 26" strokeDashoffset="25" style={{ transition: "stroke-dasharray 1.2s ease" }}/>
              <circle cx="21" cy="21" r="15.9" fill="none" stroke="#0D9488" strokeWidth="6" strokeDasharray="18 82" strokeDashoffset="-49" />
              <circle cx="21" cy="21" r="15.9" fill="none" stroke="#EF4444" strokeWidth="6" strokeDasharray="8 92" strokeDashoffset="-67" />
              <text x="21" y="24" textAnchor="middle" fontSize="7" fontWeight="800" fill="#1E293B">74%</text>
            </svg>
          </div>
          {[["Positive", "74%", "#4F46E5"], ["Neutral", "18%", "#0D9488"], ["Negative", "8%", "#EF4444"]].map(([l, v, c]) => (
            <div key={l} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: c, flexShrink: 0 }} />
              <span style={{ fontSize: 12.5, color: "#475569", flex: 1 }}>{l}</span>
              <span style={{ fontSize: 12.5, fontWeight: 700, color: "#1E293B" }}>{v}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {/* AI Insights */}
        <div className="card" style={{ padding: 20 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
            <div style={{ width: 28, height: 28, background: "linear-gradient(135deg, #4F46E5, #0D9488)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Icon name="brain" size={14} color="white" />
            </div>
            <h3 style={{ fontSize: 14, fontWeight: 700, color: "#1E293B" }}>AI Insights</h3>
            <span className="badge badge-indigo" style={{ marginLeft: "auto", fontSize: 10 }}>Live</span>
          </div>
          {mockInsights.map((ins, i) => (
            <div key={i} style={{ display: "flex", gap: 10, padding: "10px 12px", borderRadius: 10, background: ins.type === "warning" ? "#FFF9F0" : ins.type === "positive" ? "#F0FDF4" : "#F0F9FF", marginBottom: 8, border: `1px solid ${ins.type === "warning" ? "#FED7AA" : ins.type === "positive" ? "#BBF7D0" : "#BAE6FD"}` }}>
              <Icon name={ins.icon} size={15} color={ins.type === "warning" ? "#D97706" : ins.type === "positive" ? "#16A34A" : "#0369A1"} />
              <p style={{ fontSize: 12.5, color: "#475569", lineHeight: 1.5 }}>{ins.text}</p>
            </div>
          ))}
        </div>

        {/* Recent forms */}
        <div className="card" style={{ padding: 20 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <h3 style={{ fontSize: 14, fontWeight: 700, color: "#1E293B" }}>Recent Forms</h3>
            <span style={{ fontSize: 12.5, color: "#4F46E5", cursor: "pointer", fontWeight: 600 }} onClick={() => onNavigate("my-forms")}>View all →</span>
          </div>
          {mockForms.slice(0, 3).map((form, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: i < 2 ? "1px solid #F8FAFC" : "none" }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: "#EEF2FF", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Icon name="forms" size={17} color="#4F46E5" />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#1E293B", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{form.title}</div>
                <div style={{ fontSize: 11.5, color: "#94A3B8" }}>{form.responses} responses · {form.created}</div>
              </div>
              <div className="progress-bar" style={{ width: 60 }}>
                <div className="progress-fill" style={{ width: `${form.sentiment}%` }} />
              </div>
              <span style={{ fontSize: 12, fontWeight: 700, color: "#4F46E5", width: 32 }}>{form.sentiment}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ═══════════════════════════════ MY FORMS PAGE ════════════════════════
const MyForms = ({ onNavigate }) => {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const filtered = mockForms.filter(f => {
    if (filter !== "all" && f.status !== filter) return false;
    if (search && !f.title.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="fade-in">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: "#0F172A", marginBottom: 4 }}>My Forms</h1>
          <p style={{ color: "#64748B", fontSize: 14 }}>{mockForms.length} forms · {mockForms.reduce((a, f) => a + f.responses, 0).toLocaleString()} total responses</p>
        </div>
        <button className="btn-primary" onClick={() => onNavigate("create-form")}>
          <span style={{ display: "flex", alignItems: "center", gap: 6 }}><Icon name="plus" size={15} color="white" /> New Form</span>
        </button>
      </div>

      <div style={{ display: "flex", gap: 12, marginBottom: 24, alignItems: "center" }}>
        <input className="input-field" style={{ width: 260 }} placeholder="🔍  Search forms..." value={search} onChange={e => setSearch(e.target.value)} />
        <div style={{ background: "#F1F5F9", borderRadius: 10, padding: 3, display: "flex", gap: 2 }}>
          {["all", "active", "closed"].map(f => (
            <button key={f} className={`tab-btn ${filter === f ? "active" : ""}`} onClick={() => setFilter(f)} style={{ textTransform: "capitalize" }}>{f}</button>
          ))}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 16 }}>
        {filtered.map((form, i) => (
          <div key={form.id} className="card fade-up" style={{ padding: 20, animationDelay: `${i * 0.08}s` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
              <div style={{ flex: 1 }}>
                <h3 style={{ fontSize: 15, fontWeight: 700, color: "#1E293B", marginBottom: 4 }}>{form.title}</h3>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <span className={`badge ${form.status === "active" ? "badge-green" : "badge-amber"}`}>{form.status}</span>
                  <span style={{ fontSize: 12, color: "#94A3B8" }}>{form.questions} questions</span>
                  <span style={{ fontSize: 12, color: "#94A3B8" }}>{form.created}</span>
                </div>
              </div>
              <div style={{ textAlign: "right", flexShrink: 0, marginLeft: 16 }}>
                <div style={{ fontSize: 22, fontWeight: 800, color: "#4F46E5" }}>{form.responses}</div>
                <div style={{ fontSize: 11, color: "#94A3B8" }}>responses</div>
              </div>
            </div>

            <div style={{ marginBottom: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                <span style={{ fontSize: 12, color: "#64748B" }}>Sentiment Score</span>
                <span style={{ fontSize: 12, fontWeight: 700, color: form.sentiment > 70 ? "#0D9488" : "#D97706" }}>{form.sentiment}%</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${form.sentiment}%` }} />
              </div>
            </div>

            <div style={{ display: "flex", gap: 8 }}>
              <button className="btn-secondary" style={{ flex: 1, padding: "8px 10px", fontSize: 12 }} onClick={() => onNavigate("analytics")}>
                <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 5 }}><Icon name="analytics" size={13} />Analytics</span>
              </button>
              <button className="btn-secondary" style={{ flex: 1, padding: "8px 10px", fontSize: 12 }} onClick={() => onNavigate("take-form")}>
                <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 5 }}><Icon name="eye" size={13} />Preview</span>
              </button>
              <button className="btn-secondary" style={{ padding: "8px 12px", fontSize: 12 }} onClick={() => onNavigate("create-form")}>
                <Icon name="edit" size={14} />
              </button>
              <button className="btn-secondary" style={{ padding: "8px 12px", fontSize: 12, color: "#EF4444", borderColor: "#FEE2E2" }}>
                <Icon name="trash" size={14} color="#EF4444" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ═══════════════════════════════ CREATE FORM PAGE ═════════════════════
const CreateForm = ({ onNavigate }) => {
  const [formTitle, setFormTitle] = useState("Employee Satisfaction Survey");
  const [questions, setQuestions] = useState([
    { id: 1, type: "rating", text: "How satisfied are you with your current work environment?", options: [], contradictsWith: null, tag: "" },
    { id: 2, type: "mcq", text: "Which aspect of your job do you find most fulfilling?", options: ["Work-life balance", "Career growth", "Team collaboration", "Compensation"], contradictsWith: null, tag: "" },
    { id: 3, type: "short", text: "What one change would most improve your productivity?", options: [], contradictsWith: null, tag: "" },
  ]);
  const [selected, setSelected] = useState(1);
  const [aiPrompt, setAiPrompt] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [showAiPanel, setShowAiPanel] = useState(false);
  const [showContradiction, setShowContradiction] = useState(false);

  const questionTypes = [
    { key: "mcq", label: "Multiple Choice", icon: "🔘" },
    { key: "rating", label: "Rating Scale", icon: "⭐" },
    { key: "short", label: "Short Text", icon: "✏️" },
    { key: "long", label: "Long Text", icon: "📝" },
  ];

  const addQuestion = (type) => {
    const newQ = { id: Date.now(), type, text: "New question", options: type === "mcq" ? ["Option 1", "Option 2"] : [], contradictsWith: null, tag: "" };
    setQuestions([...questions, newQ]);
    setSelected(newQ.id);
  };

  const generateAI = () => {
    if (!aiPrompt) return;
    setAiLoading(true);
    setTimeout(() => {
      const newQs = [
        { id: Date.now(), type: "rating", text: `Rate your overall satisfaction with ${aiPrompt}`, options: [], contradictsWith: null, tag: "ai-gen" },
        { id: Date.now() + 1, type: "short", text: `What specific aspects of ${aiPrompt} could be improved?`, options: [], contradictsWith: null, tag: "ai-gen" },
        { id: Date.now() + 2, type: "mcq", text: `How often do you engage with ${aiPrompt}?`, options: ["Daily", "Weekly", "Monthly", "Rarely"], contradictsWith: null, tag: "ai-gen" },
      ];
      setQuestions([...questions, ...newQs]);
      setAiLoading(false);
      setAiPrompt("");
      setShowAiPanel(false);
    }, 2000);
  };

  const selectedQ = questions.find(q => q.id === selected);
  const updateSelected = (updates) => {
    setQuestions(questions.map(q => q.id === selected ? { ...q, ...updates } : q));
  };

  return (
    <div className="fade-in">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: "#0F172A", marginBottom: 4 }}>Form Builder</h1>
          <p style={{ color: "#64748B", fontSize: 14 }}>{questions.length} questions · Auto-saved</p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button className="btn-secondary" onClick={() => onNavigate("take-form")}>
            <span style={{ display: "flex", alignItems: "center", gap: 6 }}><Icon name="eye" size={14} /> Preview</span>
          </button>
          <button className="btn-teal" onClick={() => setShowAiPanel(true)}>
            <span style={{ display: "flex", alignItems: "center", gap: 6 }}><Icon name="brain" size={14} color="white" /> AI Generate</span>
          </button>
          <button className="btn-primary">
            <span style={{ display: "flex", alignItems: "center", gap: 6 }}><Icon name="share" size={14} color="white" /> Publish</span>
          </button>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "340px 1fr 280px", gap: 16, height: "calc(100vh - 180px)" }}>
        {/* Question List */}
        <div className="card" style={{ padding: 16, overflow: "auto" }}>
          <input className="input-field" value={formTitle} onChange={e => setFormTitle(e.target.value)} style={{ marginBottom: 14, fontWeight: 700, fontSize: 14 }} />
          <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 14 }}>
            {questions.map((q, i) => (
              <div key={q.id} className={`form-question-card ${selected === q.id ? "selected" : ""}`} style={{ padding: "10px 12px", cursor: "pointer" }} onClick={() => setSelected(q.id)}>
                <div style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
                  <span style={{ background: "#F1F5F9", color: "#64748B", borderRadius: "50%", width: 22, height: 22, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, flexShrink: 0, marginTop: 1 }}>{i + 1}</span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: 12.5, color: "#334155", lineHeight: 1.4, overflow: "hidden", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical" }}>{q.text}</p>
                    <div style={{ display: "flex", gap: 4, marginTop: 4, flexWrap: "wrap" }}>
                      <span className="badge badge-indigo" style={{ fontSize: 10, padding: "1px 6px" }}>{q.type}</span>
                      {q.tag === "ai-gen" && <span className="badge badge-teal" style={{ fontSize: 10, padding: "1px 6px" }}>AI</span>}
                      {q.contradictsWith && <span className="badge badge-red" style={{ fontSize: 10, padding: "1px 6px" }}>Contradicts Q{questions.findIndex(x => x.id === q.contradictsWith) + 1}</span>}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
            {questionTypes.map(t => (
              <button key={t.key} className="btn-secondary" style={{ padding: "8px 6px", fontSize: 11.5, textAlign: "center" }} onClick={() => addQuestion(t.key)}>
                {t.icon} {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Question Editor */}
        <div className="card" style={{ padding: 20, overflow: "auto" }}>
          {selectedQ ? (
            <div>
              <div style={{ display: "flex", gap: 8, marginBottom: 16, background: "#F8FAFC", borderRadius: 10, padding: 4 }}>
                {questionTypes.map(t => (
                  <button key={t.key} className={`tab-btn ${selectedQ.type === t.key ? "active" : ""}`} onClick={() => updateSelected({ type: t.key })}>{t.emoji} {t.label}</button>
                ))}
              </div>

              <div style={{ marginBottom: 16 }}>
                <label style={{ fontSize: 12.5, fontWeight: 700, color: "#374151", display: "block", marginBottom: 6 }}>Question Text</label>
                <textarea className="textarea-field" rows={3} value={selectedQ.text} onChange={e => updateSelected({ text: e.target.value })} />
              </div>

              {selectedQ.type === "mcq" && (
                <div style={{ marginBottom: 16 }}>
                  <label style={{ fontSize: 12.5, fontWeight: 700, color: "#374151", display: "block", marginBottom: 8 }}>Options</label>
                  {selectedQ.options.map((opt, i) => (
                    <div key={i} style={{ display: "flex", gap: 8, marginBottom: 6 }}>
                      <div style={{ width: 18, height: 18, borderRadius: "50%", border: "2px solid #CBD5E1", marginTop: 9, flexShrink: 0 }} />
                      <input className="input-field" value={opt} onChange={e => {
                        const newOpts = [...selectedQ.options];
                        newOpts[i] = e.target.value;
                        updateSelected({ options: newOpts });
                      }} />
                      <button style={{ background: "none", border: "none", cursor: "pointer", color: "#94A3B8", padding: "4px" }} onClick={() => updateSelected({ options: selectedQ.options.filter((_, j) => j !== i) })}>
                        <Icon name="x" size={14} />
                      </button>
                    </div>
                  ))}
                  <button className="btn-secondary" style={{ fontSize: 12, padding: "6px 12px", marginTop: 4 }} onClick={() => updateSelected({ options: [...selectedQ.options, `Option ${selectedQ.options.length + 1}`] })}>
                    + Add Option
                  </button>
                </div>
              )}

              {selectedQ.type === "rating" && (
                <div style={{ marginBottom: 16 }}>
                  <label style={{ fontSize: 12.5, fontWeight: 700, color: "#374151", display: "block", marginBottom: 8 }}>Preview</label>
                  <div style={{ display: "flex", gap: 8 }}>
                    {[1,2,3,4,5].map(n => (
                      <div key={n} style={{ width: 44, height: 44, borderRadius: 10, border: "2px solid #E2E8F0", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, cursor: "pointer", transition: "all 0.2s" }}>
                        {n <= 3 ? "⭐" : "☆"}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Contradiction Tag */}
              <div style={{ background: "#FFF9F0", border: "1px solid #FED7AA", borderRadius: 12, padding: 14, marginTop: 12 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 10 }}>
                  <Icon name="link" size={14} color="#D97706" />
                  <span style={{ fontSize: 13, fontWeight: 700, color: "#92400E" }}>Contradiction Tag (ML Reliability)</span>
                </div>
                <p style={{ fontSize: 12, color: "#78350F", lineHeight: 1.5, marginBottom: 10 }}>
                  Tag this question as contradictory to another. This metadata will be used for machine learning reliability analysis.
                </p>
                <select className="input-field" style={{ fontSize: 13 }} value={selectedQ.contradictsWith || ""} onChange={e => updateSelected({ contradictsWith: e.target.value ? parseInt(e.target.value) : null })}>
                  <option value="">No contradiction pair</option>
                  {questions.filter(q => q.id !== selectedQ.id).map(q => (
                    <option key={q.id} value={q.id}>Q{questions.indexOf(q) + 1}: {q.text.substring(0, 40)}...</option>
                  ))}
                </select>
                {selectedQ.contradictsWith && (
                  <div style={{ marginTop: 8, display: "flex", gap: 6 }}>
                    <span className="badge badge-amber">Contradiction pair set</span>
                    <span style={{ fontSize: 11, color: "#78350F" }}>Used for reliability scoring</span>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%", color: "#94A3B8", flexDirection: "column", gap: 10 }}>
              <Icon name="forms" size={40} color="#CBD5E1" />
              <span>Select a question to edit</span>
            </div>
          )}
        </div>

        {/* Form Settings */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16, overflow: "auto" }}>
          <div className="card" style={{ padding: 16 }}>
            <h3 style={{ fontSize: 13.5, fontWeight: 700, color: "#1E293B", marginBottom: 12 }}>Form Settings</h3>
            {[["Allow anonymous responses", true], ["Show progress bar", true], ["Randomize questions", false], ["Show enthusiasm meter", true]].map(([label, val]) => (
              <div key={label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: "1px solid #F8FAFC" }}>
                <span style={{ fontSize: 12.5, color: "#475569" }}>{label}</span>
                <div style={{ width: 36, height: 20, background: val ? "#4F46E5" : "#CBD5E1", borderRadius: 10, cursor: "pointer", position: "relative", transition: "background 0.2s" }}>
                  <div style={{ width: 14, height: 14, background: "white", borderRadius: "50%", position: "absolute", top: 3, left: val ? 19 : 3, transition: "left 0.2s", boxShadow: "0 1px 3px rgba(0,0,0,0.2)" }} />
                </div>
              </div>
            ))}
          </div>

          <div className="card" style={{ padding: 16 }}>
            <h3 style={{ fontSize: 13.5, fontWeight: 700, color: "#1E293B", marginBottom: 10 }}>Reliability Tags</h3>
            <p style={{ fontSize: 12, color: "#64748B", lineHeight: 1.5, marginBottom: 10 }}>
              Questions with contradiction tags are used by ML models to calculate respondent reliability scores.
            </p>
            {questions.filter(q => q.contradictsWith).map(q => {
              const paired = questions.find(x => x.id === q.contradictsWith);
              return (
                <div key={q.id} style={{ background: "#FFF9F0", borderRadius: 8, padding: 8, marginBottom: 6, fontSize: 11.5, color: "#92400E" }}>
                  Q{questions.indexOf(q) + 1} ↔ Q{questions.indexOf(paired) + 1}
                </div>
              );
            })}
            {!questions.some(q => q.contradictsWith) && (
              <div style={{ fontSize: 12, color: "#94A3B8", fontStyle: "italic" }}>No contradiction pairs set yet</div>
            )}
          </div>
        </div>
      </div>

      {/* AI Modal */}
      {showAiPanel && (
        <div className="modal-overlay" onClick={() => setShowAiPanel(false)}>
          <div className="modal-card" onClick={e => e.stopPropagation()}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
              <div style={{ width: 40, height: 40, background: "linear-gradient(135deg, #4F46E5, #0D9488)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon name="brain" size={22} color="white" />
              </div>
              <div>
                <h3 style={{ fontSize: 16, fontWeight: 800, color: "#0F172A" }}>AI Question Generator</h3>
                <p style={{ fontSize: 12.5, color: "#64748B" }}>Describe your feedback goal and AI will create smart questions</p>
              </div>
            </div>
            <textarea className="textarea-field" rows={4} placeholder="e.g. 'employee satisfaction with remote work tools', 'customer experience after product launch', 'student feedback on online course quality'..." value={aiPrompt} onChange={e => setAiPrompt(e.target.value)} style={{ marginBottom: 16 }} />
            <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
              {["Employee satisfaction", "Product feedback", "Course evaluation", "Event experience"].map(s => (
                <span key={s} className="badge badge-indigo" style={{ cursor: "pointer", padding: "4px 10px" }} onClick={() => setAiPrompt(s)}>{s}</span>
              ))}
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <button className="btn-secondary" style={{ flex: 1 }} onClick={() => setShowAiPanel(false)}>Cancel</button>
              <button className="btn-primary" style={{ flex: 2 }} onClick={generateAI} disabled={aiLoading}>
                {aiLoading ? <span className="loading-dots"><span/><span/><span/></span> : <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}><Icon name="sparkles" size={14} color="white" />Generate Questions</span>}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ═══════════════════════════════ TAKE FORM PAGE ════════════════════════
const TakeForm = ({ onNavigate }) => {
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

  const questions = [
    { id: 0, type: "rating", text: "How satisfied are you with your current work environment overall?" },
    { id: 1, type: "mcq", text: "Which aspect of your job do you find most fulfilling?", options: ["Work-life balance", "Career growth", "Team collaboration", "Compensation"] },
    { id: 2, type: "short", text: "What one change would most improve your productivity?" },
    { id: 3, type: "mcq", text: "How often do you feel stressed at work?", options: ["Rarely", "Sometimes", "Often", "Always"] },
    { id: 4, type: "long", text: "Please describe your experience with the onboarding process in detail." },
  ];

  useEffect(() => {
    const timer = setInterval(() => setElapsed(e => e + 1), 1000);
    return () => clearInterval(timer);
  }, []);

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
          <button className="btn-primary" style={{ width: "100%" }} onClick={() => onNavigate("dashboard")}>Back to Dashboard</button>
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

// ═══════════════════════════════ ANALYTICS PAGE ════════════════════════
const Analytics = () => {
  const [tab, setTab] = useState("sentiment");
  const [animate, setAnimate] = useState(false);
  useEffect(() => { setTimeout(() => setAnimate(true), 100); }, []);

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
                  <circle cx="90" cy="90" r="70" fill="none" stroke="#F1F5F9" strokeWidth="20"/>
                  <circle cx="90" cy="90" r="70" fill="none" stroke="url(#arc1)" strokeWidth="20" strokeDasharray="308 440" strokeDashoffset="110" strokeLinecap="round"/>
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
          {[["Overall Reliability", "70%", "#4F46E5", "Based on 1,847 responses"], ["Consistency Index", "78%", "#0D9488", "Answer pattern analysis"], ["Response Quality", "85%", "#7C3AED", "Completion + engagement"]].map(([label, val, color, sub]) => (
            <div key={label} className="card" style={{ padding: 24, textAlign: "center" }}>
              <div style={{ position: "relative", display: "inline-block", marginBottom: 16 }}>
                <svg width="100" height="100" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="40" fill="none" stroke="#F1F5F9" strokeWidth="10"/>
                  <circle cx="50" cy="50" r="40" fill="none" stroke={color} strokeWidth="10" strokeDasharray={`${parseInt(val) * 2.51} 251`} strokeDashoffset="63" strokeLinecap="round" style={{ transition: "stroke-dasharray 1.5s ease" }}/>
                  <text x="50" y="55" textAnchor="middle" fontSize="18" fontWeight="800" fill="#1E293B">{val}</text>
                </svg>
              </div>
              <h3 style={{ fontSize: 14, fontWeight: 700, color: "#1E293B", marginBottom: 4 }}>{label}</h3>
              <p style={{ fontSize: 12, color: "#94A3B8" }}>{sub}</p>
            </div>
          ))}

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

// ═══════════════════════════════ PROFILE PAGE ════════════════════════
const Profile = () => {
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({ name: "Dr. Jane Smith", email: "jane.smith@university.edu", institution: "State University", role: "Research Director", bio: "Specialized in educational psychology and feedback analysis methodologies." });

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="fade-in" style={{ maxWidth: 720 }}>
      <h1 style={{ fontSize: 24, fontWeight: 800, color: "#0F172A", marginBottom: 4 }}>Profile Settings</h1>
      <p style={{ color: "#64748B", fontSize: 14, marginBottom: 28 }}>Manage your account and preferences</p>

      <div className="card" style={{ padding: 28, marginBottom: 20 }}>
        <div style={{ display: "flex", gap: 20, alignItems: "center", marginBottom: 28 }}>
          <div style={{ width: 72, height: 72, borderRadius: "50%", background: "linear-gradient(135deg, #4F46E5, #0D9488)", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontSize: 26, fontWeight: 800 }}>JS</div>
          <div>
            <h2 style={{ fontSize: 18, fontWeight: 800, color: "#0F172A", marginBottom: 2 }}>{form.name}</h2>
            <p style={{ fontSize: 13.5, color: "#64748B" }}>{form.email}</p>
            <span className="badge badge-indigo" style={{ marginTop: 6, display: "inline-flex" }}>Pro Plan</span>
          </div>
          <button className="btn-secondary" style={{ marginLeft: "auto", fontSize: 13 }}>Change Photo</button>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
          {[["Full Name", "name", "text"], ["Email", "email", "email"], ["Institution", "institution", "text"], ["Role", "role", "text"]].map(([label, key, type]) => (
            <div key={key}>
              <label style={{ fontSize: 12.5, fontWeight: 700, color: "#374151", display: "block", marginBottom: 6 }}>{label}</label>
              <input className="input-field" type={type} value={form[key]} onChange={e => setForm({ ...form, [key]: e.target.value })} />
            </div>
          ))}
        </div>
        <div style={{ marginBottom: 20 }}>
          <label style={{ fontSize: 12.5, fontWeight: 700, color: "#374151", display: "block", marginBottom: 6 }}>Bio</label>
          <textarea className="textarea-field" rows={3} value={form.bio} onChange={e => setForm({ ...form, bio: e.target.value })} />
        </div>

        <button className="btn-primary" style={{ padding: "11px 24px" }} onClick={handleSave}>
          {saved ? <span style={{ display: "flex", alignItems: "center", gap: 6 }}><Icon name="check" size={14} color="white" /> Saved!</span> : "Save Changes"}
        </button>
      </div>

      <div className="card" style={{ padding: 24, marginBottom: 20 }}>
        <h3 style={{ fontSize: 14, fontWeight: 700, color: "#1E293B", marginBottom: 16 }}>Usage & Plan</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14, marginBottom: 16 }}>
          {[["Forms Created", "24 / 50", 48], ["Responses", "1,847 / 5,000", 37], ["AI Queries", "142 / 500", 28]].map(([label, val, pct]) => (
            <div key={label} style={{ background: "#F8FAFC", borderRadius: 10, padding: "12px 14px" }}>
              <div style={{ fontSize: 12, color: "#64748B", marginBottom: 4 }}>{label}</div>
              <div style={{ fontSize: 15, fontWeight: 700, color: "#1E293B", marginBottom: 6 }}>{val}</div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${pct}%` }} />
              </div>
            </div>
          ))}
        </div>
        <button className="btn-teal" style={{ fontSize: 13, padding: "9px 18px" }}>Upgrade to Enterprise →</button>
      </div>

      <div className="card" style={{ padding: 24 }}>
        <h3 style={{ fontSize: 14, fontWeight: 700, color: "#1E293B", marginBottom: 16 }}>Notification Preferences</h3>
        {[["New form responses", true], ["Weekly analytics digest", true], ["AI insight alerts", true], ["Product updates", false]].map(([label, val]) => (
          <div key={label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid #F8FAFC" }}>
            <span style={{ fontSize: 13.5, color: "#475569" }}>{label}</span>
            <div style={{ width: 40, height: 22, background: val ? "#4F46E5" : "#CBD5E1", borderRadius: 11, cursor: "pointer", position: "relative", transition: "background 0.2s" }}>
              <div style={{ width: 16, height: 16, background: "white", borderRadius: "50%", position: "absolute", top: 3, left: val ? 21 : 3, transition: "left 0.2s", boxShadow: "0 1px 3px rgba(0,0,0,0.2)" }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ═══════════════════════════════ SETTINGS PAGE ════════════════════════
const Settings = () => (
  <div className="fade-in" style={{ maxWidth: 640 }}>
    <h1 style={{ fontSize: 24, fontWeight: 800, color: "#0F172A", marginBottom: 4 }}>Settings</h1>
    <p style={{ color: "#64748B", fontSize: 14, marginBottom: 28 }}>Configure your workspace preferences</p>
    {[
      { title: "AI Configuration", items: [["Default AI model", "select", ["GPT-4o", "Claude 3.5", "Gemini Pro"]], ["Auto-generate insights", "toggle", true], ["Contradiction sensitivity", "select", ["Low", "Medium", "High"]]] },
      { title: "Form Defaults", items: [["Default question count", "number", 8], ["Show progress bar", "toggle", true], ["Enable mascot chatbot", "toggle", true]] },
      { title: "Data & Privacy", items: [["Anonymize responses", "toggle", false], ["Data retention period", "select", ["30 days", "90 days", "1 year", "Forever"]], ["Export format", "select", ["CSV", "JSON", "Excel"]]] },
    ].map((section) => (
      <div key={section.title} className="card" style={{ padding: 24, marginBottom: 16 }}>
        <h3 style={{ fontSize: 13.5, fontWeight: 700, color: "#1E293B", marginBottom: 14 }}>{section.title}</h3>
        {section.items.map(([label, type, val]) => (
          <div key={label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "1px solid #F8FAFC" }}>
            <span style={{ fontSize: 13.5, color: "#475569" }}>{label}</span>
            {type === "toggle" ? (
              <div style={{ width: 40, height: 22, background: val ? "#4F46E5" : "#CBD5E1", borderRadius: 11, cursor: "pointer", position: "relative" }}>
                <div style={{ width: 16, height: 16, background: "white", borderRadius: "50%", position: "absolute", top: 3, left: val ? 21 : 3, boxShadow: "0 1px 3px rgba(0,0,0,0.2)" }} />
              </div>
            ) : type === "select" ? (
              <select className="input-field" style={{ width: 160, fontSize: 13 }}>
                {val.map(o => <option key={o}>{o}</option>)}
              </select>
            ) : (
              <input className="input-field" type="number" defaultValue={val} style={{ width: 80, fontSize: 13 }} />
            )}
          </div>
        ))}
      </div>
    ))}
    <button className="btn-primary" style={{ padding: "11px 24px" }}>Save Settings</button>
  </div>
);

// ═══════════════════════════════ MAIN APP ════════════════════════════
export default function App() {
  const [page, setPage] = useState("landing");

  const navigate = (p) => setPage(p);

  const renderPage = () => {
    if (page === "landing") return <LandingPage onNavigate={navigate} />;
    if (page === "login") return <AuthPage type="login" onNavigate={navigate} />;
    if (page === "signup") return <AuthPage type="signup" onNavigate={navigate} />;
    if (page === "take-form") return <TakeForm onNavigate={navigate} />;

    const appPages = {
      dashboard: <Dashboard onNavigate={navigate} />,
      "my-forms": <MyForms onNavigate={navigate} />,
      "create-form": <CreateForm onNavigate={navigate} />,
      analytics: <Analytics />,
      profile: <Profile />,
      settings: <Settings />,
    };

    return (
      <AppLayout page={page} onNavigate={navigate}>
        {appPages[page] || <Dashboard onNavigate={navigate} />}
      </AppLayout>
    );
  };

  return (
    <>
      <style>{css}</style>
      {renderPage()}
    </>
  );
}