import * as math from "mathjs";

/**
 * All metrics normalized to 0-100
 */

// 1. MSI -- Mood Stability Index
export const calculateMSI = (moodArray = []) => {
  if (!moodArray.length) return 50;
  const sd = math.std(moodArray);
  const value = 100 - (sd / 9) * 100; // range 1-10 => denom 9
  return clamp(value);
};

// 2. PSI -- Perceived Stress Index (lower stress => higher PSI)
export const calculatePSI = (stressArray = []) => {
  if (!stressArray.length) return 50;
  const avg = math.mean(stressArray);
  const value = 100 - (avg / 10) * 100;
  return clamp(value);
};

// 3. SQS -- Sleep Quality Score
export const calculateSQS = (sleepHoursArray = [], restfulnessArray = []) => {
  if (!sleepHoursArray.length) return 50;
  const avgSleep = math.mean(sleepHoursArray);
  const avgRest = restfulnessArray.length ? math.mean(restfulnessArray) : 5;
  const value = (avgSleep / 8) * (avgRest / 10) * 100;
  return clamp(value);
};

// 4. PAR -- Positive Affect Ratio
// positiveDays = count mood >= 7
export const calculatePAR = (moodArray = []) => {
  if (!moodArray.length) return 50;
  const positive = moodArray.filter((m) => m >= 7).length;
  const value = (positive / moodArray.length) * 100;
  return clamp(value);
};

// 5. ERI -- Emotional Resilience Index
// positiveAfterNegativeDays / negativeDays *100
export const calculateERI = (moodArray = []) => {
  if (!moodArray.length) return 50;
  let negativeIndices = [];
  for (let i = 0; i < moodArray.length; i++) if (moodArray[i] <= 4) negativeIndices.push(i);
  if (!negativeIndices.length) return 100; // no negatives => resilient
  let recovered = 0;
  for (let idx of negativeIndices) {
    if (idx + 1 < moodArray.length && moodArray[idx + 1] >= 6) recovered++;
  }
  const value = (recovered / negativeIndices.length) * 100;
  return clamp(value);
};

// 6. SVS Sentiment Valence Score (-1 to 1) => normalized 0-100
export const calculateSVS = (sentimentArray = []) => {
  if (!sentimentArray.length) return 50;
  const avg = math.mean(sentimentArray);
  const value = ((avg + 1) / 2) * 100;
  return clamp(value);
};

// 7. SSC Stress-Sleep Correlation: compute Pearson r between stress and sleep, return (1 - |r|)*100
export const calculateSSC = (stressArray = [], sleepArray = []) => {
  if (!stressArray.length || !sleepArray.length || stressArray.length !== sleepArray.length) return 50;
  const r = pearsonCorrelation(stressArray, sleepArray);
  const value = (1 - Math.abs(r)) * 100;
  return clamp(value);
};

// 8. MCI Motivation Consistency Index: 100 - (sd/9*100)
export const calculateMCI = (motivationArray = []) => {
  if (!motivationArray.length) return 50;
  const sd = math.std(motivationArray);
  const value = 100 - (sd / 9) * 100;
  return clamp(value);
};

// 9. CPI Cognitive Positivity Index: positive words ratio *100
export const calculateCPI = (positiveWordCounts, totalWordCounts) => {
  if (!totalWordCounts || totalWordCounts === 0) return 50;
  const value = (positiveWordCounts / totalWordCounts) * 100;
  return clamp(value);
};

// 10. RCR Reflection Compliance Rate
export const calculateRCR = (daysLogged, totalDays) => {
  if (!totalDays) return 0;
  const value = (daysLogged / totalDays) * 100;
  return clamp(value);
};

/* helpers */
const clamp = (v) => {
  if (Number.isNaN(v)) return 50;
  if (v < 0) return 0;
  if (v > 100) return 100;
  return Number(v.toFixed(2));
};

// Pearson correlation
const pearsonCorrelation = (a, b) => {
  if (a.length !== b.length || a.length === 0) return 0;
  const n = a.length;
  const meanA = math.mean(a);
  const meanB = math.mean(b);
  let num = 0, denA = 0, denB = 0;
  for (let i = 0; i < n; i++) {
    const da = a[i] - meanA;
    const db = b[i] - meanB;
    num += da * db;
    denA += da * da;
    denB += db * db;
  }
  const denom = Math.sqrt(denA * denB);
  if (denom === 0) return 0;
  return num / denom;
};
