import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, LogOut, User, Bookmark } from 'lucide-react';
import styles from './Navbar.module.css';
import { useAuth } from '../../context/AuthContext';

export default function Navbar() {
    const { user, logout } = useAuth();
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [userMenuOpen, setUserMenuOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    // Close user menu when clicking outside
    useEffect(() => {
        if (!userMenuOpen) return;
        const closeMenu = () => setUserMenuOpen(false);
        window.addEventListener('click', closeMenu);
        return () => window.removeEventListener('click', closeMenu);
    }, [userMenuOpen]);

    return (
        <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
            <div className={styles.inner}>
                <Link to="/" className={styles.logo}>
                    <span className={styles.logoIcon}>IF</span>
                    <span className={styles.logoText}>IdeaForge</span>
                </Link>

                <ul className={styles.links}>
                    <li>
                        <Link to="/ideagen" className={styles.link}>IdeaGen</Link>
                    </li>
                    <li>
                        <Link to="/ideavault" className={styles.link}>IdeaVault</Link>
                    </li>
                    <li>
                        <Link to="/about" className={styles.link}>About Us</Link>
                    </li>
                </ul>

                <div className={styles.actions}>
                    {user ? (
                        <div className={styles.userMenu} onClick={(e) => { e.stopPropagation(); setUserMenuOpen(!userMenuOpen); }}>
                            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-10 border border-brand-20 text-brand-green hover:bg-brand-20 transition-all">
                                <User size={16} />
                                <span className="text-sm font-medium">{user.displayName || 'Developer'}</span>
                            </div>

                            {userMenuOpen && (
                                <div className={styles.dropdown}>
                                    <Link to="/saved" className={styles.dropdownItem}>
                                        <Bookmark size={16} />
                                        <span>My Ideas</span>
                                    </Link>
                                    <div className={styles.divider} />
                                    <button
                                        onClick={logout}
                                        className={styles.dropdownItem}
                                    >
                                        <LogOut size={16} />
                                        <span>Logout</span>
                                    </button>
                                </div>
                            )}
                        </div>
                    ) : (
                        <>
                            <Link to="/login" className={styles.ghostBtn}>Sign In</Link>
                            <Link to="/signup" className={styles.gradientBtn}>
                                Get Started Free
                            </Link>
                        </>
                    )}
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
                    <Link to="/ideagen" className={styles.mobileLink} onClick={() => setMenuOpen(false)}>
                        IdeaGen
                    </Link>
                    <Link to="/ideavault" className={styles.mobileLink} onClick={() => setMenuOpen(false)}>
                        IdeaVault
                    </Link>
                    <Link to="/about" className={styles.mobileLink} onClick={() => setMenuOpen(false)}>
                        About Us
                    </Link>
                    {user && (
                        <Link to="/saved" className={styles.mobileLink} onClick={() => setMenuOpen(false)}>
                            My Ideas
                        </Link>
                    )}
                    <div className={styles.mobileActions}>
                        {user ? (
                            <button onClick={() => { logout(); setMenuOpen(false); }} className={styles.gradientBtn}>
                                Logout ({user.displayName || 'Developer'})
                            </button>
                        ) : (
                            <>
                                <Link to="/login" className={styles.ghostBtn} onClick={() => setMenuOpen(false)}>Sign In</Link>
                                <Link to="/signup" className={styles.gradientBtn} onClick={() => setMenuOpen(false)}>
                                    Get Started Free
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
}
