// Hacker News source fetcher using Algolia API

export async function fetchHackerNews(interest) {
  try {
    const url = new URL('https://hn.algolia.com/api/v1/search');
    url.searchParams.set('query', interest);
    url.searchParams.set('tags', '(ask_hn,show_hn)');
    url.searchParams.set('hitsPerPage', '10');

    const response = await fetch(url.toString());

    if (!response.ok) {
      console.error('HN API error:', response.status);
      return [];
    }

    const data = await response.json();

    return data.hits
      .filter((hit) => hit.title && (hit.story_text || hit.url))
      .map((hit) => ({
        title: hit.title,
        text: hit.story_text || '',
        url: hit.url || `https://news.ycombinator.com/item?id=${hit.objectID}`,
        source: 'hackernews',
      }));
  } catch (error) {
    console.error('Error fetching from Hacker News:', error);
    return [];
  }
}
