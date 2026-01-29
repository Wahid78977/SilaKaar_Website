'use client';
import { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

export default function FashionStore() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <FashionStoreContent />
        </Suspense>
    );
}

function FashionStoreContent() {
    const [showTryOn, setShowTryOn] = useState<boolean>(false);
    const [selectedItem, setSelectedItem] = useState<any>(null);
    const [isGenerating, setIsGenerating] = useState(false);
    const router = useRouter();
    const searchParams = useSearchParams();
    const searchQuery = searchParams.get('search')?.toLowerCase() || '';

    // Mock data with Images
    const items = [
        { id: 1, name: 'Royal Sherwani', price: 'Rs. 15,000', tailor: 'Master Shafiq', tailorId: 1, img: '/images/listings/l1.jpg', rating: 4.8, desc: 'Premium velvet fabric with intricate gold embroidery.', reviews: 124, orders: 450 },
        { id: 2, name: 'Summer Lawn Suit', price: 'Rs. 4,500', tailor: 'Hina\'s Boutique', tailorId: 2, img: '/images/listings/l2.avif', rating: 4.7, desc: 'Breathable 3-piece unstitched lawn suit with chiffon dupatta.', reviews: 89, orders: 320 },
        { id: 3, name: 'Designer Lehenga', price: 'Rs. 45,000', tailor: 'Hina\'s Boutique', tailorId: 2, img: '/images/listings/l3.jpg', rating: 4.9, desc: 'Heavy embellished bridal lehenga for wedding season.', reviews: 56, orders: 120 },
        { id: 4, name: 'Casual Kurta', price: 'Rs. 2,200', tailor: 'Umer Darzi', tailorId: 3, img: '/images/listings/l4.jpg', rating: 4.6, desc: 'Cotton blend kurta suitable for everyday office wear.', reviews: 210, orders: 890 },
        { id: 5, name: 'Formal Waistcoat', price: 'Rs. 3,000', tailor: 'Royal Threads', tailorId: 5, img: '/images/listings/l5.webp', rating: 4.7, desc: 'Jamawar waistcoat to complement your shalwar kameez.', reviews: 145, orders: 560 },
        { id: 6, name: 'Silk Saree', price: 'Rs. 12,000', tailor: 'Faiza\'s Stitching', tailorId: 4, img: '/images/listings/l6.webp', rating: 4.8, desc: 'Pure silk saree with hand-printed borders.', reviews: 78, orders: 230 },
    ];

    const filteredItems = items.filter(item =>
        item.name.toLowerCase().includes(searchQuery) ||
        item.desc.toLowerCase().includes(searchQuery) ||
        item.tailor.toLowerCase().includes(searchQuery)
    );

    const handleGenerate = () => {
        setIsGenerating(true);
        // Simulate Gemini API call
        setTimeout(() => {
            setIsGenerating(false);
            alert("This is a simulation. In a real app, this would call Gemini API to merge the clothing item with your uploaded photo.");
        }, 2000);
    }

    const handleGetOne = (item: any) => {
        router.push(`/messages?chatWith=${item.tailorId}&autoSend=true&img=${encodeURIComponent(item.img)}&text=I want that dress`);
    };

    return (
        <div className="container" style={{ padding: '4rem 1rem' }}>
            <header style={{ marginBottom: '4rem', textAlign: 'center' }}>
                <h1 className="section-title" style={{ marginBottom: '1rem' }}>Curated Collections</h1>
                <p style={{ color: 'var(--text-muted)' }}>Discover unique designs from top tailors. Try before you buy with AI.</p>
                {searchQuery && (
                    <p style={{ marginTop: '1rem', color: 'var(--primary)', fontWeight: 'bold' }}>
                        Showing results for: "{searchQuery}"
                    </p>
                )}
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2.5rem' }}>
                {filteredItems.length > 0 ? (
                    filteredItems.map(item => (
                        <div key={item.id} style={{
                            background: 'var(--surface)',
                            borderRadius: 'var(--radius-md)',
                            overflow: 'hidden',
                            boxShadow: 'var(--shadow-sm)',
                            display: 'flex',
                            flexDirection: 'column',
                            transition: 'transform 0.2s',
                            border: '1px solid var(--border)'
                        }}>
                            <div style={{ height: '350px', background: 'var(--surface-alt)', position: 'relative' }}>
                                <img src={item.img} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} />
                                <span style={{ position: 'absolute', bottom: '1rem', right: '1rem', background: 'rgba(255,255,255,0.9)', padding: '0.25rem 0.5rem', fontSize: '0.75rem', fontWeight: 'bold', textTransform: 'uppercase', borderRadius: '4px' }}>
                                    {item.tailor}
                                </span>
                            </div>
                            <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '0.5rem' }}>
                                    <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold', margin: 0 }}>{item.name}</h3>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.85rem' }}>
                                        <span style={{ color: 'gold' }}>★</span>
                                        <span>{item.rating}</span>
                                    </div>
                                </div>

                                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem', lineHeight: '1.5', height: '2.8rem', overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
                                    {item.desc}
                                </p>

                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                                    <span>{item.reviews} Reviews</span>
                                    <span>{item.orders} Sold</span>
                                </div>

                                <div style={{ marginTop: 'auto', display: 'flex', gap: '0.8rem', flexDirection: 'column' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <p style={{ color: 'var(--primary)', fontWeight: 'bold', fontSize: '1.4rem' }}>{item.price}</p>
                                    </div>
                                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                                        <button
                                            style={{
                                                flex: 1,
                                                padding: '0.6rem',
                                                border: '1px solid var(--primary)',
                                                background: 'transparent',
                                                color: 'var(--primary)',
                                                borderRadius: '4px',
                                                cursor: 'pointer',
                                                fontWeight: '600'
                                            }}
                                            onClick={() => { setSelectedItem(item); setShowTryOn(true); }}
                                        >
                                            ✨ Try On
                                        </button>
                                        <button
                                            style={{
                                                flex: 1,
                                                padding: '0.6rem',
                                                background: 'linear-gradient(90deg, #f777e8 0%, #f4bc2f 100%)',
                                                color: 'white',
                                                border: 'none',
                                                borderRadius: '4px',
                                                cursor: 'pointer',
                                                fontWeight: '600'
                                            }}
                                            onClick={() => handleGetOne(item)}
                                        >
                                            Get One
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '4rem', color: 'var(--text-muted)' }}>
                        <h3>No designs found matching "{searchQuery}"</h3>
                        <p>Try searching for a different style, fabric, or tailor.</p>
                        <button
                            className="btn btn-primary"
                            style={{ marginTop: '1rem' }}
                            onClick={() => router.push('/fashion-store')}
                        >
                            View All Designs
                        </button>
                    </div>
                )}
            </div>

            {showTryOn && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    background: 'rgba(0,0,0,0.8)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    zIndex: 2000,
                    backdropFilter: 'blur(5px)'
                }}>
                    <div style={{
                        background: 'var(--surface)',
                        padding: '2rem',
                        borderRadius: 'var(--radius-lg)',
                        maxWidth: '500px',
                        width: '90%',
                        animation: 'fadeIn 0.3s ease'
                    }}>
                        <h2 style={{ marginBottom: '1rem' }}>Virtual Try On <span style={{ fontSize: '0.8em', color: 'var(--secondary)' }}>(Powered by Gemini)</span></h2>
                        <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                            See how <strong>{selectedItem?.name}</strong> looks on you using advanced AI generation.
                        </p>

                        <div style={{
                            margin: '2rem 0',
                            padding: '3rem',
                            border: '2px dashed var(--border)',
                            borderRadius: 'var(--radius-md)',
                            textAlign: 'center',
                            background: 'var(--surface-alt)',
                            cursor: 'pointer'
                        }}>
                            <span style={{ fontSize: '2rem', display: 'block', marginBottom: '1rem' }}>📷</span>
                            <p>Upload your full-body photo</p>
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>JPG or PNG, max 5MB</p>
                        </div>

                        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                            <button className="btn btn-outline" onClick={() => setShowTryOn(false)} disabled={isGenerating}>Close</button>
                            <button
                                className="btn btn-primary"
                                onClick={handleGenerate}
                                disabled={isGenerating}
                            >
                                {isGenerating ? 'Processing...' : 'Generate Look'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
