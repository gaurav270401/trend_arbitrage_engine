import mongoose from 'mongoose';

const TrendSchema = new mongoose.Schema({
  title: { type: String, required: true },
  url: { type: String, required: true, unique: true },
  source: String,
  engagement: Number,
  risingScore: Number,
  prevRisingScore: { type: Number, default: 0 },
  acceleration: { type: Number, default: 0 },
  publishedAt: Date,
  lastUpdated: { type: Date, default: Date.now }
});

export default mongoose.model('Trend', TrendSchema);