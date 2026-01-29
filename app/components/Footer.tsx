import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={`container ${styles.footerGrid}`}>
                <div className={styles.footerCol}>
                    <h4>Silakaar</h4>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                        Connecting you with the best tailors for your perfect fit.
                    </p>
                </div>
                <div className={styles.footerCol}>
                    <h4>Explore</h4>
                    <ul>
                        <li><Link href="/fashion-store">Fashion Store</Link></li>
                        <li><Link href="/top-tailors">Top Tailors</Link></li>
                        <li><Link href="/search">Search</Link></li>
                    </ul>
                </div>
                <div className={styles.footerCol}>
                    <h4>Support</h4>
                    <ul>
                        <li><Link href="/customer-support">Customer Support</Link></li>
                        <li><Link href="/messages">Messages</Link></li>
                        <li><Link href="/login">Login</Link></li>
                    </ul>
                </div>
                <div className={styles.footerCol}>
                    <h4>Contact</h4>
                    <ul>
                        <li><a href="mailto:info@silakaar.com">info@silakaar.com</a></li>
                        <li><a href="#">Social Media</a></li>
                    </ul>
                </div>
            </div>
            <div className={styles.copyright}>
                &copy; {new Date().getFullYear()} Silakaar. All rights reserved.
            </div>
        </footer>
    );
}
