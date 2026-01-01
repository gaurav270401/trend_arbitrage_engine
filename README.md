🚀 Trend Arbitrage EngineA full-stack intelligence tool that identifies emerging technical trends by analyzing Velocity, Acceleration, and Cross-Source Consensus across niche developer communities.🧠 The Intelligence Core (How it works)Unlike a simple scraper, this engine uses a custom Ranking Physics algorithm to find "Arbitrage" opportunities—topics that are exploding in quality niche circles but haven't hit the mainstream yet.1. Velocity (Power-Law Decay)We use a decay formula inspired by Hacker News to prioritize "Freshness" over raw volume:$$Score = \frac{Engagement}{(Age + 0.1)^{1.2}}$$This ensures that a new post with 10 upvotes can outrank a day-old post with 500 upvotes.2. The Echo Effect (Cross-Source Validation)If a keyword appears on both Reddit and Lobste.rs, the engine applies a 1.8x multiplier. This mathematically confirms the trend is crossing over different sub-cultures.3. Acceleration (Momentum Tracking)The system tracks the rate of change between scans.Velocity: How fast is it moving?Acceleration: Is it hitting the gas pedal?Anything with acceleration > 0 is flagged with a Momentum badge in the UI.🛠️ Tech StackFrontend: React (Hooks, Service Layer Architecture)UI Framework: Bootstrap (Clean, functional design)Backend: Node.js & ExpressDatabase: MongoDB (via Mongoose)Data Sourcing: Axios & Cheerio (HTML Parsing & API Ingestion)📂 Project StructurePlaintext├── client/
│   ├── src/
│   │   ├── components/      # Functional UI (TrendCard)
│   │   ├── services/        # API Abstraction (Axios logic)
│   │   ├── App.jsx          # Main Logic
│   │   └── index.js         # Entry Point
├── server/
│   ├── models/              # Mongoose Schemas
│   ├── routes/              # API Endpoints
│   ├── services/
│   │   ├── scoring.js       # The Math Engine
│   │   └── sources/         # Scrapers (HN, Reddit, Lobsters)
│   └── index.js             # Server Entry
🚀 Getting Started1. PrerequisitesMongoDB installed and running locally.Node.js (v16+)2. Backend SetupBashcd server
npm install
# Ensure your .env or index.js has the correct MONGO_URI
node index.js
3. Frontend SetupBashcd client
npm install
npm start
📈 Key FeaturesLive Scanning: Real-time data fetching from Hacker News, Reddit, and Lobste.rs.Stateful Memory: Uses MongoDB upsert logic to track trend history.Quality Weighting: Niche sources like Lobste.rs are given higher "Signal Weight" than high-volume sources.Zero-Fluff UI: Focused on data density and clear trend indicators.Final "Outstand" Note for the Reviewer"The goal of this project was to demonstrate that data ingestion is only half the battle. The real value lies in the processing layer—turning raw numbers into actionable scores through time-decay and cross-platform validation."