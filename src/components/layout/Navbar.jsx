import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import styles from './Navbar.module.css';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
            <div className={styles.inner}>
                <Link to="/" className={styles.logo}>
                    <span className={styles.logoIcon}>IF</span>
                    <span className={styles.logoText}>IdeaForge</span>
                </Link>

                <ul className={styles.links}>
                    <li>
                        <Link to="/ideavault" className={styles.link}>IdeaVault</Link>
                    </li>
                    <li>
                        <Link to="/about" className={styles.link}>About Us</Link>
                    </li>
                </ul>

                <div className={styles.actions}>
                    <Link to="/login" className={styles.ghostBtn}>Sign In</Link>
                    <Link to="/signup" className={styles.gradientBtn}>
                        Get Started Free
                    </Link>
                </div>

                <button
                    className={styles.hamburger}
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle menu"
                >
                    {menuOpen ? <X size={20} /> : <Menu size={20} />}
                </button>
            </div>

            {menuOpen && (
                <div className={styles.mobileMenu}>
                    <Link to="/ideavault" className={styles.mobileLink} onClick={() => setMenuOpen(false)}>
                        IdeaVault
                    </Link>
                    <Link to="/about" className={styles.mobileLink} onClick={() => setMenuOpen(false)}>
                        About Us
                    </Link>
                    <div className={styles.mobileActions}>
                        <Link to="/login" className={styles.ghostBtn}>Sign In</Link>
                        <Link to="/signup" className={styles.gradientBtn}>
                            Get Started Free
                        </Link>
                    </div>
                </div>
            )}
        </nav>
    );
}
