export default function CustomerSupport() {
    return (
        <div className="container" style={{ padding: '4rem 1rem', maxWidth: '800px' }}>
            <h1 className="section-title">Customer Support</h1>
            <div style={{ background: 'var(--surface)', padding: '3rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)', border: '1px solid var(--border)' }}>
                <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                    <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)' }}>How can we help you today?</p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '3rem' }}>
                    <div style={{ padding: '2rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
                        <h3>Live Chat</h3>
                        <p style={{ margin: '1rem 0' }}>Chat with our support team instantly.</p>
                        <button className="btn btn-secondary">Start Chat</button>
                    </div>
                    <div style={{ padding: '2rem', border: '1px solid var(--border)', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
                        <h3>Email Support</h3>
                        <p style={{ margin: '1rem 0' }}>Get a response within 24 hours.</p>
                        <button className="btn btn-outline">Send Email</button>
                    </div>
                </div>

                <h3 style={{ marginBottom: '1rem' }}>Frequently Asked Questions</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <details style={{ background: 'var(--surface-alt)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
                        <summary style={{ fontWeight: 'bold', cursor: 'pointer' }}>How do I measure myself?</summary>
                        <p style={{ marginTop: '0.5rem' }}>We provide a detailed guide in your profile messages after you contact a tailor.</p>
                    </details>
                    <details style={{ background: 'var(--surface-alt)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
                        <summary style={{ fontWeight: 'bold', cursor: 'pointer' }}>What is the return policy?</summary>
                        <p style={{ marginTop: '0.5rem' }}>Since items are custom made, returns are handled on a case-by-case basis with the tailor.</p>
                    </details>
                </div>
            </div>
        </div>
    )
}
