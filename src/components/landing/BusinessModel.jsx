import { Check, Zap, Crown, Building2 } from 'lucide-react';
import styles from './BusinessModel.module.css';

const tiers = [
    {
        name: 'Freemium',
        icon: Zap,
        price: 'Free',
        description: 'For students and hobbyists getting started.',
        features: [
            '5 AI Generations per week',
            'Full Idea Vault access',
            'Community Roadmap insights',
            'Local project tracking'
        ],
        cta: 'Get Started',
        featured: false
    },
    {
        name: 'Pro Developer',
        icon: Crown,
        price: '$9',
        description: 'For builders looking to ship faster.',
        features: [
            'Unlimited AI Generations',
            'Premium Detailed Blueprints',
            'PDF & Markdown Export',
            'Priority AI Model (Gemini Pro)'
        ],
        cta: 'Start Pro Trial',
        featured: true
    },
    {
        name: 'Institution',
        icon: Building2,
        price: 'Contact',
        description: 'For hackathons and universities.',
        features: [
            'Unlimited users',
            'Admin Dashboard',
            'Custom internal vaults',
            'Workshop & Event support'
        ],
        cta: 'Inquire Now',
        featured: false
    }
];

export default function BusinessModel() {
    return (
        <section className={styles.section} id="business-model">
            {/* Orbs */}
            <div className="orb orb-green w-400 h-400 -top-200 -left-200 opacity-10" />

            <div className={styles.maxW}>
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Designed for <span className="gradient-text">Growth</span></h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        Whether you are a student building your first app or an institution running a global hackathon, we have a plan for you.
                    </p>
                </div>

                <div className={styles.grid}>
                    {tiers.map((tier) => (
                        <div
                            key={tier.name}
                            className={`${styles.card} ${tier.featured ? styles.featured : ''}`}
                        >
                            {tier.featured && (
                                <div className={styles.badge}>
                                    Recommended
                                </div>
                            )}

                            <div>
                                <div className={`${styles.iconWrapper} ${tier.featured ? styles.iconFeatured : styles.iconDefault}`}>
                                    <tier.icon size={24} />
                                </div>
                                <h3 className={styles.tierName}>{tier.name}</h3>
                                <div className={styles.priceRow}>
                                    <span className={styles.price}>{tier.price}</span>
                                    {tier.price.startsWith('$') && <span className={styles.period}>/mo</span>}
                                </div>
                                <p className={styles.description}>{tier.description}</p>
                            </div>

                            <ul className={styles.features}>
                                {tier.features.map((feature) => (
                                    <li key={feature} className={styles.feature}>
                                        <div className={styles.checkWrapper}>
                                            <Check size={10} className="text-brand-green" />
                                        </div>
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <button className={`${styles.cta} ${tier.featured ? styles.ctaFeatured : styles.ctaDefault}`}>
                                {tier.cta}
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
