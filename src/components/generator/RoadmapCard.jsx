import React from 'react';
import { TechBadge, TechBadgeList } from './TechBadge';
import { WeekTimeline } from './WeekTimeline';
import {
    Target,
    Users,
    Sparkles,
    Code,
    AlertTriangle,
    Clock,
    Trophy,
    Rocket,
} from 'lucide-react';

const priorityColors = {
    must: { backgroundColor: 'rgba(239, 68, 68, 0.1)', color: '#fca5a5', border: '1px solid rgba(239, 68, 68, 0.2)' },
    should: { backgroundColor: 'rgba(245, 158, 11, 0.1)', color: '#fcd34d', border: '1px solid rgba(245, 158, 11, 0.2)' },
    nice: { backgroundColor: 'rgba(16, 185, 129, 0.1)', color: '#6ee7b7', border: '1px solid rgba(16, 185, 129, 0.2)' },
};

const priorityLabels = {
    must: 'Must Have',
    should: 'Should Have',
    nice: 'Nice to Have',
};

export function RoadmapCard({ roadmap }) {
    const difficultyPercentage = (roadmap.difficulty_score / 10) * 100;

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {/* Header */}
            <div style={{ textAlign: 'center' }}>
                <h1 style={{ fontSize: '2.25rem', fontWeight: '800', color: 'white', marginBottom: '0.75rem' }}>
                    {roadmap.title}
                </h1>
                <p style={{ fontSize: '1.125rem', color: 'var(--text-secondary)', fontStyle: 'italic' }}>
                    {roadmap.tagline}
                </p>
            </div>

            {/* Quick Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '1rem' }}>
                {[
                    { icon: <Clock size={20} color="var(--accent)" />, value: `${roadmap.estimated_total_hours}h`, label: 'Total Hours' },
                    { icon: <Trophy size={20} color="var(--accent)" />, value: roadmap.roadmap.length, label: 'Phases' },
                    { icon: <Sparkles size={20} color="var(--accent)" />, value: roadmap.core_features.length, label: 'Features' },
                    { icon: <AlertTriangle size={20} color="#fb923c" />, value: roadmap.technical_risks.length, label: 'Risks', risk: true },
                ].map((stat, i) => (
                    <div key={i} style={{
                        backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border)',
                        borderRadius: 'var(--radius-xl)', padding: '1rem', textAlign: 'center'
                    }}>
                        <div style={{
                            width: '2.5rem', height: '2.5rem', borderRadius: 'var(--radius-md)',
                            backgroundColor: stat.risk ? 'rgba(251, 146, 60, 0.1)' : 'rgba(0, 255, 0, 0.1)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 0.5rem'
                        }}>
                            {stat.icon}
                        </div>
                        <p style={{ fontSize: '1.5rem', fontWeight: '700', color: 'white', margin: 0 }}>
                            {stat.value}
                        </p>
                        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', margin: 0 }}>{stat.label}</p>
                    </div>
                ))}
            </div>

            {/* Problem Statement */}
            <section style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-xl)', padding: '1.5rem' }}>
                <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '1.125rem', fontWeight: '600', color: 'white', marginBottom: '0.75rem' }}>
                    <div style={{ width: '2rem', height: '2rem', borderRadius: '8px', backgroundColor: 'rgba(0, 255, 0, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Target size={16} color="var(--accent)" />
                    </div>
                    Problem Statement
                </h2>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>{roadmap.problem_statement}</p>
            </section>

            {/* Target User & Unique Angle */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
                <section style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-xl)', padding: '1.5rem' }}>
                    <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '1.125rem', fontWeight: '600', color: 'white', marginBottom: '0.75rem' }}>
                        <div style={{ width: '2rem', height: '2rem', borderRadius: '8px', backgroundColor: 'rgba(0, 255, 0, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <Users size={16} color="var(--accent)" />
                        </div>
                        Target User
                    </h2>
                    <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>{roadmap.target_user}</p>
                </section>
                <section style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-xl)', padding: '1.5rem' }}>
                    <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '1.125rem', fontWeight: '600', color: 'white', marginBottom: '0.75rem' }}>
                        <div style={{ width: '2rem', height: '2rem', borderRadius: '8px', backgroundColor: 'rgba(0, 255, 0, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <Sparkles size={16} color="var(--accent)" />
                        </div>
                        Unique Angle
                    </h2>
                    <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>{roadmap.unique_angle}</p>
                </section>
            </div>

            {/* Tech Stack */}
            <section style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-xl)', padding: '1.5rem' }}>
                <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '1.125rem', fontWeight: '600', color: 'white', marginBottom: '1rem' }}>
                    <div style={{ width: '2rem', height: '2rem', borderRadius: '8px', backgroundColor: 'rgba(0, 255, 0, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Code size={16} color="var(--accent)" />
                    </div>
                    Tech Stack
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '1.5rem' }}>
                    {[
                        { label: 'Frontend', tech: roadmap.tech_stack.frontend, variant: 'primary' },
                        { label: 'Backend', tech: roadmap.tech_stack.backend, variant: 'secondary' },
                        { label: 'Database', tech: roadmap.tech_stack.database },
                        { label: 'Auth', tech: roadmap.tech_stack.auth },
                        { label: 'Hosting', tech: roadmap.tech_stack.hosting },
                    ].map((item, i) => (
                        <div key={i}>
                            <span style={{ fontSize: '0.7rem', fontWeight: '500', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                {item.label}
                            </span>
                            <div style={{ marginTop: '0.5rem' }}>
                                <TechBadge tech={item.tech} variant={item.variant || 'default'} />
                            </div>
                        </div>
                    ))}
                    {roadmap.tech_stack.extras.length > 0 && (
                        <div style={{ gridColumn: 'span 2' }}>
                            <span style={{ fontSize: '0.7rem', fontWeight: '500', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                Extras
                            </span>
                            <div style={{ marginTop: '0.5rem' }}>
                                <TechBadgeList techs={roadmap.tech_stack.extras} />
                            </div>
                        </div>
                    )}
                </div>
            </section>

            {/* Core Features Table */}
            <section style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-xl)', padding: '1.5rem' }}>
                <h2 style={{ fontSize: '1.125rem', fontWeight: '600', color: 'white', marginBottom: '1rem' }}>
                    Core Features
                </h2>
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ borderBottom: '1px solid var(--border)' }}>
                                <th style={{ textAlign: 'left', padding: '0.75rem 1rem', fontSize: '0.7rem', fontWeight: '500', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Feature</th>
                                <th style={{ textAlign: 'left', padding: '0.75rem 1rem', fontSize: '0.7rem', fontWeight: '500', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Priority</th>
                                <th style={{ textAlign: 'right', padding: '0.75rem 1rem', fontSize: '0.7rem', fontWeight: '500', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Hours</th>
                            </tr>
                        </thead>
                        <tbody>
                            {roadmap.core_features.map((feature, index) => (
                                <tr key={index} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', transition: 'var(--transition)' }}>
                                    <td style={{ padding: '1rem' }}>
                                        <p style={{ fontWeight: '500', color: 'white', margin: 0 }}>{feature.name}</p>
                                        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.25rem', margin: 0 }}>{feature.description}</p>
                                    </td>
                                    <td style={{ padding: '1rem' }}>
                                        <span style={{
                                            display: 'inline-flex', padding: '0.25rem 0.6rem', borderRadius: 'var(--radius-sm)', fontSize: '0.7rem', fontWeight: '600',
                                            ...priorityColors[feature.priority]
                                        }}>
                                            {priorityLabels[feature.priority]}
                                        </span>
                                    </td>
                                    <td style={{ padding: '1rem', textAlign: 'right' }}>
                                        <span style={{ fontSize: '0.85rem', fontWeight: '500', color: 'var(--text-secondary)' }}>{feature.est_hours}h</span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>

            {/* Weekly Roadmap */}
            <section style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-xl)', padding: '1.5rem' }}>
                <h2 style={{ fontSize: '1.125rem', fontWeight: '600', color: 'white', marginBottom: '1.5rem' }}>
                    Week-by-Week Roadmap
                </h2>
                <WeekTimeline weeks={roadmap.roadmap} />
            </section>

            {/* Difficulty Score */}
            <section style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-xl)', padding: '1.5rem' }}>
                <h2 style={{ fontSize: '1.125rem', fontWeight: '600', color: 'white', marginBottom: '1rem' }}>
                    Difficulty Score
                </h2>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ flex: 1, height: '0.75rem', backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: '100px', overflow: 'hidden' }}>
                        <div
                            style={{
                                height: '100%', borderRadius: '100px', transition: 'width 0.5s ease',
                                width: `${difficultyPercentage}%`,
                                background: roadmap.difficulty_score <= 3
                                    ? 'linear-gradient(to right, #22c55e, #4ade80)'
                                    : roadmap.difficulty_score <= 6
                                        ? 'linear-gradient(to right, #eab308, #facc15)'
                                        : 'linear-gradient(to right, #ef4444, #f87171)'
                            }}
                        />
                    </div>
                    <span style={{ fontSize: '1.5rem', fontWeight: '700', color: 'white', minWidth: '3rem', textAlign: 'right' }}>
                        {roadmap.difficulty_score}/10
                    </span>
                </div>
            </section>

            {/* Technical Risks */}
            {roadmap.technical_risks.length > 0 && (
                <section style={{
                    backgroundColor: 'rgba(251, 146, 60, 0.05)', border: '1px solid rgba(251, 146, 60, 0.2)',
                    borderRadius: 'var(--radius-xl)', padding: '1.5rem'
                }}>
                    <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '1.125rem', fontWeight: '600', color: '#fdba74', marginBottom: '1rem' }}>
                        <AlertTriangle size={20} />
                        Technical Risks
                    </h2>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        {roadmap.technical_risks.map((risk, index) => (
                            <li key={index} style={{ display: 'flex', alignItems: 'start', gap: '0.75rem', color: '#ffedd5', fontSize: '0.9rem' }}>
                                <span style={{ color: '#fb923c', marginTop: '0.1rem' }}>•</span>
                                <span>{risk}</span>
                            </li>
                        ))}
                    </ul>
                </section>
            )}

            {/* First Thing to Build - CTA */}
            <section style={{
                position: 'relative', overflow: 'hidden', borderRadius: 'var(--radius-xl)', padding: '1.5rem',
                background: 'var(--gradient)', color: 'white'
            }}>
                <div style={{ display: 'flex', alignItems: 'start', gap: '1rem', position: 'relative', zIndex: 1 }}>
                    <div style={{
                        flexShrink: 0, width: '3rem', height: '3rem', backgroundColor: 'rgba(255,255,255,0.2)',
                        borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(4px)'
                    }}>
                        <Rocket size={24} />
                    </div>
                    <div>
                        <h2 style={{ fontSize: '1.125rem', fontWeight: '700', marginBottom: '0.5rem' }}>First Thing to Build</h2>
                        <p style={{ color: 'rgba(255,255,255,0.8)', margin: 0 }}>{roadmap.first_thing_to_build}</p>
                    </div>
                </div>
            </section>
        </div>
    );
}
