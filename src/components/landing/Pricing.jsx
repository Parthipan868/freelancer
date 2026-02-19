import { useState } from 'react';
import styles from './Pricing.module.css';

const plans = [
    {
        name: 'FREE',
        monthlyPrice: 0,
        annualPrice: 0,
        features: [
            { text: '5 ideas per week', check: true },
            { text: 'All 8 domains', check: true },
            { text: 'Tech stack + features', check: true },
            { text: 'localStorage save (5 max)', check: true },
            { text: 'Roadmap & API design', check: false },
            { text: 'PDF export', check: false },
        ],
        cta: 'Get Started Free',
        featured: false,
    },
    {
        name: 'PRO',
        monthlyPrice: 9,
        annualPrice: 7,
        features: [
            { text: 'Unlimited ideas', check: true },
            { text: 'All 8 domains', check: true },
            { text: 'Full blueprint (all tabs)', check: true },
            { text: 'Unlimited saved ideas', check: true },
            { text: 'Roadmap & API design', check: true },
            { text: 'PDF & Markdown export', check: true },
        ],
        cta: 'Start Pro Trial',
        featured: true,
    },
    {
        name: 'INSTITUTION',
        monthlyPrice: 49,
        annualPrice: 39,
        features: [
            { text: 'Unlimited ideas', check: true },
            { text: 'All 8 domains', check: true },
            { text: 'Up to 100 users', check: true },
            { text: 'Admin dashboard', check: true },
            { text: 'Custom domains', check: true },
            { text: 'Priority support', check: true },
        ],
        cta: 'Contact Us',
        featured: false,
    },
];

const businessPoints = [
    { icon: '🆓', text: 'Freemium (5 ideas/week free)' },
    { icon: '💎', text: 'Premium detailed blueprints' },
    { icon: '🏫', text: 'Educational institution licensing' },
];

export default function Pricing() {
    const [annual, setAnnual] = useState(true);

    return (
        <section className={styles.section} id="pricing">
            <h2 className={styles.title}>Simple, transparent pricing</h2>
            <div className={styles.toggle}>
                <button
                    className={`${styles.toggleBtn} ${!annual ? styles.toggleActive : ''}`}
                    onClick={() => setAnnual(false)}
                >
                    Monthly
                </button>
                <button
                    className={`${styles.toggleBtn} ${annual ? styles.toggleActive : ''}`}
                    onClick={() => setAnnual(true)}
                >
                    Annual <span className={styles.save}>Save 20%</span>
                </button>
            </div>
            <div className={styles.grid}>
                {plans.map((plan) => (
                    <div key={plan.name} className={`${styles.card} ${plan.featured ? styles.featured : ''}`}>
                        {plan.featured && <div className={styles.badge}>MOST POPULAR</div>}
                        <p className={styles.planName}>{plan.name}</p>
                        <div className={styles.priceRow}>
                            <span className={styles.price}>
                                {annual ? plan.annualPrice : plan.monthlyPrice}
                            </span>
                            <span className={styles.period}>/mo</span>
                        </div>
                        {annual && plan.annualPrice > 0 && (
                            <p className={styles.billedAnnually}>
                                Billed annually (${plan.annualPrice * 12}/yr)
                            </p>
                        )}
                        <ul className={styles.features}>
                            {plan.features.map((f) => (
                                <li key={f.text} className={styles.feature}>
                                    <span className={styles.check}>{f.check ? '✓' : '—'}</span>
                                    {f.text}
                                </li>
                            ))}
                        </ul>
                        <button className={`${styles.cta} ${plan.featured ? styles.ctaFeatured : ''}`}>
                            {plan.cta}
                        </button>
                    </div>
                ))}
            </div>

            <div className={styles.businessPotential}>
                <p className={styles.businessLabel}>// BUSINESS POTENTIAL</p>
                <div className={styles.businessGrid}>
                    {businessPoints.map((b) => (
                        <div key={b.text} className={styles.businessCard}>
                            <span className={styles.businessIcon}>{b.icon}</span>
                            <span className={styles.businessText}>{b.text}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
