import React from 'react';
import { CheckCircle2, Circle, ChevronRight } from 'lucide-react';

export function WeekTimeline({ weeks }) {
    return (
        <div style={{ position: 'relative' }}>
            {/* Timeline line */}
            <div style={{
                position: 'absolute',
                left: '1rem',
                top: 0,
                bottom: 0,
                width: '2px',
                background: 'linear-gradient(to bottom, var(--accent), var(--accent-2))',
                opacity: 0.3
            }} />

            {/* Phases */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {weeks.map((item, index) => (
                    <div key={item.phase || index} style={{ position: 'relative', paddingLeft: '3rem' }}>
                        {/* Timeline dot */}
                        <div
                            style={{
                                position: 'absolute',
                                left: '0.5rem',
                                top: '0.25rem',
                                width: '1.25rem',
                                height: '1.25rem',
                                borderRadius: '8px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                zIndex: 2,
                                ...(index === 0
                                    ? { background: 'var(--gradient)', color: 'white' }
                                    : { backgroundColor: 'var(--bg-surface)', border: '1px solid var(--border)', color: 'var(--text-muted)' })
                            }}
                        >
                            {index === 0 ? (
                                <CheckCircle2 size={12} />
                            ) : (
                                <Circle size={8} />
                            )}
                        </div>

                        {/* Phase content */}
                        <div style={{
                            backgroundColor: 'var(--bg-card)',
                            border: '1px solid var(--border)',
                            borderRadius: 'var(--radius-lg)',
                            padding: '1rem',
                            transition: 'var(--transition)'
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                <span style={{ fontSize: '0.7rem', fontWeight: '500', color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                    Phase {item.phase || (index + 1)}
                                </span>
                                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                                    {item.tasks.length} tasks
                                </span>
                            </div>

                            <h4 style={{ fontWeight: '600', color: 'white', marginBottom: '0.75rem' }}>
                                {item.milestone}
                            </h4>

                            {/* Tasks */}
                            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 1rem 0', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                {item.tasks.map((task, taskIndex) => (
                                    <li
                                        key={taskIndex}
                                        style={{ display: 'flex', alignItems: 'start', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}
                                    >
                                        <ChevronRight size={14} color="var(--accent)" style={{ opacity: 0.5, marginTop: '0.1rem', flexShrink: 0 }} />
                                        <span>{task}</span>
                                    </li>
                                ))}
                            </ul>

                            {/* Deliverable */}
                            <div style={{ paddingTop: '0.75rem', borderTop: '1px solid var(--border)' }}>
                                <span style={{ fontSize: '0.7rem', fontWeight: '500', color: 'var(--text-muted)' }}>
                                    Deliverable:
                                </span>
                                <p style={{ fontSize: '0.85rem', color: 'var(--text-primary)', marginTop: '0.25rem' }}>
                                    {item.deliverable}
                                </p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
