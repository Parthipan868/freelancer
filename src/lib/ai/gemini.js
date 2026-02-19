// Gemini API client for client-side usage in Vite

const DEFAULT_MODELS = [
    'gemini-1.5-flash',
    'gemini-1.5-pro',
    'gemini-1.5-flash-8b',
    'gemini-1.0-pro',
];

let cachedModels = null;

function normalizeModelName(model) {
    return model.replace(/^models\//, '').trim();
}

async function fetchAvailableModels(apiKey) {
    if (cachedModels) return cachedModels;

    const endpoints = [
        `https://generativelanguage.googleapis.com/v1/models?key=${apiKey}`,
        `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`,
    ];

    for (const url of endpoints) {
        try {
            const response = await fetch(url);
            if (!response.ok) continue;

            const data = await response.json();
            const models = Array.isArray(data.models) ? data.models : [];
            const supported = models
                .filter((model) =>
                    Array.isArray(model.supportedGenerationMethods)
                        ? model.supportedGenerationMethods.includes('generateContent')
                        : false
                )
                .map((model) => (model.name ? normalizeModelName(model.name) : ''))
                .filter(Boolean);

            if (supported.length > 0) {
                cachedModels = supported;
                return supported;
            }
        } catch (e) {
            console.error('Error fetching models:', e);
        }
    }

    cachedModels = [];
    return [];
}

export async function callGemini(systemPrompt, userPrompt) {
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
    if (!apiKey) {
        throw new Error('Gemini API key (VITE_GEMINI_API_KEY) not configured');
    }

    const availableModels = await fetchAvailableModels(apiKey);
    const modelsToTry = Array.from(
        new Set(
            [...availableModels, ...DEFAULT_MODELS]
                .filter(Boolean)
                .map((model) => normalizeModelName(String(model)))
        )
    );
    let lastError = '';

    for (const model of modelsToTry) {
        try {
            const response = await fetch(
                `https://generativelanguage.googleapis.com/v1/models/${model}:generateContent?key=${apiKey}`,
                {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        contents: [
                            {
                                role: 'user',
                                parts: [{ text: `${systemPrompt}\n\n${userPrompt}` }],
                            },
                        ],
                        generationConfig: {
                            temperature: 0.4,
                            maxOutputTokens: 8192,
                        },
                    }),
                }
            );

            if (!response.ok) {
                lastError = await response.text();
                if (response.status === 404) continue;
                throw new Error(`Gemini API error (${model}): ${lastError}`);
            }

            const data = await response.json();
            const text = data.candidates?.[0]?.content?.parts?.[0]?.text;

            if (!text) continue;

            return text;
        } catch (e) {
            lastError = e.message;
            if (e.message.includes('404')) continue;
            throw e;
        }
    }

    throw new Error(`Gemini API error: ${lastError}`);
}

export function parseGeminiJSON(response) {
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
        const extracted = extractFirstJSONObject(cleaned);
        if (extracted) return JSON.parse(extracted);
        throw new Error('Invalid JSON response from Gemini');
    }
}

function extractFirstJSONObject(text) {
    const start = text.indexOf('{');
    if (start === -1) return null;
    let depth = 0;
    for (let i = start; i < text.length; i += 1) {
        const char = text[i];
        if (char === '{') depth += 1;
        if (char === '}') depth -= 1;
        if (depth === 0) return text.slice(start, i + 1);
    }
    return null;
}
