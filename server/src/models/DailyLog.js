import mongoose from "mongoose";

const DailyLogSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: false },
  date: { type: Date, required: true },
  mood: { type: Number, required: true },        // 1-10
  stress: { type: Number, required: true },      // 1-10
  sleep: { type: Number, required: true },       // hours, e.g., 7.5
  restfulness: { type: Number, default: 5 },     // 1-10 subjective
  motivation: { type: Number, default: 5 },      // 1-10
  journal: { type: String, default: "" },
  sentiment: { type: Number, default: 0 }        // -1 to +1
});

export default mongoose.model("DailyLog", DailyLogSchema);
