import React from "react";

export default function MoodSelector({ value, onChange }) {
  return (
    <div className="card">
      <div className="small">Mood (1-10)</div>
      <input type="range" min="1" max="10" value={value} onChange={(e)=>onChange(Number(e.target.value))} />
      <div style={{textAlign:"center", marginTop:8}}><strong>{value}</strong></div>
    </div>
  );
}
