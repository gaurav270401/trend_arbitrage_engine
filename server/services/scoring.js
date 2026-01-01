/**
 * THE TREND DETECTION ENGINE
 */

export const calculateRisingScore = (item, allRecentTrends = []) => {
  const now = new Date();
  const publishedAt = new Date(item.publishedAt);
  
  // A. VELOCITY: Engagement over Time
  const ageInHours = (now - publishedAt) / 3600000 + 0.1;
  let score = item.engagement / Math.pow(ageInHours, 1.2);

  // B. SOURCE WEIGHTING
  if (item.source === 'Lobsters') score *= 2.0; 
  if (item.source === 'Hacker News') score *= 1.5;

  // C. CROSS-SOURCE VALIDATION
  const currentWords = item.title.toLowerCase().split(/\s+/);
  
  const hasCrossSourceMatch = allRecentTrends.some(other => {
    if (other.source === item.source) return false;
    const otherWords = other.title.toLowerCase();
    return currentWords.some(word => word.length > 3 && otherWords.includes(word));
  });

  if (hasCrossSourceMatch) {
    score *= 1.8; 
  }

  return parseFloat(score.toFixed(2));
};

//D. Calculte Acceleration
export const calculateAcceleration = (currentScore, previousScore) => {
  if (!previousScore || previousScore === 0) return 0;
  return parseFloat(((currentScore - previousScore) / previousScore).toFixed(2));
};