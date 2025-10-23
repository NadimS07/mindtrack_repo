import mongoose from "mongoose";

const MetricSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: false },
  rangeStart: Date,
  rangeEnd: Date,
  MSI: Number,
  PSI: Number,
  SQS: Number,
  PAR: Number,
  ERI: Number,
  SVS: Number,
  SSC: Number,
  MCI: Number,
  CPI: Number,
  RCR: Number,
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Metric", MetricSchema);
