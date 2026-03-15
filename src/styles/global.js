export const theme = {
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
     width: calc(100% - 240px);
  box-sizing: border-box;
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

export default css;