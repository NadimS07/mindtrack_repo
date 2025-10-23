import React from "react";
export default function MetricCard({ title, value, children }) {
  return (
    <div className="card">
      <div className="small">{title}</div>
      <div style={{display:"flex", alignItems:"center", justifyContent:"space-between", marginTop:8}}>
        <div className="big-num">{value ?? "-"}</div>
      </div>
      <div style={{marginTop:8}}>{children}</div>
    </div>
  );
}
