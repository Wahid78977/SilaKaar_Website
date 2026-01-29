'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import styles from './Navbar.module.css';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const { user, logout, viewMode, setViewMode } = useAuth();
    const router = useRouter();

    // Mode switching is now handled by login/authentication state
    const [searchQuery, setSearchQuery] = useState('');

    const handleSearch = () => {
        if (searchQuery.trim()) {
            router.push(`/fashion-store?search=${encodeURIComponent(searchQuery)}`);
            setIsOpen(false); // Close mobile menu if open
        }
    };

    return (
        <nav className={styles.navbar}>
            <div className={`container ${styles.navContainer}`}>
                <Link href="/" className={styles.logo}>
                    <img src="/images/logo/Logo.png" alt="Silakaar" style={{ height: '50px', width: 'auto' }} />
                </Link>

                <div className={styles.mobileToggle} onClick={() => setIsOpen(!isOpen)}>
                    ☰
                </div>

                <div className={`${styles.navMenu} ${isOpen ? styles.open : ''}`}>
                    {viewMode === 'tailor' ? (
                        /* Tailor Navigation */
                        <>
                            <Link href="/dashboard" className={styles.navLink}>Dashboard</Link>
                            <Link href="/profile" className={styles.navLink}>Profile</Link>
                            <Link href="/messages" className={styles.navLink}>Orders & Messages</Link>
                            <Link href="/customer-support" className={styles.navLink}>Help Center</Link>
                        </>
                    ) : (
                        /* Customer Navigation */
                        <>
                            <Link href="/" className={styles.navLink}>Home</Link>
                            <Link href="/fashion-store" className={styles.navLink}>Fashion Store</Link>
                            <Link href="/top-tailors" className={styles.navLink}>Top Tailors</Link>
                            <Link href="/messages" className={styles.navLink}>Messages</Link>
                            <Link href="/customer-support" className={styles.navLink}>Support</Link>
                        </>
                    )}

                    <div className={styles.searchBar}>
                        <input
                            type="text"
                            placeholder="Search..."
                            className={styles.searchInput}
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                        />
                        <span onClick={handleSearch} style={{ cursor: 'pointer' }}>🔍</span>
                    </div>

                    <div className={styles.actions} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        {/* Role-based view is now handled automatically by login, switch button removed per request */}

                        {user ? (
                            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                <span style={{ fontSize: '0.9rem' }}>{user.name}</span>
                                <button
                                    onClick={logout}
                                    className="btn btn-primary"
                                    style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}
                                >
                                    Logout
                                </button>
                            </div>
                        ) : (
                            <Link href="/login" className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>
                                Login / Signup
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}
