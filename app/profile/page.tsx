'use client';
import { useState } from 'react';

export default function Profile() {
    const [isEditing, setIsEditing] = useState(false);
    const [profile, setProfile] = useState({
        name: 'John Doe',
        email: 'john.doe@example.com',
        username: 'johndoe123',
        bio: 'Fashion enthusiast giving you the best look.',
        phone: '+1 234 567 890'
    });

    return (
        <div className="container" style={{ padding: '4rem 1rem', maxWidth: '800px' }}>
            <h1 className="section-title">My Profile</h1>

            <div style={{ background: 'var(--surface)', padding: '3rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)', border: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', marginBottom: '3rem' }}>
                    <div style={{ width: '100px', height: '100px', borderRadius: '50%', overflow: 'hidden', border: '4px solid var(--surface-alt)' }}>
                        <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop" alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <div>
                        <h2>{profile.name}</h2>
                        <p style={{ color: 'var(--text-muted)' }}>@{profile.username}</p>
                    </div>
                    <button
                        className="btn btn-outline"
                        style={{ marginLeft: 'auto' }}
                        onClick={() => setIsEditing(!isEditing)}
                    >
                        {isEditing ? 'Save Changes' : 'Edit Profile'}
                    </button>
                </div>

                <div style={{ display: 'grid', gap: '1.5rem' }}>
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Display Name</label>
                        <input
                            type="text"
                            value={profile.name}
                            disabled={!isEditing}
                            onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                            style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', background: isEditing ? 'white' : 'var(--surface-alt)' }}
                        />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Username</label>
                            <input
                                type="text"
                                value={profile.username}
                                disabled
                                style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', background: 'var(--surface-alt)', cursor: 'not-allowed' }}
                            />
                            <small style={{ color: 'var(--text-muted)' }}>Cannot be changed</small>
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Email</label>
                            <input
                                type="email"
                                value={profile.email}
                                disabled
                                style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', background: 'var(--surface-alt)', cursor: 'not-allowed' }}
                            />
                            <small style={{ color: 'var(--text-muted)' }}>Cannot be changed</small>
                        </div>
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Bio</label>
                        <textarea
                            value={profile.bio}
                            disabled={!isEditing}
                            rows={4}
                            onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                            style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', background: isEditing ? 'white' : 'var(--surface-alt)' }}
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}
