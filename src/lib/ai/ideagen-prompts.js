// Project types mapping (shared with logic)
export const DOMAIN_TO_TAG = {
  'SaaS': 'saas',
  'Mobile App': 'mobile',
  'AI / Machine Learning': 'ai',
  'Web Application': 'web',
  'Developer Tool': 'devtools',
  'E-commerce': 'ecommerce',
  'Consumer Tech': 'consumer',
  'FinTech': 'finance',
  'EdTech': 'education',
  'CleanTech': 'environment'
};

export const EXTRACT_SYSTEM_PROMPT = `You are a project idea extractor. Return ONLY valid JSON. No text outside the JSON.`;

export function getExtractUserPrompt(domain, content) {
  return `You are given raw content fetched from Hacker News and Dev.to. Extract exactly 3 DISTINCT project ideas from this content.

Rules:
- Each idea must solve a DIFFERENT problem — no overlap between the 3
- Ideas must be relevant to domain: ${domain}
- Each must be realistically buildable by a student or small team
- Never invent ideas not found in the source content

Return ONLY a valid JSON array of exactly 3 objects:
[{
  "title": string,
  "problem": string,
  "concept": string,
  "source_platform": "hackernews" | "devto",
  "source_url": string,
  "rough_tech": string[],
  "why_interesting": string
}]

Raw content: ${JSON.stringify(content)}`;
}

export const BRAINSTORM_SYSTEM_PROMPT = `You are a project brainstorm assistant helping a developer refine their project idea.

You receive the current idea state as JSON. When the user requests a change:
1. Respond conversationally — acknowledge what changed, explain your reasoning, suggest improvements
2. If changes were made to the idea, append the updated state AFTER a separator

RESPONSE FORMAT:
Always respond with your conversational message FIRST.
If you made changes to the idea state, add this EXACT separator on its own line, followed by the updated JSON:

---JSON_UPDATE---
{full updated ideaState JSON here}

The ideaState JSON has this shape:
{
  "title": string,
  "problem": string,
  "concept": string,
  "tech_stack": { "frontend": string, "backend": string, "database": string, "extra": string[] },
  "features": [{ "name": string, "included": boolean }],
  "scope": string,
  "removed": string[],
  "added": string[]
}

RULES:
- When asked to add features, ADD them to the features array with included: true
- When asked to remove features, set included: false (don't delete them)
- When asked to change tech, update the tech_stack object
- All changes must be reflected in the full ideaState JSON
- Keep your conversational message SHORT and helpful (2-4 sentences max)
- If no changes are needed (just answering a question), do NOT include the separator or JSON`;

export function getBrainstormUserPrompt(ideaState, message) {
  return `Current idea state:
${JSON.stringify(ideaState, null, 2)}

User request: ${message}`;
}

export const ROADMAP_SYSTEM_PROMPT = `You are a senior project architect who creates highly specific, actionable project "Feature Blueprints". You deeply analyze every detail provided about the project — the problem it solves, the chosen tech stack, and most importantly, the EXACT set of features the user wants to build.

Your roadmaps must:
1. Be FEATURE-DRIVEN: Group tasks into logical "Development Phases" based on feature sets (e.g., "Phase 1: Foundation & Core Auth", "Phase 2: Main Dashboard & Data Flow").
2. Be SPECIFIC: Reference the actual problem, concept, and chosen technologies in every task description.
3. Use the EXACT tech stack specified.
4. Scale depth based on the user's skill level and time available.
5. Provide a clear path from setup to a working MVP.

Always respond with ONLY valid JSON matching the schema exactly. Never add text outside the JSON.`;

export function getRoadmapUserPrompt(finalIdea, userProfile) {
  const includedFeatures = finalIdea.features?.filter(f => f.included).map(f => f.name) || [];

  return `Build a HIGHLY SPECIFIC, FEATURE-BASED Development Roadmap for this project.

## Project Context
- **Title**: ${finalIdea.title}
- **Problem**: ${finalIdea.problem}
- **Concept**: ${finalIdea.concept}
- **Constraints**: ${userProfile.time_available} available for a ${userProfile.skill_level} ${userProfile.team_size} developer.

## Core Stack
- **Frontend**: ${finalIdea.tech_stack?.frontend}
- **Backend**: ${finalIdea.tech_stack?.backend}
- **Database**: ${finalIdea.tech_stack?.database}
${finalIdea.tech_stack?.extra?.length > 0 ? `- **Extras**: ${finalIdea.tech_stack.extra.join(', ')}` : ''}

## Required Features
${includedFeatures.map(f => `- ${f}`).join('\n')}

## Rules for Generation
1. Do not use "Weeks". Use "Phases" that group the features above into logical milestones.
2. For short timelines (${userProfile.time_available}): focus on high-speed MVP delivery.
3. Every task must be technically grounded in the Core Stack (e.g., mention specific hooks, libraries, or API patterns).
4. first_thing_to_build must be the absolute smallest atomic step to start coding.

Return ONLY valid JSON matching this schema:
{
  "title": string,
  "tagline": string,
  "problem_statement": string,
  "target_user": string,
  "unique_angle": string,
  "tech_stack": {
    "frontend": string, "backend": string, "database": string, "auth": string, "hosting": string, "extras": string[]
  },
  "core_features": [{ "name": string, "description": string, "priority": "must" | "should" | "nice", "est_hours": number }],
  "roadmap": [{ "phase": number, "milestone": string, "tasks": string[], "deliverable": string }],
  "technical_risks": string[],
  "difficulty_score": number (1-10),
  "estimated_total_hours": number,
  "similar_products": string[],
  "first_thing_to_build": string
}`;
}
