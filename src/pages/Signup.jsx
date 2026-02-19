import { useState } from 'react';
import { Link } from 'react-router-dom';
import LetterGlitch from '../components/ui/LetterGlitch';
import styles from './Auth.module.css';

export default function Signup() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
    };

    return (
        <div className={styles.page}>
            <div className={styles.glitchBg}>
                <LetterGlitch
                    glitchSpeed={50}
                    centerVignette={true}
                    outerVignette={false}
                    smooth={true}
                />
            </div>

            <div className={styles.container}>
                <Link to="/" className={styles.logo}>
                    <span className={styles.logoIcon}>IF</span>
                    <span className={styles.logoText}>IdeaForge</span>
                </Link>

                <div className={styles.card}>
                    <div className={styles.cardHeader}>
                        <h1 className={styles.title}>Create your account</h1>
                        <p className={styles.subtitle}>Start generating ideas for free today</p>
                    </div>

                    <form className={styles.form} onSubmit={handleSubmit}>
                        <div className={styles.field}>
                            <label className={styles.label}>Full Name</label>
                            <input
                                type="text"
                                className={styles.input}
                                placeholder="John Doe"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </div>

                        <div className={styles.field}>
                            <label className={styles.label}>Email</label>
                            <input
                                type="email"
                                className={styles.input}
                                placeholder="you@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className={styles.field}>
                            <label className={styles.label}>Password</label>
                            <input
                                type="password"
                                className={styles.input}
                                placeholder="Min. 8 characters"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        <button type="submit" className={styles.submitBtn}>
                            Create Account
                        </button>
                    </form>

                    <p className={styles.terms}>
                        By signing up, you agree to our{' '}
                        <a href="#" className={styles.switchLink}>Terms</a> and{' '}
                        <a href="#" className={styles.switchLink}>Privacy Policy</a>.
                    </p>

                    <p className={styles.switchText}>
                        Already have an account?{' '}
                        <Link to="/login" className={styles.switchLink}>Sign in</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
