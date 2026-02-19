import React from 'react';

export function TechBadge({ tech, variant = 'default' }) {
    const variants = {
        default: {
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            color: 'var(--text-secondary)',
            border: '1px solid var(--border)'
        },
        primary: {
            backgroundColor: 'rgba(0, 255, 0, 0.1)',
            color: 'var(--accent)',
            border: '1px solid var(--border-active)'
        },
        secondary: {
            backgroundColor: 'rgba(0, 255, 0, 0.15)',
            color: 'var(--accent)',
            border: '1px solid var(--border-active)'
        },
    };

    const style = {
        display: 'inline-flex',
        alignItems: 'center',
        padding: '0.25rem 0.75rem',
        borderRadius: 'var(--radius-sm)',
        fontSize: '0.75rem',
        fontWeight: '500',
        ...variants[variant]
    };

    return (
        <span style={style}>
            {tech}
        </span>
    );
}

export function TechBadgeList({ techs, variant = 'default', maxDisplay = 5 }) {
    const displayTechs = techs.slice(0, maxDisplay);
    const remaining = techs.length - maxDisplay;

    return (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {displayTechs.map((tech, index) => (
                <TechBadge key={index} tech={tech} variant={variant} />
            ))}
            {remaining > 0 && (
                <span style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    padding: '0.25rem 0.75rem',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '0.75rem',
                    fontWeight: '500',
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    color: 'var(--text-muted)',
                    border: '1px solid var(--border)'
                }}>
                    +{remaining} more
                </span>
            )}
        </div>
    );
}
