import { callGemini, parseGeminiJSON } from '../lib/ai/gemini';
import { GEMINI_ROADMAP_SYSTEM_PROMPT, getGeminiRoadmapUserPrompt, getGeminiRoadmapUserPromptStrict } from '../lib/ai/prompts';

export async function generateRoadmapLocal({ idea, userProfile, projectContext }) {
    const userPrompt = getGeminiRoadmapUserPrompt(idea, userProfile, projectContext);
    let response;
    let roadmap;

    try {
        response = await callGemini(GEMINI_ROADMAP_SYSTEM_PROMPT, userPrompt);
        roadmap = parseGeminiJSON(response);
    } catch (error) {
        console.warn('Gemini primary attempt failed, trying strict mode...', error);
        try {
            const strictPrompt = getGeminiRoadmapUserPromptStrict(idea, userProfile, projectContext);
            response = await callGemini(GEMINI_ROADMAP_SYSTEM_PROMPT, strictPrompt);
            roadmap = parseGeminiJSON(response);
        } catch (finalError) {
            console.warn('Gemini strict attempt failed, using fallback.', finalError);
            roadmap = buildFallbackRoadmap(idea, userProfile, 'AI service error. Showing a quick fallback roadmap.');
        }
    }

    return { roadmap: normalizeRoadmap(roadmap, idea) };
}

function normalizeRoadmap(roadmap, idea) {
    return {
        title: roadmap.title || idea.title,
        tagline: roadmap.tagline || '',
        problem_statement: roadmap.problem_statement || idea.problem || '',
        target_user: roadmap.target_user || idea.target_user || 'General users',
        unique_angle: roadmap.unique_angle || '',
        tech_stack: {
            frontend: roadmap.tech_stack?.frontend || 'React',
            backend: roadmap.tech_stack?.backend || 'Node.js',
            database: roadmap.tech_stack?.database || 'PostgreSQL',
            auth: roadmap.tech_stack?.auth || 'JWT',
            hosting: roadmap.tech_stack?.hosting || 'Vercel',
            extras: roadmap.tech_stack?.extras || [],
        },
        core_features: Array.isArray(roadmap.core_features)
            ? roadmap.core_features.map((f) => ({
                name: f.name || 'Feature',
                description: f.description || '',
                priority: f.priority || 'should',
                est_hours: f.est_hours || 4,
            }))
            : [],
        roadmap: Array.isArray(roadmap.roadmap)
            ? roadmap.roadmap.map((w) => ({
                week: w.week || 1,
                milestone: w.milestone || '',
                tasks: Array.isArray(w.tasks) ? w.tasks : [],
                deliverable: w.deliverable || '',
            }))
            : [],
        technical_risks: Array.isArray(roadmap.technical_risks) ? roadmap.technical_risks : [],
        difficulty_score: roadmap.difficulty_score || 5,
        estimated_total_hours: roadmap.estimated_total_hours || 40,
        similar_products: Array.isArray(roadmap.similar_products) ? roadmap.similar_products : [],
        first_thing_to_build: roadmap.first_thing_to_build || 'Project setup',
    };
}

function buildFallbackRoadmap(idea, userProfile, note) {
    // Simplified version of the fallback logic from Next.js route
    return {
        title: idea.title,
        tagline: note || `Starter roadmap for ${idea.title}`,
        problem_statement: idea.problem || idea.description || 'Rapid prototype development',
        target_user: idea.target_user || 'General users',
        unique_angle: 'Custom implementation based on requirements',
        tech_stack: {
            frontend: 'React',
            backend: 'Node.js',
            database: 'PostgreSQL',
            auth: 'JWT',
            hosting: 'Vercel',
            extras: [],
        },
        core_features: [
            { name: 'Project Setup', description: 'Initialize development environment', priority: 'must', est_hours: 4 },
            { name: 'Core Logic', description: 'Implement main business rules', priority: 'must', est_hours: 12 },
        ],
        roadmap: [
            { week: 1, milestone: 'MVP', tasks: ['Setup', 'Basic UI', 'Deploy'], deliverable: 'Working prototype' }
        ],
        technical_risks: ['Scalability', 'Data Security'],
        difficulty_score: 5,
        estimated_total_hours: 16,
        similar_products: [],
        first_thing_to_build: 'Set up the project structure',
    };
}
