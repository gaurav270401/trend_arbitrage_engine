# 🚀 Trend Arbitrage Engine

A sophisticated full-stack intelligence tool designed to identify emerging technical trends. By analyzing **Velocity**, **Acceleration**, and **Cross-Source Consensus**, the engine separates "mainstream noise" from "emerging signals" across developer communities.


## 🧠 The Intelligence Core
The project's "Brain" is a custom scoring engine that goes beyond simple upvote counts. It uses mathematical models to find arbitrage opportunities—topics exploding in niche circles before they hit the mainstream.

### 1. Velocity (Power-Law Decay)
We implement a time-decay formula inspired by the Hacker News ranking algorithm. It ensures that "freshness" is prioritized over raw popularity.
- **Formula:** $Score = \frac{Engagement}{(Age + 0.1)^{1.2}}$
- **Result:** A post with 10 upvotes in 1 hour outranks a post with 100 upvotes from yesterday.

### 2. Cross-Source Validation (The "Echo" Effect)
The engine rewards topics that appear across multiple independent platforms (e.g., appearing on both Reddit and Lobste.rs). 
- **The Boost:** Validated trends receive a **1.8x multiplier**.

### 3. Acceleration (Momentum Tracking)
By comparing the current score with the previous score stored in MongoDB, the engine calculates the **rate of growth**.
- **Visual Signal:** Trends with positive acceleration are flagged with a **"Momentum"** badge in the UI.

---

## 🛠️ Tech Stack
- **Frontend:** React.js (Service-based Architecture)
- **UI Framework:** Bootstrap (Data-dense, clean design)
- **Backend:** Node.js & Express
- **Database:** MongoDB & Mongoose (Stateful trend tracking)
- **Scraping/Ingestion:** Axios & Cheerio

---

## 📂 Project Structure
```text
├── client/
│   ├── src/
│   │   ├── components/      # UI Components (TrendCard)
│   │   ├── services/        # API Abstraction Layer (Axios)
│   │   ├── App.js           # State Management
│   │   └── index.js         # Entry Point
├── server/
│   ├── models/              # Mongoose Schema (Trend Model)
│   ├── routes/              # Express API Routes
│   ├── services/
│   │   ├── scoring.js       # The "Brain" (Math & Logic)
│   │   └── sources/         # Scrapers (HN, Reddit, Lobste.rs)
│   └── index.js             # Server Entry Point
```

## 📡 Data Sources Used

1. **Hacker News (/newstories):** Ingested via the official Firebase API. We target `/newstories` rather than the front page to capture technical signal at the moment of inception, before it is filtered by the mainstream ranking algorithm.
2. **Reddit (/r/technology/rising):** Ingested via the `.json` endpoint. We specifically target the `/rising` filter to identify posts with high initial engagement-to-age ratios.
3. **Lobste.rs (Scraping):** Extracted using **Cheerio**. Lobste.rs serves as our "Leading Indicator" source, providing high-signal technical content that often precedes mainstream tech news by several days.

## ⚠️ Assumptions & Trade-offs

**Pragmatic Scraping:** I used Cheerio for Lobste.rs to fulfill the "non-trivial extraction" requirement while maintaining high performance.

**Refresh Strategy:** I implemented a manual "Scan" button to demonstrate the live-fetching and scoring flow end-to-end.

**Clustering:** I implemented a "keyword-matching" heuristic to detect if the same topic is appearing on multiple platforms.

**UI Design:** In line with requirements, I prioritized data density and functional badges over aesthetic fluff.

## 🚀 Bonus Features Implemented
- **Cross-Source Clustering:** Implemented a heuristic matching engine that detects when a trend "crosses over" between niche (Lobste.rs) and mainstream (Reddit) sources, applying a validation multiplier.
- **Historical Momentum Tracking:** Unlike a stateless scraper, this app uses MongoDB to track the velocity of a trend over time, calculating real-time acceleration.

## 🚀 Installation & Setup
**1. Prerequisites**

  MongoDB installed and running locally or use MongoDB Compass
  
  Node.js (v16 or higher).

  Ensure your .env matches .env.example.

**2. Backend Setup**

    cd server
    npm install
    node index.js
  The server will start on http://localhost:5000.

**3. Frontend Setup**

    cd client
    npm install
    npm start
  The dashboard will open on http://localhost:3000.

## 📈 Key Features
  **Heuristic Ranking:** Uses physics-based decay to keep the feed fresh.
  
  **Source Weighting:** Niche communities (like Lobste.rs) are **weighted 2x** to prioritize high-signal expert opinions.
  
 **Stateful Memory:** MongoDB upsert logic prevents duplicates and enables historical comparison.
  
 **Zero-Fluff UI:** Clean Bootstrap implementation focused on technical data density.
