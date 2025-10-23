import React, { useState } from "react";
import MoodSelector from "../components/MoodSelector";
import { postLog } from "../api";

export default function AddEntry(){
  // for demo, userId is null (multi-user optional)
  const [mood, setMood] = useState(7);
  const [stress, setStress] = useState(4);
  const [sleep, setSleep] = useState(7);
  const [restfulness, setRestfulness] = useState(7);
  const [motivation, setMotivation] = useState(6);
  const [journal, setJournal] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = async () => {
    setStatus("Saving...");
    try {
      const payload = {
        userId: null,
        date: new Date(),
        mood, stress, sleep, restfulness, motivation, journal
      };
      const res = await postLog(payload);
      console.log(res);
      setStatus("Saved — metrics updated!");
      setTimeout(()=>setStatus(""), 3000);
      window.location.reload(); // quick refresh to show metrics
    } catch (err) {
      console.error(err);
      setStatus("Error saving");
    }
  };

  return (
    <div className="card">
      <h3>Log Today</h3>
      <div className="form-row">
        <MoodSelector value={mood} onChange={setMood} />
      </div>
      <div className="form-row">
        <div style={{flex:1}}>
          <div className="small">Stress (1-10)</div>
          <input type="number" min="1" max="10" value={stress} onChange={(e)=>setStress(Number(e.target.value))} />
        </div>
        <div style={{flex:1}}>
          <div className="small">Sleep (hours)</div>
          <input type="number" min="0" max="24" step="0.5" value={sleep} onChange={(e)=>setSleep(Number(e.target.value))} />
        </div>
      </div>
      <div className="form-row">
        <div style={{flex:1}}>
          <div className="small">Restfulness (1-10)</div>
          <input type="number" min="1" max="10" value={restfulness} onChange={(e)=>setRestfulness(Number(e.target.value))} />
        </div>
        <div style={{flex:1}}>
          <div className="small">Motivation (1-10)</div>
          <input type="number" min="1" max="10" value={motivation} onChange={(e)=>setMotivation(Number(e.target.value))} />
        </div>
      </div>
      <div style={{marginTop:8}}>
        <div className="small">Journal (optional)</div>
        <textarea rows="4" value={journal} onChange={(e)=>setJournal(e.target.value)} />
      </div>
      <div style={{marginTop:8, display:"flex", justifyContent:"space-between", alignItems:"center"}}>
        <button onClick={handleSubmit}>Save Entry</button>
        <div className="small">{status}</div>
      </div>
    </div>
  );
}
