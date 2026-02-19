import { Link } from 'react-router-dom';
import LetterGlitch from '../components/ui/LetterGlitch';
import StatsRow from '../components/landing/StatsRow';
import styles from './About.module.css';

const team = [
    { name: 'Naveen S', role: 'Frontend Developer', initials: 'NS', desc: 'Crafting seamless, responsive UI experiences that bring IdeaForge to life.' },
    { name: 'Parthipan M', role: 'Frontend Developer', initials: 'PM', desc: 'Building interactive components and smooth animations across the platform.' },
    { name: 'Nellai Abiram AC', role: 'Backend Developer', initials: 'NA', desc: 'Designing robust APIs and server-side logic that power idea generation.' },
    { name: 'Sabariram RP', role: 'Backend Developer', initials: 'SR', desc: 'Ensuring scalable, secure backend systems and seamless integrations.' },
    { name: 'Akash M', role: 'Database Architecture', initials: 'AM', desc: 'Architecting efficient data models and optimizing queries for peak performance.' },
];

const values = [
    { icon: '🚀', title: 'Ship Fast', desc: 'We believe ideas should go from thought to blueprint in seconds, not days.' },
    { icon: '🎯', title: 'Developer First', desc: 'Every feature we build starts with one question: does this help developers?' },
    { icon: '🌍', title: 'Open Access', desc: 'Great project ideas should be available to every student and developer, everywhere.' },
    { icon: '⚡', title: 'Always Improving', desc: 'We ship updates weekly, driven by community feedback and real usage.' },
];

export default function About() {
    return (
        <div className={styles.page}>
            <section className={styles.heroSection}>
                <div className={styles.heroBg}>
                    <LetterGlitch
                        glitchSpeed={50}
                        centerVignette={true}
                        outerVignette={false}
                        smooth={true}
                    />
                </div>
                <div className={styles.heroContent}>
                    <p className={styles.label}>// ABOUT US</p>
                    <h1 className={styles.heroTitle}>
                        We're building the<br />
                        <span className={styles.green}>future of ideation</span>
                    </h1>
                    <p className={styles.heroSub}>
                        IdeaForge was born from a simple frustration — great developers were spending more time figuring out <em>what</em> to build than actually building. We fix that.
                    </p>
                </div>
            </section>

            <StatsRow />

            <div className={styles.content}>
                <section className={styles.missionSection}>
                    <div className={styles.missionCard}>
                        <p className={styles.sectionLabel}>// OUR MISSION</p>
                        <h2 className={styles.sectionTitle}>Turning blank pages into blueprints</h2>
                        <p className={styles.missionText}>
                            IdeaForge uses Claude AI to generate complete, actionable project blueprints — with tech stacks, feature lists, implementation roadmaps, and API designs — so developers, students, and startups can focus on building instead of planning.
                        </p>
                        <p className={styles.missionText}>
                            We've helped over <span className={styles.green}>12,000 ideas</span> come to life across 8 domains, from Health to Gaming to Fintech. Every blueprint is tailored to your skill level and goals.
                        </p>
                    </div>
                </section>

                <section className={styles.valuesSection}>
                    <p className={styles.sectionLabel}>// OUR VALUES</p>
                    <h2 className={styles.sectionTitle}>What drives us</h2>
                    <div className={styles.valuesGrid}>
                        {values.map((v) => (
                            <div key={v.title} className={styles.valueCard}>
                                <span className={styles.valueIcon}>{v.icon}</span>
                                <h3 className={styles.valueTitle}>{v.title}</h3>
                                <p className={styles.valueDesc}>{v.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section className={styles.teamSection}>
                    <p className={styles.sectionLabel}>// THE TEAM</p>
                    <h2 className={styles.sectionTitle}>Built by developers, for developers</h2>
                    <div className={styles.teamGrid}>
                        {team.map((m) => (
                            <div key={m.name} className={styles.teamCard}>
                                <div className={styles.avatar}>{m.initials}</div>
                                <h3 className={styles.memberName}>{m.name}</h3>
                                <p className={styles.memberRole}>{m.role}</p>
                                <p className={styles.memberDesc}>{m.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section className={styles.ctaSection}>
                    <h2 className={styles.ctaTitle}>Ready to forge your next idea?</h2>
                    <p className={styles.ctaSub}>Join thousands of developers already using IdeaForge.</p>
                    <div className={styles.ctaBtns}>
                        <Link to="/generate" className={styles.btnPrimary}>Start Generating Free →</Link>
                        <Link to="/" className={styles.btnGhost}>Back to Home</Link>
                    </div>
                </section>
            </div>
        </div>
    );
}
