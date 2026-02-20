// Aggregator for all content sources
import { fetchHackerNews } from './hn';
import { fetchDevTo } from './devto';

export async function aggregateAllSources(domain, interest) {
  const errors = [];

  // Fetch HN and Dev.to in parallel
  const results = await Promise.allSettled([
    fetchHackerNews(interest),
    fetchDevTo(domain)
  ]);

  const sourceNames = ['hackernews', 'devto'];
  const content = [];
  const sourcesCount = {
    hackernews: 0,
    devto: 0
  };

  results.forEach((result, index) => {
    const sourceName = sourceNames[index];

    if (result.status === 'fulfilled') {
      const items = result.value || [];
      sourcesCount[sourceName] = items.length;
      content.push(...items);
    } else {
      errors.push(`${sourceName}: ${result.reason?.message || 'Unknown error'}`);
    }
  });

  // Shuffle and limit to 20 items
  const shuffled = content.sort(() => Math.random() - 0.5);
  const limited = shuffled.slice(0, 20);

  return {
    content: limited,
    sources: sourcesCount,
    errors,
  };
}
