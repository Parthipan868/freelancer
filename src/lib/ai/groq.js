// Groq REST API client for client-side usage in Vite

const DEFAULT_MODEL = 'llama-3.3-70b-versatile'; // Standard versatile model

export async function callGroq(systemPrompt, userPrompt, options = {}) {
  const apiKey = import.meta.env.VITE_GROQ_API_KEY;
  if (!apiKey) {
    throw new Error('Groq API key (VITE_GROQ_API_KEY) not configured');
  }

  const model = options.model || DEFAULT_MODEL;

  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model,
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: userPrompt }
        ],
        temperature: options.temperature ?? 0.7,
        max_tokens: options.max_tokens ?? 2048,
        response_format: options.json ? { type: 'json_object' } : undefined
      })
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Groq API error: ${error}`);
    }

    const data = await response.json();
    return data.choices[0].message.content;
  } catch (e) {
    console.error('Groq call failed:', e);
    throw e;
  }
}

export async function callGroqStreaming(messages, onChunk) {
  const apiKey = import.meta.env.VITE_GROQ_API_KEY;
  if (!apiKey) {
    throw new Error('Groq API key (VITE_GROQ_API_KEY) not configured');
  }

  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: DEFAULT_MODEL,
        messages,
        stream: true,
        temperature: 0.7
      })
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Groq API error: ${error}`);
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop();

      for (const line of lines) {
        if (line.startsWith('data: ')) {
          const dataStr = line.slice(6).trim();
          if (dataStr === '[DONE]') continue;

          try {
            const data = JSON.parse(dataStr);
            const content = data.choices[0]?.delta?.content;
            if (content) onChunk(content);
          } catch (e) {
            console.error('Error parsing streaming chunk:', e);
          }
        }
      }
    }
  } catch (e) {
    console.error('Groq streaming failed:', e);
    throw e;
  }
}

export function parseGroqJSON(response) {
  let cleaned = response.trim();
  if (cleaned.startsWith('```json')) {
    cleaned = cleaned.slice(7);
  } else if (cleaned.startsWith('```')) {
    cleaned = cleaned.slice(3);
  }
  if (cleaned.endsWith('```')) {
    cleaned = cleaned.slice(0, -3);
  }
  cleaned = cleaned.trim();

  try {
    return JSON.parse(cleaned);
  } catch (error) {
    // Try extracting a JSON object first
    const objStart = cleaned.indexOf('{');
    const objEnd = cleaned.lastIndexOf('}');
    if (objStart !== -1 && objEnd !== -1) {
      try {
        return JSON.parse(cleaned.slice(objStart, objEnd + 1));
      } catch (e) {
        // fall through to array extraction
      }
    }
    // Try extracting a JSON array
    const arrStart = cleaned.indexOf('[');
    const arrEnd = cleaned.lastIndexOf(']');
    if (arrStart !== -1 && arrEnd !== -1) {
      try {
        return JSON.parse(cleaned.slice(arrStart, arrEnd + 1));
      } catch (e) {
        throw new Error('Invalid JSON response from Groq');
      }
    }
    throw new Error('Invalid JSON response from Groq');
  }
}
