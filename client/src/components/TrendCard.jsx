import React from 'react';

const TrendCard = ({ trend }) => {
  const growthPercent = (trend.acceleration * 100).toFixed(0);
  const hasMomentum = trend.acceleration > 0;

  return (
    <div className="card mb-3 shadow-sm border-start border-4 border-primary">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center mb-2">
          <h5 className="card-title mb-0 fw-bold">{trend.title}</h5>
          <span className="badge bg-dark">
            Score: {trend.risingScore.toFixed(1)}
          </span>
        </div>

        <div className="mb-3">
          <span className={`badge me-2 ${
            trend.source === 'Reddit' ? 'bg-danger' : 
            trend.source === 'Hacker News' ? 'bg-warning text-dark' : 'bg-info'
          }`}>
            {trend.source}
          </span>

          {hasMomentum && (
            <span className="badge bg-success">
              +{growthPercent}% Momentum
            </span>
          )}
        </div>

        <div className="d-flex justify-content-between align-items-center border-top pt-2">
          <small className="text-muted">
            Source Time: {new Date(trend.publishedAt).toLocaleTimeString()}
          </small>
          <a 
            href={trend.url} 
            target="_blank" 
            rel="noreferrer" 
            className="btn btn-sm btn-outline-primary"
          >
            Open Original
          </a>
        </div>
      </div>
    </div>
  );
};

export default TrendCard;