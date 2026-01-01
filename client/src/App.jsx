import React, { useState, useEffect } from 'react';
import { trendService } from './services/trendService';
import TrendCard from './components/TrendCard';

const App = () => {
  const [trends, setTrends] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleData = async (isRefresh = false) => {
    setLoading(true);
    try {
      const data = isRefresh 
        ? await trendService.refreshTrends() 
        : await trendService.getLatestTrends();
      setTrends(data);
    } catch (err) {
      console.error("Data fetch failed");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    handleData();
  }, []);

  return (
    <div className="bg-light min-vh-100">
      <nav className="navbar navbar-dark bg-primary mb-4 shadow-sm">
        <div className="container">
          <span className="navbar-brand fw-bold">Trend Arbitrage Engine</span>
          <button 
            className="btn btn-light fw-bold" 
            onClick={() => handleData(true)}
            disabled={loading}
          >
            {loading ? "Processing..." : "Scan for Trends"}
          </button>
        </div>
      </nav>

      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="mb-4">
              <h3>Live Trend Analysis</h3>
              <p className="text-muted">Detecting technical shifts across niche sources.</p>
            </div>

            {trends.length > 0 ? (
              trends.map(t => <TrendCard key={t.url} trend={t} />)
            ) : (
              <div className="text-center p-5">
                {loading ? <p>Analyzing signals...</p> : <p>No trends currently stored.</p>}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;