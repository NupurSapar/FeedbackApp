import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Icon from "../components/Icon";
import css from "../styles/global";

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

export default Settings;