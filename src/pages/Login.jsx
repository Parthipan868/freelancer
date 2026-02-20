import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import LetterGlitch from '../components/ui/LetterGlitch';
import styles from './Auth.module.css';
import { useAuth } from '../context/AuthContext';

export default function Login() {
    const { login, loginWithGoogle } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);
        try {
            await login(email, password);
            navigate('/');
        } catch (err) {
            setError(err.message || 'Failed to sign in');
        } finally {
            setIsLoading(false);
        }
    };

    const handleGoogleLogin = async () => {
        try {
            await loginWithGoogle();
            navigate('/');
        } catch (err) {
            setError('Failed to sign in with Google');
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
                        <h1 className={styles.title}>Welcome back</h1>
                        <p className={styles.subtitle}>Sign in to your IdeaForge account</p>
                    </div>

                    <form className={styles.form} onSubmit={handleSubmit}>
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
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        {error && <p className="text-red-500 text-xs mb-4">{error}</p>}

                        <div className={styles.forgotRow}>
                            <a href="#" className={styles.forgotLink}>Forgot password?</a>
                        </div>

                        <button type="submit" className={styles.submitBtn} disabled={isLoading}>
                            {isLoading ? 'Signing In...' : 'Sign In'}
                        </button>
                    </form>

                    <div className={styles.divider}>
                        <span className={styles.dividerLine} />
                        <span className={styles.dividerText}>or</span>
                        <span className={styles.dividerLine} />
                    </div>

                    <button className={styles.oauthBtn} onClick={handleGoogleLogin}>
                        <span className={styles.oauthIcon}>G</span>
                        Continue with Google
                    </button>

                    <p className={styles.switchText}>
                        Don't have an account?{' '}
                        <Link to="/signup" className={styles.switchLink}>Sign up free</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
