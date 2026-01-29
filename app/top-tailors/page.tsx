'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function TopTailors() {
    const [selectedTailor, setSelectedTailor] = useState<any>(null);
    const router = useRouter();

    const tailors = [
        {
            id: 1,
            name: 'Master Shafiq',
            rating: 4.9,
            specialty: 'Sherwani & Bespoke Suits',
            experience: '25 Years',
            location: 'DHA Phase 5, Lahore',
            avgPrice: 'Rs. 3500 - 15000',
            img: '/images/tailors/t1.avif',
            recentWork: ['/images/listings/l1.jpg', '/images/listings/l5.webp'],
            bio: 'Master Shafiq has been stitching premium men\'s wear since 1999. Known for his perfect fits and timely delivery.',
            deliveryTime: '5-7 Days',
            reviews: [
                { user: 'Ali K.', comment: 'Best sherwani I ever had.', rating: 5 },
                { user: 'Omer R.', comment: 'Excellent fitting.', rating: 5 },
                { user: 'Bilal A.', comment: 'Delivered before time, very professional.', rating: 5 }
            ]
        },
        {
            id: 2,
            name: 'Hina\'s Boutique',
            rating: 5.0,
            specialty: 'Bridal & Party Wear',
            experience: '12 Years',
            location: 'Clifton, Karachi',
            avgPrice: 'Rs. 8000 - 50000',
            img: '/images/tailors/t2.jpg',
            recentWork: ['/images/listings/l3.jpg', '/images/listings/l6.webp'],
            bio: 'Specializing in intricate bridal wear and party dresses. We bring your dream designs to life.',
            deliveryTime: '10-15 Days',
            reviews: [
                { user: 'Sana M.', comment: 'Loved my wedding dress!', rating: 5 },
                { user: 'Zara S.', comment: 'Beautiful intricate work.', rating: 5 },
                { user: 'Ayesha K.', comment: 'Hina understands exactly what you want.', rating: 5 }
            ]
        },
        {
            id: 3,
            name: 'Umer Darzi',
            rating: 4.8,
            specialty: 'Shalwar Kameez',
            experience: '18 Years',
            location: 'Satellite Town, Rawalpindi',
            avgPrice: 'Rs. 1500 - 4500',
            img: '/images/tailors/t3.jpg',
            recentWork: ['/images/listings/l4.jpg', '/images/listings/l2.avif'],
            bio: 'Expert in traditional Shalwar Kameez and Kurta layouts.',
            deliveryTime: '3-4 Days',
            reviews: [
                { user: 'Usman A.', comment: 'Very neat stitching.', rating: 4 },
                { user: 'Fahad R.', comment: 'Good value for money.', rating: 5 }
            ]
        },
        {
            id: 4,
            name: 'Faiza\'s Stitching',
            rating: 4.7,
            specialty: 'Ladies Casual & Formal',
            experience: '8 Years',
            location: 'F-10 Markaz, Islamabad',
            avgPrice: 'Rs. 2000 - 8000',
            img: '/images/tailors/t4.avif',
            recentWork: ['/images/listings/l2.avif', '/images/listings/l6.webp'],
            bio: 'Affordable and stylish designs for everyday wear.',
            deliveryTime: '2-4 Days',
            reviews: [
                { user: 'Nida H.', comment: 'Perfect for daily wear.', rating: 5 },
                { user: 'Saira B.', comment: 'Quick turnaround.', rating: 4 }
            ]
        },
        {
            id: 5,
            name: 'Royal Threads',
            rating: 4.9,
            specialty: 'Gents Kurta & Waistcoat',
            experience: '15 Years',
            location: 'Gulberg, Lahore',
            avgPrice: 'Rs. 2500 - 12000',
            img: '/images/tailors/t5.jpg',
            recentWork: ['/images/listings/l5.webp', '/images/listings/l1.jpg'],
            bio: 'Premium menswear for the modern gentleman.',
            deliveryTime: '5-7 Days',
            reviews: [
                { user: 'Hamza T.', comment: 'Classy designs.', rating: 5 },
                { user: 'Saad M.', comment: 'Fabric quality is top notch.', rating: 5 }
            ]
        },
    ];

    const handleChat = (tailorId: number) => {
        // In a real app, we would pass the ID to the messages page via query param or proper route
        router.push(`/messages?chatWith=${tailorId}`);
    };

    return (
        <div className="container" style={{ padding: '6rem 1rem' }}>
            <h1 className="section-title">Master Tailors of Pakistan</h1>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '3rem' }}>
                {tailors.map((tailor) => (
                    <div key={tailor.id} style={{
                        background: 'var(--surface)',
                        padding: '2rem',
                        borderRadius: 'var(--radius-md)',
                        boxShadow: 'var(--shadow-sm)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '1.5rem',
                        border: '1px solid var(--border)',
                        textAlign: 'center',
                        alignItems: 'center'
                    }}>
                        <div style={{ position: 'relative', width: '120px', height: '120px' }}>
                            <img src={tailor.img} alt={tailor.name} style={{
                                width: '100%', height: '100%',
                                borderRadius: '50%', objectFit: 'cover',
                                border: '4px solid var(--surface-alt)'
                            }} />
                            <div style={{
                                position: 'absolute', bottom: 0, right: 0,
                                background: 'var(--surface)', padding: '0.2rem 0.5rem',
                                borderRadius: '1rem', border: '1px solid var(--border)',
                                fontSize: '0.8rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '4px'
                            }}>
                                <span style={{ color: 'gold' }}>★</span> {tailor.rating}
                            </div>
                        </div>

                        <div>
                            <h3 style={{ fontSize: '1.5rem', margin: '0 0 0.5rem 0' }}>{tailor.name}</h3>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{tailor.avgPrice}</p>
                            <span style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: 'bold' }}>{tailor.reviews.length} Reviews</span>
                        </div>

                        <div style={{ display: 'flex', gap: '1rem', width: '100%' }}>
                            <button
                                className="btn btn-outline"
                                style={{ flex: 1 }}
                                onClick={() => handleChat(tailor.id)}
                            >
                                Contact
                            </button>
                            <button
                                className="btn btn-primary"
                                style={{ flex: 1 }}
                                onClick={() => setSelectedTailor(tailor)}
                            >
                                Profile
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Profile Modal */}
            {selectedTailor && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(5px)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    zIndex: 2000
                }} onClick={() => setSelectedTailor(null)}>
                    <div style={{
                        background: 'var(--surface)',
                        width: '90%', maxWidth: '800px',
                        maxHeight: '90vh', overflowY: 'auto',
                        borderRadius: 'var(--radius-lg)',
                        padding: '2.5rem',
                        position: 'relative'
                    }} onClick={e => e.stopPropagation()}>

                        <button
                            onClick={() => setSelectedTailor(null)}
                            style={{ position: 'absolute', top: '1rem', right: '1rem', border: 'none', background: 'transparent', fontSize: '1.5rem', cursor: 'pointer' }}
                        >✕</button>

                        <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', marginBottom: '2rem', borderBottom: '1px solid var(--border)', paddingBottom: '2rem' }}>
                            <img src={selectedTailor.img} alt={selectedTailor.name} style={{ width: '150px', height: '150px', borderRadius: '50%', objectFit: 'cover', border: '4px solid var(--surface-alt)' }} />
                            <div>
                                <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{selectedTailor.name}</h2>
                                <p style={{ color: 'var(--primary)', fontWeight: 'bold', marginBottom: '1rem' }}>{selectedTailor.specialty}</p>
                                <p style={{ marginBottom: '0.5rem' }}>📍 {selectedTailor.location}</p>
                                <p>⏳ Avg Delivery: <strong>{selectedTailor.deliveryTime}</strong></p>
                            </div>
                        </div>

                        <div style={{ marginBottom: '2rem' }}>
                            <h3>About</h3>
                            <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>{selectedTailor.bio}</p>
                        </div>

                        <div style={{ marginBottom: '2rem' }}>
                            <h3>Portfolio</h3>
                            <div style={{ display: 'flex', gap: '1rem', overflowX: 'auto', padding: '1rem 0' }}>
                                {selectedTailor.recentWork.map((img: string, i: number) => (
                                    <img key={i} src={img} alt="Portfolio" style={{ width: '200px', height: '250px', objectFit: 'cover', borderRadius: 'var(--radius-md)' }} />
                                ))}
                            </div>
                        </div>

                        <div style={{ marginBottom: '2rem' }}>
                            <h3>Client Reviews</h3>
                            {selectedTailor.reviews.length > 0 ? (
                                <div style={{ display: 'grid', gap: '1rem', marginTop: '1rem' }}>
                                    {selectedTailor.reviews.map((r: any, i: number) => (
                                        <div key={i} style={{ background: 'var(--surface-alt)', padding: '1rem', borderRadius: 'var(--radius-sm)' }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                                <strong>{r.user}</strong>
                                                <span style={{ color: 'gold' }}>{'★'.repeat(r.rating)}</span>
                                            </div>
                                            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>"{r.comment}"</p>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p style={{ color: 'var(--text-muted)' }}>No reviews yet.</p>
                            )}
                        </div>

                        <div style={{ textAlign: 'center' }}>
                            <button
                                className="btn btn-primary"
                                style={{ width: '100%', padding: '1rem' }}
                                onClick={() => handleChat(selectedTailor.id)}
                            >
                                Chat Now
                            </button>
                        </div>

                    </div>
                </div>
            )}
        </div>
    )
}
