import { useRef, useState } from 'react';
import styles from './Testimonials.module.css';

const testimonials = [
    {
        quote: "Generated a complete startup blueprint in under 30 seconds. Incredible!",
        author: "Alex M.",
        role: "Startup Founder",
        initials: "AM",
    },
    {
        quote: "Perfect for students looking for project ideas with proper guidance.",
        author: "Sarah K.",
        role: "CS Student",
        initials: "SK",
    },
    {
        quote: "The roadmap feature alone saved me weeks of planning.",
        author: "David R.",
        role: "Software Engineer",
        initials: "DR",
    },
    {
        quote: "IdeaForge helped me pitch my capstone project with confidence. The blueprint was spot on.",
        author: "Priya N.",
        role: "Final Year Student",
        initials: "PN",
    },
    {
        quote: "As a freelancer, I use it to quickly scope projects for clients. Game changer.",
        author: "James T.",
        role: "Freelance Developer",
        initials: "JT",
    },
    {
        quote: "The API design tab is surprisingly detailed. Saves hours of architectural work.",
        author: "Mia L.",
        role: "Backend Engineer",
        initials: "ML",
    },
];

const doubled = [...testimonials, ...testimonials];

export default function Testimonials() {
    const trackRef = useRef(null);
    const [paused, setPaused] = useState(false);

    return (
        <section className={styles.section}>
            <p className={styles.label}>LOVED BY DEVELOPERS</p>
            <h2 className={styles.title}>What our users are saying</h2>

            <div
                className={styles.carouselWrapper}
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => setPaused(false)}
            >
                <div className={styles.fadeLeft} />
                <div className={styles.fadeRight} />

                <div
                    ref={trackRef}
                    className={`${styles.track} ${paused ? styles.paused : ''}`}
                >
                    {doubled.map((t, i) => (
                        <div key={i} className={styles.card}>
                            <div className={styles.stars}>★★★★★</div>
                            <p className={styles.quote}>{t.quote}</p>
                            <div className={styles.author}>
                                <div className={styles.avatar}>{t.initials}</div>
                                <div>
                                    <span className={styles.name}>{t.author}</span>
                                    <span className={styles.role}>{t.role}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
