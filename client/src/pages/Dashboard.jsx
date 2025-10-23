import React, { useEffect, useState } from "react";
import { getMetrics } from "../api";
import MetricCard from "../components/MetricCard";
import { LineChart, Line, ResponsiveContainer } from "recharts";

export default function Dashboard(){
  const [metrics, setMetrics] = useState(null);
  useEffect(()=>{
    (async()=>{
      try {
        const res = await getMetrics(null); // userId null for demo
        if (res?.metrics) setMetrics(res.metrics);
      } catch (err) {
        console.error(err);
      }
    })();
  },[]);

  if (!metrics) return <div className="card">No metrics yet — log today!</div>;

  // Simple line data mock for trend visuals using metric values
  const trendData = [
    {name:'-12d', v: metrics.MSI - 8},
    {name:'-9d', v: metrics.MSI - 4},
    {name:'-6d', v: metrics.MSI - 2},
    {name:'-3d', v: metrics.MSI},
    {name:'Today', v: metrics.MSI}
  ];

  const wellnessScore = Number(((metrics.MSI + metrics.PSI + metrics.SQS + metrics.PAR + metrics.ERI + metrics.SVS + metrics.SSC + metrics.MCI + metrics.CPI + metrics.RCR) / 10).toFixed(2));

  return (
    <div>
      <div style={{display:"flex", gap:16, marginBottom:16}}>
        <div style={{flex:1}} className="card">
          <h3>Overall Wellness</h3>
          <div style={{display:"flex", alignItems:"center", justifyContent:"space-between"}}>
            <div>
              <div className="small">Composite Score</div>
              <div className="big-num">{wellnessScore}</div>
            </div>
            <div style={{width:160, height:100}}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trendData}>
                  <Line type="monotone" dataKey="v" stroke="#3b82f6" strokeWidth={3} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
        <div style={{flex:1}} className="card">
          <h3>Snapshot</h3>
          <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:8}}>
            <div className="small">MSI</div><div className="big-num">{metrics.MSI}</div>
            <div className="small">PSI</div><div className="big-num">{metrics.PSI}</div>
            <div className="small">SQS</div><div className="big-num">{metrics.SQS}</div>
            <div className="small">PAR</div><div className="big-num">{metrics.PAR}</div>
          </div>
        </div>
        <div style={{flex:1}} className="card">
          <h3>Cognition</h3>
          <div className="small">SVS</div><div className="big-num">{metrics.SVS}</div>
          <div className="small">CPI</div><div className="big-num">{metrics.CPI}</div>
        </div>
      </div>

      <div className="grid">
        <MetricCard title="Mood Stability Index (MSI)" value={metrics.MSI}>
          <small className="small">Higher = more stable</small>
        </MetricCard>
        <MetricCard title="Perceived Stress Index (PSI)" value={metrics.PSI}>
          <small className="small">Higher = lower stress</small>
        </MetricCard>
        <MetricCard title="Sleep Quality Score (SQS)" value={metrics.SQS}>
          <small className="small">Higher = better restoration</small>
        </MetricCard>
        <MetricCard title="Positive Affect Ratio (PAR)" value={metrics.PAR}>
          <small className="small">Higher = more positive days</small>
        </MetricCard>
        <MetricCard title="Emotional Resilience Index (ERI)" value={metrics.ERI}>
          <small className="small">Higher = quicker recovery</small>
        </MetricCard>
        <MetricCard title="Sentiment Valence Score (SVS)" value={metrics.SVS}>
          <small className="small">Text sentiment</small>
        </MetricCard>
        <MetricCard title="Stress–Sleep Correlation (SSC)" value={metrics.SSC}>
          <small className="small">Lower correlation => better</small>
        </MetricCard>
        <MetricCard title="Motivation Consistency Index (MCI)" value={metrics.MCI}>
          <small className="small">Higher = stable motivation</small>
        </MetricCard>
        <MetricCard title="Cognitive Positivity Index (CPI)" value={metrics.CPI}>
          <small className="small">Positive words ratio</small>
        </MetricCard>
        <MetricCard title="Reflection Compliance Rate (RCR)" value={metrics.RCR}>
          <small className="small">Logging consistency</small>
        </MetricCard>
      </div>
    </div>
  );
}
