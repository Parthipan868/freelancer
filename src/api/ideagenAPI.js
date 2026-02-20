import { callGemini, parseGeminiJSON } from '../lib/ai/gemini';
import { callGroq, callGroqStreaming, parseGroqJSON } from '../lib/ai/groq';
import { aggregateAllSources } from '../lib/sources/aggregator';
import {
  EXTRACT_SYSTEM_PROMPT,
  getExtractUserPrompt,
  BRAINSTORM_SYSTEM_PROMPT,
  getBrainstormUserPrompt,
  ROADMAP_SYSTEM_PROMPT,
  getRoadmapUserPrompt
} from '../lib/ai/ideagen-prompts';

/**
 * Step 1/2: Generates 3 ideas by combining community extraction (Gemini)
 * and AI-driven generation (Groq).
 */
export async function generateIdeas(params) {
  const { domain, projectType, techPreference, interest, skillLevel, timeline } = params;

  // Use domain as fallback when interest is empty (field was removed)
  const searchQuery = interest && interest.trim() ? interest : domain;

  // 1. Fetch from sources (optional, but good for context)
  let aggregated = { content: [] };
  try {
    aggregated = await aggregateAllSources(domain, searchQuery);
  } catch (err) {
    console.warn("Source aggregation failed, proceeding with AI generation only.", err);
  }

  // 2. Track A: Extract from Community Content (Gemini)
  let communityIdeas = [];
  try {
    if (aggregated.content && aggregated.content.length > 0) {
      const geminiPrompt = getExtractUserPrompt(domain, aggregated.content);
      const geminiResponse = await callGemini(EXTRACT_SYSTEM_PROMPT, geminiPrompt);
      communityIdeas = parseGeminiJSON(geminiResponse);
      if (Array.isArray(communityIdeas)) {
        communityIdeas = communityIdeas.map(id => ({ ...id, origin: 'community' }));
      } else {
        communityIdeas = [];
      }
    }
  } catch (e) {
    console.error('Gemini extraction failed:', e);
    communityIdeas = [];
  }

  // 3. Track B: AI-Generated Ideas (Groq)
  const groqSystemPrompt = `You are a creative project idea generator specializing in ${domain} projects.
You MUST return ONLY a valid JSON object with an "ideas" key containing an array of exactly 3 project ideas.
Do NOT include any text outside the JSON. Do NOT use markdown formatting.`;

  const groqUserPrompt = `Generate 3 innovative and DISTINCT project ideas.

## Requirements
- Domain: ${domain}
- Project Type: ${projectType}
- Preferred Tech Stack: ${techPreference}
- Skill Level: ${skillLevel || 'Intermediate'}
- Timeline: ${timeline || '2 Weeks'}

## Rules
1. Each idea must solve a DIFFERENT real-world problem
2. Ideas must be buildable within the specified timeline by a ${skillLevel || 'intermediate'} developer
3. Use the preferred tech stack where possible
4. Be creative and innovative — avoid generic CRUD apps

Return this exact JSON structure:
{
  "ideas": [
    {
      "title": "Short catchy project name",
      "problem": "The specific real-world problem this solves (2-3 sentences)",
      "concept": "How the solution works technically (2-3 sentences)",
      "source_platform": "ai-gen",
      "source_url": "",
      "rough_tech": ["Tech1", "Tech2", "Tech3", "Tech4"],
      "why_interesting": "Why this project stands out and what makes it worth building (1-2 sentences)"
    }
  ]
}`;

  let aiIdeas = [];
  try {
    const groqResponse = await callGroq(groqSystemPrompt, groqUserPrompt, { json: true });
    const parsed = parseGroqJSON(groqResponse);
    // Handle both { ideas: [...] } and direct [...] formats
    const ideasArray = Array.isArray(parsed) ? parsed : (parsed?.ideas || parsed?.projects || []);
    if (Array.isArray(ideasArray) && ideasArray.length > 0) {
      aiIdeas = ideasArray.map(id => ({ ...id, source_platform: 'ai-gen', origin: 'ai-gen' }));
    } else {
      console.warn("Groq returned unexpected format:", parsed);
      aiIdeas = [];
    }
  } catch (e) {
    console.error('Groq generation failed:', e);
    aiIdeas = [];
  }

  // Fallback if both fail
  if (communityIdeas.length === 0 && aiIdeas.length === 0) {
    return [];
  }

  // Prioritize: mix community + AI for variety
  const safeCommunity = Array.isArray(communityIdeas) ? communityIdeas : [];
  const safeAI = Array.isArray(aiIdeas) ? aiIdeas : [];

  // Target: 2 from community (HN/DevTo) + 3 from AI = 5 total
  const selected = [
    ...safeCommunity.slice(0, 2),
    ...safeAI.slice(0, 3)
  ];
  return selected.length > 0 ? selected.slice(0, 5) : [];
}

/**
 * Step 3: Brainstorm chat using Groq Streaming
 */
export async function brainstormChat(message, ideaState, onChunk) {
  const prompt = getBrainstormUserPrompt(ideaState, message);
  const messages = [
    { role: 'system', content: BRAINSTORM_SYSTEM_PROMPT },
    { role: 'user', content: prompt }
  ];

  await callGroqStreaming(messages, onChunk);
}

/**
 * Step 4: Roadmap generation using Groq
 */
export async function generateIdeaGenRoadmap(finalIdea, userProfile) {
  const prompt = getRoadmapUserPrompt(finalIdea, userProfile);
  const response = await callGroq(ROADMAP_SYSTEM_PROMPT, prompt, { json: true });
  const roadmap = parseGroqJSON(response);

  return { roadmap };
}
