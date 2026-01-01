import axios from 'axios';
import * as cheerio from 'cheerio';

export const fetchLobsters = async () => {
  try {
    const { data } = await axios.get('https://lobste.rs/recent');
    const $ = cheerio.load(data);
    const results = [];
    $('.story').each((i, el) => {
      if (i < 20) {
        results.push({
          title: $(el).find('.u-url').text(),
          url: $(el).find('.u-url').attr('href'),
          source: 'Lobsters',
          engagement: parseInt($(el).find('.score').text()) || 0,
          publishedAt: new Date()
        });
      }
    });
    return results;
  } catch (e) { return []; }
};