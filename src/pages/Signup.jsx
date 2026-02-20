import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import LetterGlitch from '../components/ui/LetterGlitch';
import styles from './Auth.module.css';
import { useAuth } from '../context/AuthContext';

export default function Signup() {
    const { register, loginWithGoogle } = useAuth();
    const navigate = useNavigate();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);
        try {
            await register(email, password, name);
            navigate('/');
        } catch (err) {
            setError(err.message || 'Failed to create an account');
        } finally {
            setIsLoading(false);
        }
    };

    const handleGoogleSignup = async () => {
        try {
            await loginWithGoogle();
            navigate('/');
        } catch (err) {
            setError('Failed to sign up with Google');
            console.error(err);
        }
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

                        {error && <p className="text-red-500 text-xs mb-4">{error}</p>}

                        <button type="submit" className={styles.submitBtn} disabled={isLoading}>
                            {isLoading ? 'Creating Account...' : 'Create Account'}
                        </button>
                    </form>

                    <div className={styles.divider}>
                        <span className={styles.dividerLine} />
                        <span className={styles.dividerText}>or</span>
                        <span className={styles.dividerLine} />
                    </div>

                    <button className={styles.oauthBtn} onClick={handleGoogleSignup}>
                        <span className={styles.oauthIcon}>G</span>
                        Continue with Google
                    </button>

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
