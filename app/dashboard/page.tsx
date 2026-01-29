'use client';
import { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

export default function TailorDashboard() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <TailorDashboardContent />
        </Suspense>
    );
}

function TailorDashboardContent() {
    const searchParams = useSearchParams();
    const tabParam = searchParams.get('tab');
    const [activeTab, setActiveTab] = useState('overview');

    useEffect(() => {
        if (tabParam) {
            setActiveTab(tabParam.toLowerCase());
        }
    }, [tabParam]);

    const [listings, setListings] = useState([
        { id: 1, title: 'Royal Sherwani', price: 'Rs. 15,000', views: 1200, clicks: 450, orders: 12, img: '/images/listings/l1.jpg' },
        { id: 2, title: 'Velvet Shawl', price: 'Rs. 5,000', views: 800, clicks: 200, orders: 8, img: '/images/listings/l2.avif' },
    ]);

    const [isAdding, setIsAdding] = useState(false);
    const [newListing, setNewListing] = useState({ title: '', price: '', img: '' });

    const handleAddListing = (e: React.FormEvent) => {
        e.preventDefault();
        const newItem = {
            id: Date.now(),
            title: newListing.title,
            price: `Rs. ${newListing.price}`,
            views: 0,
            clicks: 0,
            orders: 0,
            img: newListing.img || '/images/listings/l3.jpg' // Default or uploaded
        };
        setListings([...listings, newItem]);
        setIsAdding(false);
        setNewListing({ title: '', price: '', img: '' });
    };

    const stats = [
        { label: 'Total Earnings', value: 'Rs. 124,500', change: '+12%' },
        { label: 'Active Orders', value: '8', change: '+2' },
        { label: 'Success Score', value: '98%', change: '+1%' },
        { label: 'Profile Views', value: '1.2k', change: '+15%' },
    ];

    const orders = [
        { id: '#1023', customer: 'Ahmed Khan', item: 'Custom Sherwani', status: 'In Progress', deadline: '2 Days', price: 'Rs. 25,000' },
        { id: '#1024', customer: 'Fatima Ali', item: 'Bridal Lehenga', status: 'Pending', deadline: '5 Days', price: 'Rs. 85,000' },
        { id: '#1025', customer: 'Bilal Sheikh', item: 'Shalwar Kameez', status: 'Completed', deadline: 'Yesterday', price: 'Rs. 4,500' },
    ];

    return (
        <div className="container" style={{ padding: '2rem 1rem' }}>
            <h1 className="section-title">Tailor Dashboard</h1>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', marginBottom: '3rem' }}>
                {stats.map((s, i) => (
                    <div key={i} style={{ background: 'var(--surface)', padding: '1.5rem', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border)' }}>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{s.label}</p>
                        <h3 style={{ fontSize: '2rem', margin: '0.5rem 0' }}>{s.value}</h3>
                        <span style={{ color: 'var(--success)', fontSize: '0.8rem' }}>{s.change} this month</span>
                    </div>
                ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 3fr', gap: '2rem' }}>
                {/* Sidebar Navigation */}
                <div style={{ background: 'var(--surface)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', overflow: 'hidden', height: 'fit-content' }}>
                    {['Overview', 'Orders', 'My Listings', 'Wallet', 'Settings'].map(tab => (
                        <button
                            key={tab}
                            onClick={() => { setActiveTab(tab.toLowerCase()); setIsAdding(false); }}
                            style={{
                                display: 'block',
                                width: '100%',
                                textAlign: 'left',
                                padding: '1rem 1.5rem',
                                background: activeTab === tab.toLowerCase() ? 'var(--primary)' : 'transparent',
                                color: activeTab === tab.toLowerCase() ? 'white' : 'var(--text)',
                                borderBottom: '1px solid var(--border)'
                            }}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Main Content Area */}
                <div style={{ background: 'var(--surface)', borderRadius: 'var(--radius-lg)', padding: '2rem', boxShadow: 'var(--shadow-sm)', minHeight: '400px' }}>
                    {activeTab === 'overview' && (
                        <div>
                            <h3>Recent Activity</h3>
                            <p style={{ color: 'var(--text-muted)' }}>You have 3 new messages from potential customers.</p>
                            {/* Graphs mock could go here */}
                        </div>
                    )}

                    {activeTab === 'orders' && (
                        <div>
                            <h3>Ongoing Orders</h3>
                            <table style={{ width: '100%', marginTop: '1rem', borderCollapse: 'collapse' }}>
                                <thead>
                                    <tr style={{ textAlign: 'left', borderBottom: '2px solid var(--border)' }}>
                                        <th style={{ padding: '0.5rem' }}>Order ID</th>
                                        <th style={{ padding: '0.5rem' }}>Customer</th>
                                        <th style={{ padding: '0.5rem' }}>Item</th>
                                        <th style={{ padding: '0.5rem' }}>Deadline</th>
                                        <th style={{ padding: '0.5rem' }}>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {orders.map(o => (
                                        <tr key={o.id} style={{ borderBottom: '1px solid var(--border)' }}>
                                            <td style={{ padding: '1rem 0.5rem' }}>{o.id}</td>
                                            <td style={{ padding: '1rem 0.5rem' }}>{o.customer}</td>
                                            <td style={{ padding: '1rem 0.5rem' }}>{o.item}</td>
                                            <td style={{ padding: '1rem 0.5rem', color: 'var(--error)' }}>{o.deadline}</td>
                                            <td style={{ padding: '1rem 0.5rem' }}>
                                                <Link href="/messages" className="btn btn-outline" style={{ fontSize: '0.8rem', padding: '0.25rem 0.75rem' }}>Chat</Link>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {activeTab === 'my listings' && (
                        <div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                                <h3>My Listings</h3>
                                {!isAdding && (
                                    <button className="btn btn-primary" onClick={() => setIsAdding(true)}>+ Add New Listing</button>
                                )}
                            </div>

                            {isAdding ? (
                                <form onSubmit={handleAddListing} style={{ maxWidth: '500px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                    <div>
                                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Title</label>
                                        <input
                                            type="text"
                                            required
                                            value={newListing.title}
                                            onChange={e => setNewListing({ ...newListing, title: e.target.value })}
                                            style={{ width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid var(--border)' }}
                                            placeholder="e.g. Wedding Sherwani"
                                        />
                                    </div>
                                    <div>
                                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Price (Rs)</label>
                                        <input
                                            type="number"
                                            required
                                            value={newListing.price}
                                            onChange={e => setNewListing({ ...newListing, price: e.target.value })}
                                            style={{ width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid var(--border)' }}
                                            placeholder="e.g. 5000"
                                        />
                                    </div>
                                    {/* Simplified Image Upload Simulation */}
                                    <div>
                                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Image</label>
                                        <div style={{ border: '2px dashed var(--border)', padding: '2rem', textAlign: 'center', borderRadius: '4px', cursor: 'pointer' }}>
                                            <p>Click to upload image</p>
                                            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>(Simulation: Will use default image)</span>
                                        </div>
                                    </div>
                                    <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                                        <button type="submit" className="btn btn-primary">Publish Listing</button>
                                        <button type="button" className="btn btn-outline" onClick={() => setIsAdding(false)}>Cancel</button>
                                    </div>
                                </form>
                            ) : (
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1.5rem' }}>
                                    {listings.map((l: any) => (
                                        <div key={l.id} style={{ border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
                                            <div style={{ height: '150px', background: '#eee' }}>
                                                <img src={l.img} alt={l.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                            </div>
                                            <div style={{ padding: '1rem' }}>
                                                <h4 style={{ marginBottom: '0.5rem' }}>{l.title}</h4>
                                                <p style={{ fontWeight: 'bold', color: 'var(--primary)', marginBottom: '1rem' }}>{l.price}</p>

                                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                                                    <div style={{ textAlign: 'center' }}>
                                                        <strong>{l.views}</strong><br />Views
                                                    </div>
                                                    <div style={{ textAlign: 'center' }}>
                                                        <strong>{l.clicks}</strong><br />Clicks
                                                    </div>
                                                    <div style={{ textAlign: 'center' }}>
                                                        <strong>{l.orders}</strong><br />Orders
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'wallet' && (
                        <div>
                            <h3>Wallet Balance</h3>
                            <h2 style={{ fontSize: '3rem', color: 'var(--primary)' }}>Rs. 24,500</h2>
                            <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                                <button className="btn btn-primary">Withdraw Funds</button>
                                <button className="btn btn-outline">Transaction History</button>
                            </div>
                        </div>
                    )}

                    {activeTab === 'settings' && (
                        <div style={{ maxWidth: '600px' }}>
                            <h3>Shop Settings</h3>
                            <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '1.5rem' }}>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem' }}>Shop Name</label>
                                    <input type="text" defaultValue="Master Tailor" style={{ width: '100%', padding: '0.8rem', borderRadius: '4px', border: '1px solid var(--border)' }} />
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem' }}>Location</label>
                                    <input type="text" defaultValue="Lahore, Pakistan" style={{ width: '100%', padding: '0.8rem', borderRadius: '4px', border: '1px solid var(--border)' }} />
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem' }}>Contact Phone</label>
                                    <input type="text" defaultValue="+92 300 1234567" style={{ width: '100%', padding: '0.8rem', borderRadius: '4px', border: '1px solid var(--border)' }} />
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <input type="checkbox" id="notif" defaultChecked />
                                    <label htmlFor="notif">Receive email notifications for new orders</label>
                                </div>
                                <button type="button" className="btn btn-primary" onClick={() => alert('Settings Saved!')} style={{ width: 'fit-content' }}>Save Changes</button>
                            </form>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
