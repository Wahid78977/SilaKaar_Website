'use client';

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroSlides = [
    {
      id: 1,
      img: '/images/hero/h1.jpg',
      title: 'Stitch Your Dreams',
      subtitle: 'Silakaar connects you with expert tailors to create custom fashion that fits you perfectly.',
      textColor: '#ffffff' // Dark image -> White text
    },
    {
      id: 2,
      img: '/images/hero/h2.jpg',
      title: 'Elegance Redefined',
      subtitle: 'Discover the finest fabrics and craftsmanship in Pakistan.',
      textColor: '#000000' // Light image -> Black text
    },
    {
      id: 3,
      img: '/images/hero/h3.avif',
      title: 'Traditional Mastery',
      subtitle: 'Experience the heritage of bespoke tailoring delivered to your doorstep.',
      textColor: '#ffffff'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const topTailors = [
    { name: 'Master Shafiq', spec: 'Sherwani & Men\'s Wear', img: '/images/tailors/t1.avif', rating: '4.9', price: 'Rs. 3500', time: '5 Days' },
    { name: 'Hina\'s Boutique', spec: 'Bridal & Party Wear', img: '/images/tailors/t2.jpg', rating: '5.0', price: 'Rs. 8000', time: '10 Days' },
    { name: 'Umer Darzi', spec: 'Shalwar Kameez', img: '/images/tailors/t3.jpg', rating: '4.8', price: 'Rs. 1500', time: '3 Days' }
  ];

  const latestListings = [
    { title: 'Classic Black Sherwani', desc: 'Premium velvet fabric with intricate gold embroidery.', img: '/images/listings/l1.jpg', price: 'Rs. 15,000', reviews: 124, orders: 450, rating: 4.8 },
    { title: 'Summer Lawn Suit', desc: 'Breathable 3-piece unstitched lawn suit with chiffon dupatta.', img: '/images/listings/l2.avif', price: 'Rs. 4,500', reviews: 89, orders: 320, rating: 4.7 },
    { title: 'Designer Lehenga', desc: 'Heavy embellished bridal lehenga for wedding season.', img: '/images/listings/l3.jpg', price: 'Rs. 45,000', reviews: 56, orders: 120, rating: 4.9 },
    { title: 'Casual Kurta', desc: 'Cotton blend kurta suitable for everyday office wear.', img: '/images/listings/l4.jpg', price: 'Rs. 2,200', reviews: 210, orders: 890, rating: 4.6 },
    { title: 'Formal Waistcoat', desc: 'Jamawar waistcoat to complement your shalwar kameez.', img: '/images/listings/l5.webp', price: 'Rs. 3,000', reviews: 145, orders: 560, rating: 4.7 },
    { title: 'Silk Saree', desc: 'Pure silk saree with hand-printed borders.', img: '/images/listings/l6.webp', price: 'Rs. 12,000', reviews: 78, orders: 230, rating: 4.8 },
  ];

  return (
    <div>
      {/* Sliding Hero Section */}
      <section style={{
        position: 'relative',
        height: '80vh',
        width: '100%',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center'
      }}>
        {heroSlides.map((slide, index) => (
          <div key={slide.id} style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            opacity: currentSlide === index ? 1 : 0,
            transition: 'opacity 1s ease-in-out',
            zIndex: -1
          }}>
            <Image
              src={slide.img}
              alt={slide.title}
              fill
              style={{ objectFit: 'cover' }}
              priority={index === 0}
            />
            {/* Dark overlay for text prominence */}
            <div style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(0,0,0,0.5)' // Solid dark layer with less opacity
            }} />
          </div>
        ))}

        <div style={{ zIndex: 10, maxWidth: '900px', padding: '0 2rem' }}>
          <h1 style={{
            fontSize: 'clamp(2rem, 6vw, 4.5rem)',
            fontWeight: '800',
            lineHeight: '1.2',
            color: '#ffffff', // Always white on dark overlay
            letterSpacing: '0.02em',
            marginBottom: '1.5rem',
            transition: 'color 1s ease',
            textTransform: 'uppercase',
            whiteSpace: 'nowrap',
            textAlign: 'center',
            width: '100%'
          }}>
            {heroSlides[currentSlide].title}
          </h1>
          <p style={{
            fontSize: '1.5rem',
            color: '#ffffff',
            opacity: 0.9,
            marginBottom: '2.5rem',
            transition: 'color 1s ease',
            textShadow: '0 2px 4px rgba(0,0,0,0.3)'
          }}>
            {heroSlides[currentSlide].subtitle}
          </p>
          <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center' }}>
            <Link href="/fashion-store" className="btn" style={{
              padding: '1rem 3rem',
              fontSize: '1.1rem',
              background: 'linear-gradient(90deg, #f777e8 0%, #f4bc2f 100%)', // Action gradient
              color: 'white',
              border: 'none',
              boxShadow: '0 4px 15px rgba(247, 119, 232, 0.4)'
            }}>Shop Now</Link>

            <Link href="/top-tailors" className="btn" style={{
              padding: '1rem 3rem',
              fontSize: '1.1rem',
              background: 'transparent',
              backdropFilter: 'blur(5px)',
              color: '#ffffff',
              border: '1px solid #ffffff',
              boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
            }}>Find Tailors</Link>
          </div>
        </div>

        {/* Slide Indicators */}
        <div style={{ position: 'absolute', bottom: '2rem', display: 'flex', gap: '0.5rem', zIndex: 10 }}>
          {heroSlides.map((_, idx) => (
            <button key={idx}
              onClick={() => setCurrentSlide(idx)}
              style={{
                width: '12px', height: '12px', borderRadius: '50%', border: 'none', cursor: 'pointer',
                background: currentSlide === idx ? '#f4bc2f' : 'rgba(255,255,255,0.5)', // Use accent color for active
                transition: 'background 0.3s ease'
              }}
            />
          ))}
        </div>
      </section>

      {/* Featured Tailors */}
      <section className="container" style={{ padding: '6rem 1rem' }}>
        <h2 className="section-title">Verified Masters</h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2.5rem'
        }}>
          {topTailors.map((t, i) => (
            <div key={i} style={{
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              transition: 'transform 0.3s ease',
              display: 'flex',
              flexDirection: 'column'
            }}>
              <div style={{ position: 'relative', height: '350px', width: '100%', overflow: 'hidden' }}>
                <Image src={t.img} alt={t.name} fill style={{ objectFit: 'cover' }} />
                <div style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'rgba(255,255,255,0.9)', padding: '0.25rem 0.75rem', borderRadius: '2rem', fontSize: '0.9rem', fontWeight: 'bold' }}>
                  ★ {t.rating}
                </div>
              </div>

              <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                <h3 style={{ fontSize: '1.4rem', marginBottom: '0.5rem' }}>{t.name}</h3>
                <p style={{ color: 'var(--primary)', fontWeight: '500', marginBottom: '1rem' }}>{t.spec}</p>

                <div style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Starting from</span>
                    <span style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{t.price}</span>
                  </div>
                  <Link href="/top-tailors" style={{ textDecoration: 'underline', fontSize: '0.9rem' }}>View Profile</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Latest Listings */}
      <section style={{ background: 'var(--surface-alt)', padding: '6rem 1rem' }}>
        <div className="container">
          <h2 className="section-title">Trending Designs</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '2rem'
          }}>
            {latestListings.slice(0, 3).map((item, i) => (
              <div key={i} style={{
                background: 'var(--surface)',
                borderRadius: 'var(--radius-md)',
                overflow: 'hidden',
                boxShadow: 'var(--shadow-sm)',
                transition: 'all 0.3s ease'
              }}>
                <div style={{ position: 'relative', height: '280px', width: '100%' }}>
                  <Image src={item.img} alt={item.title} fill style={{ objectFit: 'cover', objectPosition: 'top' }} />
                </div>
                <div style={{ padding: '1.5rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '0.5rem' }}>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold', margin: 0 }}>{item.title}</h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.85rem' }}>
                      <span style={{ color: 'gold' }}>★</span>
                      <span>{item.rating}</span>
                    </div>
                  </div>

                  <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1rem', lineHeight: '1.5', height: '2.8rem', overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
                    {item.desc}
                  </p>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    <span>{item.reviews} Reviews</span>
                    <span>{item.orders} Sold</span>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '1rem', borderTop: '1px solid var(--border)' }}>
                    <span style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--primary)' }}>{item.price}</span>
                    <button className="btn" style={{
                      padding: '0.4rem 1rem',
                      fontSize: '0.85rem',
                      background: 'linear-gradient(90deg, #f777e8 0%, #f4bc2f 100%)',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      boxShadow: '0 2px 5px rgba(247, 119, 232, 0.3)'
                    }}>Get One</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Link href="/fashion-store" className="btn btn-primary" style={{
              background: 'linear-gradient(90deg, #f777e8 0%, #f4bc2f 100%)',
              border: 'none',
              boxShadow: '0 4px 10px rgba(247, 119, 232, 0.3)'
            }}>View All Designs</Link>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section style={{ padding: '8rem 1rem' }}>
        <div className="container">
          <h2 className="section-title">Client Stories</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '3rem'
          }}>
            {[
              { text: 'The sherwani fit perfectly! Master Shafiq really knows his craft. Highly recommended for wedding attires.', name: 'Bilal Ahmed', img: '/images/users/u1.jpg' },
              { text: 'Loved the stitching quality of my lawn suits. Delivered on time and the fitting was spot on.', name: 'Sana Khan', img: '/images/users/u2.jpg' },
              { text: 'Silakaar made it so easy to find a good tailor near me. No more hassle of visiting multiple shops.', name: 'Usman Ali', img: '/images/users/u1.jpg' },
              { text: 'Exceptional service! The communication feature made explaining my design so easy.', name: 'Ayesha Malik', img: '/images/users/u2.jpg' },
              { text: 'Fast delivery and the clothes were exactly as I imagined. Will definitely order again.', name: 'Fahad Rehman', img: '/images/users/u1.jpg' },
              { text: 'A game changer for custom clothing. Professional tailors and great support.', name: 'Zara Sheikh', img: '/images/users/u2.jpg' }
            ].map((review, i) => (
              <div key={i} style={{
                background: 'var(--surface-alt)',
                padding: '2.5rem',
                borderRadius: '0',
                position: 'relative',
              }}>
                <div style={{ fontSize: '3rem', color: 'var(--primary)', opacity: 0.2, position: 'absolute', top: '1.5rem', left: '1.5rem', lineHeight: 1, fontFamily: 'serif' }}>“</div>
                <p style={{ fontStyle: 'italic', marginBottom: '2rem', position: 'relative', zIndex: 1, paddingTop: '1rem', color: 'var(--text)' }}>"{review.text}"</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
                  <div style={{ width: '50px', height: '50px', position: 'relative', borderRadius: '50%', overflow: 'hidden' }}>
                    <Image src={review.img} alt={review.name} fill style={{ objectFit: 'cover' }} />
                  </div>
                  <strong style={{ fontSize: '0.9rem' }}>{review.name}</strong>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote / Brand Statement */}
      <section style={{
        background: 'var(--surface)',
        padding: '6rem 1rem',
        borderTop: '1px solid var(--border)',
        textAlign: 'center'
      }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', fontFamily: 'serif', fontStyle: 'italic', color: 'var(--primary)' }}>
            " Your Terms First "
          </h2>
          <p style={{ fontSize: '1.2rem', lineHeight: '1.8', color: 'var(--text-muted)' }}>
            At Silakaar, we believe fashion should adapt to you, not the other way around.
            Every stitch is placed with your comfort, style, and preferences in mind.
            We honor the craft, but we prioritize <strong>You</strong>.
          </p>
        </div>
      </section>
    </div>
  );
}
