import DailyLog from "../models/DailyLog.js";
import Metric from "../models/Metric.js";
import {
  analyzeSentiment
} from "../utils/sentimentAnalysis.js";
import {
  calculateMSI, calculatePSI, calculateSQS, calculatePAR,
  calculateERI, calculateSVS, calculateSSC, calculateMCI,
  calculateCPI, calculateRCR
} from "../utils/metricFormulas.js";

// POST /api/logs  - create daily log and compute metrics for past N days
export const addLog = async (req, res) => {
  try {
    const {
      userId,
      date,
      mood,
      stress,
      sleep,
      restfulness,
      motivation,
      journal
    } = req.body;

    const sentiment = analyzeSentiment(journal || "");

    const newLog = new DailyLog({
      userId: userId || null,
      date: date ? new Date(date) : new Date(),
      mood, stress, sleep, restfulness, motivation,
      journal, sentiment
    });

    await newLog.save();

    // compute metrics for last 14 days (or available)
    const endDate = new Date(newLog.date);
    const startDate = new Date(endDate);
    startDate.setDate(endDate.getDate() - 13);

    const logs = await DailyLog.find({
      userId: userId || null,
      date: { $gte: startDate, $lte: endDate }
    }).sort({ date: 1 });

    // arrays for formulas
    const moodArr = logs.map(l => l.mood);
    const stressArr = logs.map(l => l.stress);
    const sleepArr = logs.map(l => l.sleep);
    const restArr = logs.map(l => l.restfulness || 5);
    const motArr = logs.map(l => l.motivation || 5);
    const sentArr = logs.map(l => l.sentiment || 0);

    // CPI: naive positive word count using small lexicon
    const positiveLexicon = ["grateful","happy","hope","good","great","positive","calm","relaxed","productive","thankful"];
    let totalWords = 0, positiveWords = 0;
    for (const l of logs) {
      if (l.journal) {
        const tokens = l.journal.toLowerCase().split(/\W+/).filter(Boolean);
        totalWords += tokens.length;
        for (const t of tokens) if (positiveLexicon.includes(t)) positiveWords++;
      }
    }

    const daysLogged = logs.length;
    const totalDays = 14;

    const metrics = {
      userId: userId || null,
      rangeStart: startDate,
      rangeEnd: endDate,
      MSI: calculateMSI(moodArr),
      PSI: calculatePSI(stressArr),
      SQS: calculateSQS(sleepArr, restArr),
      PAR: calculatePAR(moodArr),
      ERI: calculateERI(moodArr),
      SVS: calculateSVS(sentArr),
      SSC: calculateSSC(stressArr, sleepArr),
      MCI: calculateMCI(motArr),
      CPI: calculateCPI(positiveWords, totalWords),
      RCR: calculateRCR(daysLogged, totalDays)
    };

    const metricDoc = new Metric(metrics);
    await metricDoc.save();

    res.status(201).json({ log: newLog, metrics });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

// GET /api/logs/metrics/:userId
export const getMetrics = async (req, res) => {
  try {
    const { userId } = req.params;
    // fetch latest metric doc for user
    const metric = await Metric.findOne({ userId: userId || null }).sort({ createdAt: -1 });
    if (!metric) return res.json({ message: "No metrics yet", metrics: null });
    res.json({ metrics: metric });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

// GET /api/logs/userlogs/:userId
export const getUserLogs = async (req, res) => {
  try {
    const { userId } = req.params;
    const logs = await DailyLog.find({ userId: userId || null }).sort({ date: -1 }).limit(100);
    res.json({ logs });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};
