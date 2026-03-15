import { useState, useEffect } from "react";
import Icon from "../components/Icon";
import css from "../styles/global";
import { QRCodeCanvas } from "qrcode.react";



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
const [showPublish, setShowPublish] = useState(false);
const [showSettings, setShowSettings] = useState(false);
const [showQuestionList, setShowQuestionList] = useState(true);  
const [settings, setSettings] = useState({
  anonymous: true,
  progressBar: true,
  randomize: false,
  enthusiasm: true
});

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
    const deleteQuestion = (id) => {
  const updated = questions.filter(q => q.id !== id);
  setQuestions(updated);

  if (selected === id && updated.length) {
    setSelected(updated[0].id);
  }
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
    const publishForm = () => {
  const savedForms = JSON.parse(localStorage.getItem("forms") || "{}");

  savedForms[formId] = {
    title: formTitle,
    questions: questions
  };

  localStorage.setItem("forms", JSON.stringify(savedForms));

  setShowPublish(true);
};
  
    const selectedQ = questions.find(q => q.id === selected);
    const updateSelected = (updates) => {
      setQuestions(questions.map(q => q.id === selected ? { ...q, ...updates } : q));
    };
  const [formId] = useState(() => Date.now());
const shareLink = `${window.location.origin}/take-form/${formId}`;
    return (
      <div className="fade-in">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <div>
            <h1 style={{ fontSize: 24, fontWeight: 800, color: "#0F172A", marginBottom: 4 }}>Form Builder</h1>
            <p style={{ color: "#64748B", fontSize: 14 }}>{questions.length} questions · Auto-saved</p>
          </div>
          <div style={{ display: "flex", gap: 10 }}>

<button
className="btn-secondary"
onClick={() => setShowQuestionList(!showQuestionList)}
>
<span style={{ display: "flex", alignItems: "center", gap: 6 }}>
<span style={{ fontSize: 14 }}>📋</span> Questions
</span>
</button>

<button
className="btn-secondary"
onClick={() => onNavigate(`take-form/${formId}`)}
>
<span style={{ display: "flex", alignItems: "center", gap: 6 }}>
<Icon name="eye" size={14} /> Preview
</span>
</button>

<button className="btn-teal" onClick={() => setShowAiPanel(true)}>
<span style={{ display: "flex", alignItems: "center", gap: 6 }}>
<Icon name="brain" size={14} color="white" /> AI Generate
</span>
</button>

<button className="btn-secondary" onClick={() => setShowSettings(true)}>
<span style={{ display: "flex", alignItems: "center", gap: 6 }}>
<Icon name="settings" size={14} /> Settings
</span>
</button>

<button className="btn-primary" onClick={publishForm}>
<span style={{ display: "flex", alignItems: "center", gap: 6 }}>
<Icon name="share" size={14} color="white" /> Publish
</span>
</button>

</div>
        </div>
  <div style={{ 
maxWidth: 720, 
margin: "0 auto 20px auto" 
}}>

<input
className="input-field"
value={formTitle}
onChange={e => setFormTitle(e.target.value)}
style={{
fontSize:20,
fontWeight:800,
textAlign:"center",
width:"100%",
padding:"14px"
}}
/>

</div>
        <div style={{ display: "grid", gridTemplateColumns: showQuestionList ? "340px 1fr" : "1fr", gap: 16, height: "calc(100vh - 180px)" }}>
          {/* Question List */}
{showQuestionList && (
  <div className="card" style={{ padding: 16, overflow: "auto" }}>

    <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 14 }}>
      {questions.map((q, i) => (
        <div
          key={q.id}
          className={`form-question-card ${selected === q.id ? "selected" : ""}`}
          style={{ padding: "10px 12px", cursor: "pointer" }}
          onClick={() => setSelected(q.id)}
        >

          <div style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>

            <span
              style={{
                background: "#F1F5F9",
                color: "#64748B",
                borderRadius: "50%",
                width: 22,
                height: 22,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 11,
                fontWeight: 700,
                flexShrink: 0,
                marginTop: 1
              }}
            >
              {i + 1}
            </span>

            <div style={{ flex: 1, minWidth: 0 }}>

              <p
                style={{
                  fontSize: 12.5,
                  color: "#334155",
                  lineHeight: 1.4,
                  overflow: "hidden",
                  display: "-webkit-box",
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: "vertical"
                }}
              >
                {q.text}
              </p>

              <div style={{ display: "flex", gap: 4, marginTop: 4, flexWrap: "wrap" }}>

                <span
                  className="badge badge-indigo"
                  style={{ fontSize: 10, padding: "1px 6px" }}
                >
                  {q.type}
                </span>

                {q.tag === "ai-gen" && (
                  <span
                    className="badge badge-teal"
                    style={{ fontSize: 10, padding: "1px 6px" }}
                  >
                    AI
                  </span>
                )}

                {q.contradictsWith && (
                  <span
                    className="badge badge-red"
                    style={{ fontSize: 10, padding: "1px 6px" }}
                  >
                    Contradicts Q{questions.findIndex(x => x.id === q.contradictsWith) + 1}
                  </span>
                )}

              </div>
            </div>

            {/* Delete button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                deleteQuestion(q.id);
              }}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "#94A3B8",
                padding: 4
              }}
            >
              <Icon name="trash" size={14} />
            </button>

          </div>
        </div>
      ))}
    </div>

    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
      {questionTypes.map(t => (
        <button
          key={t.key}
          className="btn-secondary"
          style={{
            padding: "8px 6px",
            fontSize: 11.5,
            textAlign: "center"
          }}
          onClick={() => addQuestion(t.key)}
        >
          {t.icon} {t.label}
        </button>
      ))}
    </div>

  </div>
)}
  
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
                    {/* Add Question Buttons */}

<div
style={{
marginTop: 24,
paddingTop: 18,
borderTop: "1px solid #E2E8F0",
display: "flex",
justifyContent: "center",
gap: 10,
flexWrap: "wrap"
}}
>

{questionTypes.map(t => (

<button
key={t.key}
className="btn-secondary"
style={{
padding:"8px 14px",
fontSize:13
}}
onClick={() => addQuestion(t.key)}
>

{t.icon} Add {t.label}

</button>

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
          
        </div>
  
        {/* AI Modal */}
{showAiPanel && (
  <div className="modal-overlay" onClick={() => setShowAiPanel(false)}>
    <div className="modal-card" onClick={e => e.stopPropagation()} style={{ position: "relative" }}>
<button
  onClick={() => setShowAiPanel(false)}
  style={{
    position: "absolute",
    top: 12,
    right: 12,
    background: "none",
    border: "none",
    cursor: "pointer",
    color: "#94A3B8"
  }}
>
  <Icon name="x" size={18} />
</button>

      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
        <div style={{ width: 40, height: 40, background: "linear-gradient(135deg, #4F46E5, #0D9488)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icon name="brain" size={22} color="white" />
        </div>

        <div>
          <h3 style={{ fontSize: 16, fontWeight: 800, color: "#0F172A" }}>
            AI Question Generator
          </h3>
          <p style={{ fontSize: 12.5, color: "#64748B" }}>
            Describe your feedback goal and AI will create smart questions
          </p>
        </div>
      </div>

      <textarea
        className="textarea-field"
        rows={4}
        placeholder="e.g. 'employee satisfaction with remote work tools', 'customer experience after product launch', 'student feedback on online course quality'..."
        value={aiPrompt}
        onChange={e => setAiPrompt(e.target.value)}
        style={{ marginBottom: 16 }}
      />

      <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
        {["Employee satisfaction", "Product feedback", "Course evaluation", "Event experience"].map(s => (
          <span
            key={s}
            className="badge badge-indigo"
            style={{ cursor: "pointer", padding: "4px 10px" }}
            onClick={() => setAiPrompt(s)}
          >
            {s}
          </span>
        ))}
      </div>

      <div style={{ display: "flex", gap: 10 }}>
        <button
          className="btn-secondary"
          style={{ flex: 1 }}
          onClick={() => setShowAiPanel(false)}
        >
          Cancel
        </button>

        <button
          className="btn-primary"
          style={{ flex: 2 }}
          onClick={generateAI}
          disabled={aiLoading}
        >
          {aiLoading ? (
            <span className="loading-dots"><span/><span/><span/></span>
          ) : (
            <span style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
              <Icon name="sparkles" size={14} color="white" />
              Generate Questions
            </span>
          )}
        </button>
      </div>
    </div>
  </div>
)}

{showSettings && (
<div className="modal-overlay" onClick={() => setShowSettings(false)}>
<div className="modal-card" onClick={e => e.stopPropagation()} style={{ position: "relative" }}>
<button
  onClick={() => setShowSettings(false)}
  style={{
    position: "absolute",
    top: 12,
    right: 12,
    background: "none",
    border: "none",
    cursor: "pointer",
    color: "#94A3B8"
  }}
>
  <Icon name="x" size={18} />
</button>


<h3 style={{
fontSize:16,
fontWeight:800,
marginBottom:16
}}>
Form Settings
</h3>

{[
["Allow anonymous responses", "anonymous"],
["Show progress bar", "progressBar"],
["Randomize questions", "randomize"],
["Show enthusiasm meter", "enthusiasm"]
].map(([label,key]) => (

<div
key={label}
style={{
display:"flex",
justifyContent:"space-between",
padding:"10px 0"
}}
>

<span style={{fontSize:13}}>{label}</span>
<div
onClick={() =>
  setSettings({
    ...settings,
    [key]: !settings[key]
  })
}
style={{
  width: 36,
  height: 20,
  background: settings[key] ? "#4F46E5" : "#CBD5E1",
  borderRadius: 10,
  position: "relative",
  cursor: "pointer",
  transition: "all 0.2s"
}}
>

<div
style={{
  width: 16,
  height: 16,
  background: "white",
  borderRadius: "50%",
  position: "absolute",
  top: 2,
  left: settings[key] ? 18 : 2,
  transition: "all 0.2s"
}}
/>

</div>


</div>

))}

<button
className="btn-primary"
style={{marginTop:16,width:"100%"}}
onClick={()=>setShowSettings(false)}
>
Done
</button>

</div>
</div>
)}

{/* Publish Modal */}
{showPublish && (
  <div className="modal-overlay" onClick={() => setShowPublish(false)}>
    <div className="modal-card" onClick={e => e.stopPropagation()} style={{ position: "relative" }}>
<button
  onClick={() => setShowPublish(false)}
  style={{
    position: "absolute",
    top: 12,
    right: 12,
    background: "none",
    border: "none",
    cursor: "pointer",
    color: "#94A3B8"
  }}
>
  <Icon name="x" size={18} />
</button>


      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
        <div
          style={{
            width: 40,
            height: 40,
            background: "linear-gradient(135deg, #10B981, #059669)",
            borderRadius: 12,
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}
        >
          <Icon name="check" size={22} color="white" />
        </div>

        <div>
          <h3 style={{ fontSize: 16, fontWeight: 800, color: "#0F172A" }}>
            Form Published!
          </h3>
          <p style={{ fontSize: 12.5, color: "#64748B" }}>
            Your form is now live. Share the link below.
          </p>
        </div>
      </div>

      <div style={{ marginBottom: 16, textAlign: "center" }}>

  <QRCodeCanvas
    value={shareLink}
    size={140}
    bgColor="#ffffff"
    fgColor="#0F172A"
    level="H"
    includeMargin={true}
  />

  <input
    className="input-field"
    value={shareLink}
    readOnly
    style={{ marginTop: 14 }}
  />

  <p style={{ fontSize: 12, color: "#94A3B8", marginTop: 6 }}>
    Scan the QR code or share the link.
  </p>

</div>

      <div style={{ display: "flex", gap: 10 }}>
        <button
          className="btn-secondary"
          style={{ flex: 1 }}
          onClick={() => navigator.clipboard.writeText(shareLink)}
        >
          Copy Link
        </button>

        <button
          className="btn-primary"
          style={{ flex: 1 }}
          onClick={() => setShowPublish(false)}
        >
          Done
        </button>
      </div>

    </div>
  </div>
)}
      </div>
    );
  };

export default CreateForm;