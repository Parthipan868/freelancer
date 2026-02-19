import { useEffect, useMemo, useState } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Sparkles, Users, Clock, User, Loader2, Bookmark, BookmarkCheck, Share2 } from 'lucide-react';
import PageWrapper from '../components/layout/PageWrapper';
import { RoadmapCard } from '../components/generator/RoadmapCard';
import { generateRoadmapLocal } from '../api/roadmapLocal';

const BOOKMARKS_KEY = 'ideavault_bookmarks';

export default function RoadmapCreate() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const ideaId = searchParams.get('ideaId');
    const source = searchParams.get('source');

    const [idea, setIdea] = useState(null);
    const [state, setState] = useState('loading');
    const [error, setError] = useState('');
    const [roadmap, setRoadmap] = useState(null);
    const [isBookmarked, setIsBookmarked] = useState(false);

    const [skillLevel, setSkillLevel] = useState('intermediate');
    const [memberCount, setMemberCount] = useState(1);
    const [timeUnit, setTimeUnit] = useState('weeks');
    const [timeValue, setTimeValue] = useState(2);

    const skillOptions = ['beginner', 'intermediate', 'advanced'];
    const isStartup = source === 'startups';

    const timeRanges = {
        days: { min: 1, max: 30 },
        weeks: { min: 1, max: 12 },
        months: { min: 1, max: 6 },
    };

    const timeLabel = timeValue === 1 ? timeUnit.slice(0, -1) : timeUnit;
    const timeAvailable = `${timeValue} ${timeLabel}`;

    const dataUrl = useMemo(() => {
        if (source === 'startups') return '/data/yc_problems.json';
        return '/data/codecrafters_problems.json';
    }, [source]);

    useEffect(() => {
        if (!ideaId) {
            setError('Missing idea id.');
            setState('error');
            return;
        }

        const loadIdea = async () => {
            try {
                const res = await fetch(dataUrl);
                const data = await res.json();
                const found = data.ideas?.find((item) => item.id === ideaId) || null;

                if (!found) {
                    setError('Idea not found.');
                    setState('error');
                    return;
                }

                setIdea(found);
                const bookmarks = getBookmarks();
                setIsBookmarked(bookmarks.some((b) => b.id === found.id));
                setState('form');
            } catch (err) {
                setError(err.message || 'Failed to load idea.');
                setState('error');
            }
        };

        loadIdea();
    }, [ideaId, dataUrl]);

    const getBookmarks = () => {
        if (typeof window === 'undefined') return [];
        try {
            const stored = localStorage.getItem(BOOKMARKS_KEY);
            return stored ? JSON.parse(stored) : [];
        } catch {
            return [];
        }
    };

    const handleGenerate = async (e) => {
        e?.preventDefault();
        if (!idea) return;

        setState('generating');
        setError('');

        try {
            const userProfile = {
                skill_level: skillLevel,
                time_available: timeAvailable,
                team_size: memberCount === 1 ? 'solo' : `${memberCount} people`,
            };

            const response = await generateRoadmapLocal({
                idea: { ...idea, source },
                userProfile,
            });

            if (response && response.roadmap) {
                setRoadmap(response.roadmap);
                setState('complete');
            } else {
                throw new Error('Failed to generate roadmap');
            }
        } catch (err) {
            console.error('Roadmap Generation Error:', err);
            setError(err.message || 'Failed to generate roadmap. Please check if the AI server is running.');
            setState('error');
        }
    };

    function buildFallbackRoadmap(idea, userProfile) {
        const totalHours = idea.difficulty === 'advanced' ? 80 : 40;
        const weeksCount = timeUnit === 'weeks' ? timeValue : Math.ceil(timeValue / (timeUnit === 'days' ? 7 : 0.25));

        const phases = [];
        for (let i = 1; i <= Math.min(weeksCount, 4); i++) {
            phases.push({
                week: i,
                milestone: i === 1 ? 'Foundations' : i === weeksCount ? 'Launch' : `Development Phase ${i}`,
                tasks: [
                    `Research ${idea.title} requirements`,
                    `Set up ${idea.rough_tech?.[0] || 'React'} project environment`,
                    'Implement core business logic',
                    'Design user interface components'
                ],
                deliverable: i === weeksCount ? 'MVP Release' : `Phase ${i} Module`
            });
        }

        return {
            title: idea.title,
            tagline: `A ${userProfile.timeAvailable} roadmap for ${userProfile.skillLevel} developers.`,
            problem_statement: idea.problem || idea.description || 'Solving key industry challenges.',
            target_user: idea.target_user || 'End users looking for efficiency.',
            unique_angle: 'Leveraging modern tech for rapid deployment.',
            tech_stack: {
                frontend: idea.rough_tech?.[0] || 'React',
                backend: idea.rough_tech?.[1] || 'Node.js',
                database: idea.rough_tech?.[2] || 'PostgreSQL',
                auth: 'Firebase Auth',
                hosting: 'Vercel',
                extras: idea.rough_tech?.slice(3) || []
            },
            core_features: [
                { name: 'User Authentication', description: 'Secure login and registration', priority: 'must', est_hours: 8 },
                { name: 'Core Dashboard', description: 'Centralized management view', priority: 'must', est_hours: 12 },
                { name: 'Settings & Profile', description: 'User customization options', priority: 'should', est_hours: 6 }
            ],
            roadmap: phases,
            technical_risks: ['Scalability concerns', 'API Integration edge cases'],
            difficulty_score: idea.difficulty === 'advanced' ? 8 : 5,
            estimated_total_hours: totalHours,
            similar_products: ['Generic SaaS', 'Niche implementations'],
            first_thing_to_build: 'Project boilerplate and database schema'
        };
    }

    if (state === 'loading') return <PageWrapper><div style={{ padding: '4rem', textAlign: 'center' }}>Loading...</div></PageWrapper>;
    if (state === 'error') return <PageWrapper><div style={{ padding: '4rem', textAlign: 'center', color: 'red' }}>{error}</div></PageWrapper>;

    return (
        <PageWrapper>
            <div style={{ padding: '2rem 1.5rem', maxWidth: '1000px', margin: '0 auto' }}>
                <header style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                    <button onClick={() => navigate('/ideavault')} style={{ color: 'var(--text-muted)' }}><ArrowLeft /></button>
                    <h1 style={{ fontSize: '1.5rem', fontWeight: '700' }}>Roadmap Builder</h1>
                </header>

                {state === 'form' || state === 'generating' ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                        <div style={{ backgroundColor: 'var(--bg-card)', padding: '2rem', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border)' }}>
                            <h2 style={{ fontSize: '2rem', color: 'white', marginBottom: '1rem' }}>{idea.title}</h2>
                            <p style={{ color: 'var(--text-secondary)' }}>{idea.problem || idea.description}</p>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
                            <div style={{ backgroundColor: 'var(--bg-card)', padding: '1.5rem', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Skill Level</label>
                                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                                        {skillOptions.map(s => (
                                            <button key={s} onClick={() => setSkillLevel(s)} style={{
                                                padding: '0.5rem 1rem', borderRadius: 'var(--radius-md)', border: '1px solid ' + (skillLevel === s ? 'var(--accent)' : 'var(--border)'),
                                                backgroundColor: skillLevel === s ? 'rgba(0, 255, 0, 0.1)' : 'transparent', color: skillLevel === s ? 'var(--accent)' : 'white'
                                            }}>{s}</button>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Time Period</label>
                                    <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
                                        {['days', 'weeks', 'months'].map(u => (
                                            <button key={u} onClick={() => setTimeUnit(u)} style={{
                                                padding: '0.5rem 1rem', borderRadius: 'var(--radius-md)', border: '1px solid ' + (timeUnit === u ? 'var(--accent)' : 'var(--border)'),
                                                backgroundColor: timeUnit === u ? 'rgba(0, 255, 0, 0.1)' : 'transparent', color: timeUnit === u ? 'var(--accent)' : 'white'
                                            }}>{u}</button>
                                        ))}
                                    </div>
                                    <input type="range" min={timeRanges[timeUnit].min} max={timeRanges[timeUnit].max} value={timeValue} onChange={e => setTimeValue(Number(e.target.value))} style={{ width: '100%', accentColor: 'var(--accent)' }} />
                                    <div style={{ textAlign: 'center', marginTop: '0.5rem', color: 'var(--accent)', fontWeight: '700' }}>{timeAvailable}</div>
                                </div>

                                <button
                                    onClick={handleGenerate}
                                    disabled={state === 'generating'}
                                    style={{
                                        width: '100%', padding: '1rem', background: 'var(--gradient)', color: 'white', borderRadius: 'var(--radius-lg)',
                                        fontWeight: '700', fontSize: '1rem', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem'
                                    }}
                                >
                                    {state === 'generating' ? <><Loader2 className="animate-spin" /> Generating...</> : 'Generate Roadmap'}
                                </button>
                            </div>

                            <div style={{ backgroundColor: 'rgba(255,255,255,0.02)', padding: '1.5rem', borderRadius: 'var(--radius-xl)', border: '1px dashed var(--border)' }}>
                                <h3 style={{ fontSize: '1rem', color: 'white', marginBottom: '1rem' }}>Project Config</h3>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: 'var(--text-muted)' }}>Skill</span><span>{skillLevel}</span></div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: 'var(--text-muted)' }}>Timeline</span><span>{timeAvailable}</span></div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{ color: 'var(--text-muted)' }}>Mode</span><span>{source}</span></div>
                                </div>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                        <RoadmapCard roadmap={roadmap} />
                        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                            <button onClick={() => setState('form')} style={{ padding: '0.75rem 1.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', color: 'white' }}>Edit Configuration</button>
                            <button onClick={() => navigate('/ideavault')} style={{ padding: '0.75rem 1.5rem', borderRadius: 'var(--radius-md)', background: 'var(--gradient)', color: 'white', border: 'none' }}>Back to Vault</button>
                        </div>
                    </div>
                )}
            </div>
        </PageWrapper>
    );
}
