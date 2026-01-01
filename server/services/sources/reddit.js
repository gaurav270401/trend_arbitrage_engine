import axios from 'axios';

export const fetchReddit = async () => {
  try {
    const TARGET_URL = 'https://www.reddit.com/r/technology/rising.json?limit=25';

    const raw = await axios.get(TARGET_URL, {
      headers: {
        'User-Agent': 'NodeJS:TrendArbitrageScanner:v1.0.0'
      }
    });

    const posts = raw.data?.data?.children || [];

    return posts.map(item => {
      const p = item.data;
      return {
        title: p.title,
        url: `https://www.reddit.com${p.permalink}`,
        source: 'Reddit',
        engagement: (p.ups || 0) + (p.num_comments || 0),
        publishedAt: new Date(p.created_utc * 1000),
        externalId: p.id 
      };
    });
  } catch (err) {
    console.error(`[Reddit Source] Pipeline failed: ${err.message}`);
    return [];
  }
};