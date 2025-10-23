import React from "react";
import Dashboard from "./pages/Dashboard";
import AddEntry from "./pages/AddEntry";

export default function App(){
  return (
    <div className="container">
      <div className="header">
        <h1>MindTrack — Mental Health Dashboard</h1>
      </div>
      <div style={{display:"flex", gap:16}}>
        <div style={{flex:1}}>
          <AddEntry />
        </div>
        <div style={{flex:2}}>
          <Dashboard />
        </div>
      </div>
    </div>
  );
}
