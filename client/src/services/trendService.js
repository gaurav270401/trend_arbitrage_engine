import api from './api';

export const trendService = {
  // Get existing trends from DB
  getLatestTrends: async () => {
    const response = await api.get('/trends');
    return response.data;
  },

  // Trigger scraper and scoring logic
  refreshTrends: async () => {
    const response = await api.get('/trends/refresh');
    return response.data;
  }
};