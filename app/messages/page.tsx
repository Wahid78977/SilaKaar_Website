'use client';
import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { useAuth } from '../context/AuthContext';

export default function Messages() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <MessagesContent />
        </Suspense>
    );
}

function MessagesContent() {
    const { viewMode } = useAuth();
    const searchParams = useSearchParams();
    const chatWith = searchParams.get('chatWith');
    const autoSend = searchParams.get('autoSend');
    const refImage = searchParams.get('img');
    const refText = searchParams.get('text');

    // Default to Customer View (Tailor Contacts)
    const customerContacts = [
        { id: 1, name: 'Master Shafiq', lastMsg: 'Yes, absolutely...', time: '10:05 AM', online: true, img: '/images/tailors/t1.avif' },
        { id: 2, name: 'Hina\'s Boutique', lastMsg: 'The measurements look good.', time: 'Yesterday', online: false, img: '/images/tailors/t2.jpg' },
        { id: 3, name: 'Umer Darzi', lastMsg: 'I will start tomorrow.', time: '2 days ago', online: true, img: '/images/tailors/t3.jpg' },
        { id: 4, name: 'Faiza\'s Stitching', lastMsg: 'Can you send the reference?', time: '1 week ago', online: true, img: '/images/tailors/t4.avif' },
        { id: 5, name: 'Royal Threads', lastMsg: 'Material is available.', time: 'Just now', online: false, img: '/images/tailors/t5.jpg' },
    ];

    // Tailor View (Client Contacts)
    const tailorContacts = [
        { id: 101, name: 'John Doe', lastMsg: 'When will it be ready?', time: '10:30 AM', online: true, img: '/images/users/u1.jpg' },
        { id: 102, name: 'Sarah Khan', lastMsg: 'I loved the fitting!', time: 'Yesterday', online: false, img: '/images/users/u2.jpg' },
        { id: 103, name: 'Bilal Ahmed', lastMsg: 'Can we change the thread color?', time: '2 days ago', online: true, img: '/images/users/u1.jpg' },
    ];

    const [contacts, setContacts] = useState<any[]>([]);
    const [activeChatId, setActiveChatId] = useState<number>(0);
    const [input, setInput] = useState('');
    const [messages, setMessages] = useState<any>({});

    const [isOfferModalOpen, setIsOfferModalOpen] = useState(false);
    const [offerDetails, setOfferDetails] = useState({ item: '', price: '', deadline: '' });

    // Initialize based on View Mode
    useEffect(() => {
        if (viewMode === 'tailor') {
            setContacts(tailorContacts);
            setActiveChatId(101);
            setMessages({
                101: [ // Chat with John Doe
                    { id: 1, text: "When will my suit be ready?", sender: 'them', time: '10:00 AM' },
                    { id: 2, text: "It is in the final stitching phase.", sender: 'me', time: '10:15 AM' },
                    { id: 3, text: "When will it be ready?", sender: 'them', time: '10:30 AM' }
                ],
                102: [ // Chat with Sarah
                    { id: 1, text: "Thank you so much!", sender: 'them', time: 'Yesterday' },
                    { id: 2, text: "You are welcome!", sender: 'me', time: 'Yesterday' },
                    { id: 3, text: "I loved the fitting!", sender: 'them', time: 'Yesterday' }
                ]
            });
        } else {
            setContacts(customerContacts);
            setActiveChatId(1); // Default to Master Shafiq
            setMessages({
                1: [
                    { id: 1, text: "Hi, I love your design! Can you make it in blue?", sender: 'me', time: '10:00 AM' },
                    { id: 2, text: "Hello! Yes, absolutely. I have a navy blue silk available.", sender: 'them', time: '10:05 AM' }
                ],
                2: [
                    { id: 1, text: "Is my dress ready?", sender: 'me', time: 'Yesterday' },
                    { id: 2, text: "Almost! Just finishing touches.", sender: 'them', time: 'Yesterday' }
                ]
            });
        }
    }, [viewMode]);

    // Handle incoming chat request
    useEffect(() => {
        if (chatWith) {
            const id = parseInt(chatWith);
            const exists = contacts.find(c => c.id === id);
            if (exists) {
                setActiveChatId(id);

                // Handle Auto-send with Image
                if (autoSend === 'true' && (refText || refImage)) {
                    setMessages((prev: any) => {
                        const currentChat = prev[id] || [];
                        const lastMsg = currentChat[currentChat.length - 1];

                        // Simple de-duplication to prevent double-send in Strict Mode
                        if (lastMsg && lastMsg.text === refText && lastMsg.img === refImage) {
                            return prev;
                        }

                        const newMsg = {
                            id: Date.now(),
                            text: refText || '',
                            img: refImage || undefined,
                            sender: 'me',
                            time: 'Now'
                        };

                        return {
                            ...prev,
                            [id]: [...currentChat, newMsg]
                        };
                    });
                }
            }
        }
    }, [chatWith, autoSend, refImage, refText, contacts]); // Dependencies updated

    const currentMessages = messages[activeChatId] || [];

    const handleSend = () => {
        if (!input.trim()) return;
        const newMsg = { id: Date.now(), text: input, sender: 'me', time: 'Now' };
        setMessages({
            ...messages,
            [activeChatId]: [...(messages[activeChatId] || []), newMsg]
        });
        setInput('');
    };

    const handleSendOffer = () => {
        const newMsg = {
            id: Date.now(),
            text: `CUSTOM OFFER: ${offerDetails.item} for Rs. ${offerDetails.price}. Deadline: ${offerDetails.deadline}`,
            sender: 'me',
            time: 'Now',
            isOffer: true,
            offer: offerDetails
        };
        setMessages({
            ...messages,
            [activeChatId]: [...(messages[activeChatId] || []), newMsg]
        });
        setIsOfferModalOpen(false);
        setOfferDetails({ item: '', price: '', deadline: '' });
    };

    return (
        <div className="container" style={{ padding: '2rem 1rem', height: 'calc(100vh - 100px)', display: 'grid', gridTemplateColumns: 'minmax(250px, 300px) 1fr', gap: '2rem' }}>
            {/* Sidebar */}
            <div style={{ background: 'var(--surface)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', overflow: 'hidden', display: 'flex', flexDirection: 'column', border: '1px solid var(--border)' }}>
                <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border)' }}>
                    <h3>Messages</h3>
                </div>
                <div style={{ overflowY: 'auto', flex: 1 }}>
                    {contacts.map(c => (
                        <div key={c.id}
                            onClick={() => setActiveChatId(c.id)}
                            style={{
                                padding: '1rem',
                                borderBottom: '1px solid var(--border)',
                                cursor: 'pointer',
                                background: activeChatId === c.id ? 'var(--surface-alt)' : 'transparent'
                            }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                <strong style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    {c.name}
                                    {c.online && <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--success)' }}></span>}
                                </strong>
                                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{c.time}</span>
                            </div>
                            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{c.lastMsg}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Chat Window */}
            <div style={{ background: 'var(--surface)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', display: 'flex', flexDirection: 'column', border: '1px solid var(--border)', position: 'relative' }}>
                <div style={{ padding: '1rem 1.5rem', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <img
                            src={contacts.find(c => c.id === activeChatId)?.img || ''}
                            alt="avatar"
                            style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }}
                        />
                        <div>
                            <h4>{contacts.find(c => c.id === activeChatId)?.name}</h4>
                            <span style={{ fontSize: '0.8rem', color: 'var(--success)' }}>Online • End-to-End Encrypted</span>
                        </div>
                    </div>
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                        {viewMode === 'tailor' && (
                            <button className="btn btn-outline" style={{ fontSize: '0.8rem', padding: '0.25rem 0.5rem' }} onClick={() => setIsOfferModalOpen(true)}>+ Send Offer</button>
                        )}
                        <button title="Video Call">📹</button>
                        <button title="Voice Call">📞</button>
                    </div>
                </div>

                <div style={{ flex: 1, padding: '1.5rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem', background: 'var(--surface-alt)' }}>
                    {currentMessages.map((m: any) => (
                        <div key={m.id} style={{
                            alignSelf: m.sender === 'me' ? 'flex-end' : 'flex-start',
                            maxWidth: '70%',
                            background: m.sender === 'me' ? (m.isOffer ? 'var(--surface)' : 'var(--primary)') : 'white',
                            color: m.sender === 'me' ? (m.isOffer ? 'var(--text)' : 'white') : 'var(--text)',
                            padding: '1rem',
                            borderRadius: '1rem',
                            boxShadow: 'var(--shadow-sm)',
                            border: m.isOffer ? '2px solid var(--primary)' : 'none'
                        }}>
                            {m.img && (
                                <div style={{ marginBottom: '0.5rem', borderRadius: '0.5rem', overflow: 'hidden' }}>
                                    <img src={m.img} alt="Reference" style={{ width: '100%', maxHeight: '200px', objectFit: 'cover' }} />
                                </div>
                            )}
                            {m.isOffer ? (
                                <div>
                                    <h4 style={{ marginBottom: '0.5rem', color: 'var(--primary)' }}>CUSTOM OFFER</h4>
                                    <p><strong>Item:</strong> {m.offer.item}</p>
                                    <p><strong>Price:</strong> Rs. {m.offer.price}</p>
                                    <p><strong>Time:</strong> {m.offer.deadline}</p>
                                    <button style={{ marginTop: '0.5rem', width: '100%', padding: '0.5rem', background: 'var(--primary)', color: 'white', border: 'none', borderRadius: '4px' }}>View Details</button>
                                </div>
                            ) : (
                                <p>{m.text}</p>
                            )}
                            <span style={{ fontSize: '0.7rem', opacity: 0.7, float: 'right', marginTop: '0.5rem' }}>{m.time}</span>
                        </div>
                    ))}
                </div>

                <div style={{ padding: '1rem', borderTop: '1px solid var(--border)', display: 'flex', gap: '1rem' }}>
                    <button title="Attach File" style={{ fontSize: '1.5rem' }}>📎</button>
                    <input
                        type="text"
                        placeholder="Type a message..."
                        style={{ flex: 1, padding: '0.75rem', borderRadius: 'var(--radius-full)', border: '1px solid var(--border)', outline: 'none' }}
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                    />
                    <button title="Record Audio" style={{ fontSize: '1.5rem' }}>🎤</button>
                    <button className="btn btn-primary" onClick={handleSend}>Send</button>
                </div>

                {/* Offer Modal */}
                {isOfferModalOpen && (
                    <div style={{
                        position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
                        background: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', borderRadius: 'var(--radius-lg)'
                    }}>
                        <div style={{ background: 'white', padding: '2rem', borderRadius: 'var(--radius-md)', width: '80%', maxWidth: '400px' }}>
                            <h3 style={{ marginBottom: '1rem' }}>Create Offer</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <input type="text" placeholder="Item Name (e.g. Shalwar Kameez)"
                                    value={offerDetails.item} onChange={e => setOfferDetails({ ...offerDetails, item: e.target.value })}
                                    style={{ padding: '0.5rem', border: '1px solid var(--border)', borderRadius: '4px' }}
                                />
                                <input type="number" placeholder="Price (Amount in Rs)"
                                    value={offerDetails.price} onChange={e => setOfferDetails({ ...offerDetails, price: e.target.value })}
                                    style={{ padding: '0.5rem', border: '1px solid var(--border)', borderRadius: '4px' }}
                                />
                                <input type="text" placeholder="Deadline (e.g. 2 Days)"
                                    value={offerDetails.deadline} onChange={e => setOfferDetails({ ...offerDetails, deadline: e.target.value })}
                                    style={{ padding: '0.5rem', border: '1px solid var(--border)', borderRadius: '4px' }}
                                />
                                <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                                    <button className="btn btn-primary" style={{ flex: 1 }} onClick={handleSendOffer}>Send Offer</button>
                                    <button className="btn btn-outline" style={{ flex: 1 }} onClick={() => setIsOfferModalOpen(false)}>Cancel</button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}
