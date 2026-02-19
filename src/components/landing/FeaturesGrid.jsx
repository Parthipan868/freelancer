import styles from './FeaturesGrid.module.css';

const features = [
    { icon: '💡', title: 'Idea Generation', desc: 'Generate complete AI-powered project blueprints with tech stack, features, roadmap, and API design — in seconds. Choose from 8 domains and 3 skill levels.', color: 'rgba(0, 255, 0, 0.12)' },
    { icon: '🗄️', title: 'Idea Vault', desc: 'Save and bookmark your favourite blueprints to your personal Idea Vault. Access, revisit, and export your ideas anytime across devices.', color: 'rgba(0, 200, 100, 0.12)' },
];

export default function FeaturesGrid() {
    return (
        <section className={styles.section} id="features">
            <div className={styles.container}>
                <p className={styles.label}>// FEATURES</p>
                <h2 className={styles.title}>Everything you need to start building</h2>
                <p className={styles.subtitle}>
                    From smart autocomplete to fully autonomous coding tasks
                </p>
                <div className={styles.grid}>
                    {features.map((f) => (
                        <div key={f.title} className={styles.card}>
                            <span className={styles.icon} style={{ background: f.color }}>{f.icon}</span>
                            <h3 className={styles.cardTitle}>{f.title}</h3>
                            <p className={styles.cardDesc}>{f.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
