export const GEMINI_ROADMAP_SYSTEM_PROMPT = `You are a senior project planner who creates highly specific, actionable roadmaps tailored to the exact project, the builder's skill level, their available time, and team size. Never generate generic or boilerplate roadmaps. Every task, feature, and risk must be directly relevant to the specific project described. Return ONLY valid JSON. No text outside JSON.`;

export function getGeminiRoadmapUserPrompt(idea, userProfile, context) {
    let prompt = `Create a complete, highly specific project blueprint for this idea.

## Project Details
- **Title**: ${idea.title}`;

    if (idea.problem) {
        prompt += `\n- **Problem it solves**: ${idea.problem}`;
    }
    if (idea.concept) {
        prompt += `\n- **Solution concept**: ${idea.concept}`;
    }
    if (idea.description) {
        prompt += `\n- **Description**: ${idea.description}`;
    }
    if (idea.target_user || context?.target_user) {
        prompt += `\n- **Target user**: ${idea.target_user || context?.target_user}`;
    }

    if (context?.domain) {
        prompt += `\n- **Domain**: ${context.domain}`;
    }
    if (context?.section) {
        prompt += `\n- **Project type**: ${context.section === 'student' ? 'Student / Hackathon project' : 'Startup / Production project'}`;
    }

    if (idea.rough_tech && idea.rough_tech.length > 0) {
        prompt += `\n\n## Tech Stack Reference\nThe original idea mentioned: ${idea.rough_tech.join(', ')}\n\nChoose the BEST tech stack for this specific project.`;
    }

    prompt += `

## User Profile
- **Skill level**: ${userProfile.skill_level}
- **Time available**: ${userProfile.time_available}
- **Team size**: ${userProfile.team_size}

## Generation Rules
1. Generate 5-8 core features with realistic hour estimates.
2. Create a roadmap that fits within "${userProfile.time_available}".
3. Every task must reference specific technologies.
4. Include 2-4 technical risks specific to this project.
5. Provide 2-3 similar REAL products.

Return ONLY valid JSON:
{
  "title": string,
  "tagline": string,
  "problem_statement": string,
  "target_user": string,
  "unique_angle": string,
  "tech_stack": {
    "frontend": string,
    "backend": string,
    "database": string,
    "auth": string,
    "hosting": string,
    "extras": string[]
  },
  "core_features": [{
    "name": string,
    "description": string,
    "priority": "must" | "should" | "nice",
    "est_hours": number
  }],
  "roadmap": [{
    "week": number,
    "milestone": string,
    "tasks": string[],
    "deliverable": string
  }],
  "technical_risks": string[],
  "difficulty_score": number,
  "estimated_total_hours": number,
  "similar_products": string[],
  "first_thing_to_build": string
}
`;
    return prompt;
}

export function getGeminiRoadmapUserPromptStrict(idea, userProfile, context) {
    let prompt = `STRICT MODE: Return only valid JSON. No markdown.
## Project: ${idea.title}
## User: Skill ${userProfile.skill_level}, Time ${userProfile.time_available}
Rules: 3-5 core features, 2-4 weeks in roadmap, specific to technologies.
Return ONLY valid JSON similar to the standard schema.`;
    return prompt;
}
