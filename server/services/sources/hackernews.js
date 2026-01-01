import axios from 'axios';

export const fetchHN = async () => {
  try {
    const { data: latestIds } = await axios.get('https://hacker-news.firebaseio.com/v0/newstories.json');
    
    const top20Ids = latestIds.slice(0, 20);

    const storyPromises = top20Ids.map(id => 
      axios.get(`https://hacker-news.firebaseio.com/v0/item/${id}.json`)
    );
    
    const responses = await Promise.all(storyPromises);

    return responses.map(res => ({
      title: res.data.title,
      url: res.data.url || `https://news.ycombinator.com/item?id=${res.data.id}`,
      source: 'Hacker News',
      engagement: (res.data.score || 0) + (res.data.descendants || 0),
      publishedAt: new Date(res.data.time * 1000),
      externalId: res.data.id.toString()
    }));
  } catch (error) {
    console.error("HN Fetch Error:", error.message);
    return [];
  }
};