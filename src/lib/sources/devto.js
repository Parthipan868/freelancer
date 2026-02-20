// Dev.to source fetcher
import { DOMAIN_TO_TAG } from '../ai/ideagen-prompts';

export async function fetchDevTo(domain) {
  try {
    const tag = DOMAIN_TO_TAG[domain] || 'programming';

    const url = new URL('https://dev.to/api/articles');
    url.searchParams.set('tag', tag);
    url.searchParams.set('top', '10');
    url.searchParams.set('per_page', '10');

    const headers = {
      'Accept': 'application/json',
    };

    const response = await fetch(url.toString(), { headers });

    if (!response.ok) {
      console.error('Dev.to API error:', response.status);
      return [];
    }

    const articles = await response.json();

    return articles
      .filter((article) => article.title)
      .map((article) => ({
        title: article.title,
        text: article.description || '',
        url: article.url,
        source: 'devto',
      }));
  } catch (error) {
    console.error('Error fetching from Dev.to:', error);
    return [];
  }
}
