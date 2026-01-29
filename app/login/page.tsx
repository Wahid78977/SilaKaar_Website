'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

import { useAuth } from '../context/AuthContext';

export default function Login() {
    const [isLogin, setIsLogin] = useState(true);
    // Role selection is only for "Connect as Tailor" during signup context, 
    // but for login we will detect based on email for this demo.
    const [role, setRole] = useState('customer');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const router = useRouter();
    const { login } = useAuth();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (isLogin) {
            // Hardcoded credentials for Demo
            if (email === 'tailor@silakaar.com' && password === 'tailor123') {
                login('tailor@silakaar.com', 'tailor', 'Master Tailor');
                router.push('/dashboard');
            } else if (email === 'customer@silakaar.com' && password === 'user123') {
                login('customer@silakaar.com', 'customer', 'John Doe');
                router.push('/');
            } else {
                setError('Invalid credentials. Use demo accounts.');
            }
        } else {
            // Mock Signup
            // In a real app, we would send this to backend.
            const assignedRole = role as 'customer' | 'tailor';
            login(email, assignedRole, 'New User');
            router.push('/');
        }
    };

    return (
        <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--surface-alt)' }}>
            <div style={{ background: 'var(--surface)', padding: '3rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)', width: '100%', maxWidth: '400px', border: '1px solid var(--border)' }}>

                <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    {isLogin ? 'Welcome Back' : 'Create Account'}
                </h2>

                {error && (
                    <div style={{ color: 'red', marginBottom: '1rem', textAlign: 'center', fontSize: '0.9rem' }}>
                        {error}
                    </div>
                )}

                {!isLogin && (
                    <div style={{ display: 'flex', background: 'var(--surface-alt)', padding: '0.5rem', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem' }}>
                        <button
                            style={{ flex: 1, padding: '0.5rem', borderRadius: 'var(--radius-sm)', background: role === 'customer' ? 'var(--surface)' : 'transparent', boxShadow: role === 'customer' ? 'var(--shadow-sm)' : 'none' }}
                            onClick={() => setRole('customer')}
                        >Customer</button>
                        <button
                            style={{ flex: 1, padding: '0.5rem', borderRadius: 'var(--radius-sm)', background: role === 'tailor' ? 'var(--surface)' : 'transparent', boxShadow: role === 'tailor' ? 'var(--shadow-sm)' : 'none' }}
                            onClick={() => setRole('tailor')}
                        >Tailor</button>
                    </div>
                )}

                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1rem', background: 'var(--surface-alt)', padding: '0.5rem', borderRadius: '4px' }}>
                    <p><strong>Demo Credentials:</strong></p>
                    <p>Customer: customer@silakaar.com / user123</p>
                    <p>Tailor: tailor@silakaar.com / tailor123</p>
                </div>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {!isLogin && (
                        <input type="text" placeholder="Full Name" required style={{ padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }} />
                    )}
                    <input
                        type="email"
                        placeholder="Email Address"
                        required
                        style={{ padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        required
                        style={{ padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    <button className="btn btn-primary" style={{ marginTop: '1rem' }}>
                        {isLogin ? 'Login' : `Register as ${role === 'tailor' ? 'Tailor' : 'Customer'}`}
                    </button>
                </form>

                <p style={{ textAlign: 'center', marginTop: '1.5rem', color: 'var(--text-muted)' }}>
                    {isLogin ? "Don't have an account? " : "Already have an account? "}
                    <button
                        onClick={() => setIsLogin(!isLogin)}
                        style={{ color: 'var(--primary)', fontWeight: 'bold' }}
                    >
                        {isLogin ? 'Sign Up' : 'Login'}
                    </button>
                </p>

            </div>
        </div>
    )
}
