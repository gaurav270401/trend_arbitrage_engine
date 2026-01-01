import express from 'express';
import Trend from '../models/Trend.js';
import { fetchHN } from '../services/sources/hackernews.js';
import { fetchReddit } from '../services/sources/reddit.js';
import { fetchLobsters } from '../services/sources/lobsters.js';
import { calculateRisingScore, calculateAcceleration } from '../services/scoring.js';

const router = express.Router();

router.get('/refresh', async (req, res) => {
  try {
    // 1. Ingest from 3 sources
    const [hn, reddit, lob] = await Promise.all([fetchHN(), fetchReddit(), fetchLobsters()]);
    const rawData = [...hn, ...reddit, ...lob];

    // 2. Process each item
    for (const item of rawData) {
      const currentScore = calculateRisingScore(item, rawData);
      
      const existing = await Trend.findOne({ url: item.url });

      if (existing) {
        // 3. Calculate ACCELERATION (Momentum)
        const accel = calculateAcceleration(currentScore, existing.risingScore);

        await Trend.updateOne({ url: item.url }, {
          $set: { 
            prevRisingScore: existing.risingScore,
            risingScore: currentScore,
            acceleration: accel,
            engagement: item.engagement,
            lastUpdated: new Date()
          }
        });
      } else {
        await Trend.create({ ...item, risingScore: currentScore });
      }
    }

    const updated = await Trend.find().sort({ risingScore: -1 }).limit(50);
    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to sync trends" });
  }
});

export default router;