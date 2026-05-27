import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const products = [
  {
    id: 'keyboard',
    name: 'Tactile RGB Keyboard',
    description:
      'Full-size mechanical switches with satisfying tactile feedback. Anti-ghosting across all keys. Per-key customizable RGB lighting that syncs with your entire setup.',
    image: '/images/product-keyboard.jpg',
    tags: ['MECHANICAL', 'ANTI-GHOSTING', 'RGB'],
  },
  {
    id: 'mouse',
    name: 'Precision Gaming Mouse',
    description:
      'Adjustable DPI up to 12,000 for pixel-perfect accuracy. Ergonomic grip designed for marathon gaming sessions. Multiple RGB lighting zones.',
    image: '/images/product-mouse.jpg',
    tags: ['12,000 DPI', 'ERGONOMIC', 'RGB ZONES'],
  },
  {
    id: 'headset',
    name: 'Surround Sound Headset',
    description:
      'Immersive 7.1 virtual surround sound. Noise-canceling boom mic for crystal-clear comms. Memory foam earcups stay comfortable for hours.',
    image: '/images/product-headset.jpg',
    tags: ['7.1 SURROUND', 'NOISE-CANCELING MIC', 'MEMORY FOAM'],
  },
];

export default function Arsenal() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const elements = section.querySelectorAll('.animate-in');

    const ctx = gsap.context(() => {
      gsap.from(elements, {
        opacity: 0,
        y: 60,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="arsenal"
      ref={sectionRef}
      style={{
        position: 'relative',
        zIndex: 1,
        padding: '120px 40px',
      }}
      className="px-5 md:px-10"
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div className="animate-in" style={{ textAlign: 'center', marginBottom: 60 }}>
          <div
            style={{
              fontFamily: "'Geist Mono', 'GeistMono', monospace",
              fontSize: 11,
              textTransform: 'uppercase',
              letterSpacing: '0.15em',
              color: '#c8a57c',
            }}
          >
            THE ARSENAL
          </div>
          <h2
            style={{
              fontFamily: "'Geist Sans', 'GeistSans', 'Geist', sans-serif",
              fontSize: 'clamp(32px, 4vw, 48px)',
              fontWeight: 400,
              color: '#ffffff',
              letterSpacing: -1,
              lineHeight: 1.15,
              marginTop: 16,
            }}
          >
            Three Weapons. One Dominant Setup.
          </h2>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 24,
          }}
        >
          {products.map((product) => (
            <div
              key={product.id}
              className="animate-in"
              style={{
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(255, 255, 255, 0.06)',
                borderRadius: 0,
                overflow: 'hidden',
                transition: 'border-color 0.4s ease, background 0.4s ease',
                cursor: 'default',
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.borderColor = 'rgba(200, 165, 124, 0.3)';
                el.style.background = 'rgba(255, 255, 255, 0.05)';
                const img = el.querySelector('img');
                if (img) img.style.transform = 'scale(1.05)';
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.borderColor = 'rgba(255, 255, 255, 0.06)';
                el.style.background = 'rgba(255, 255, 255, 0.03)';
                const img = el.querySelector('img');
                if (img) img.style.transform = 'scale(1)';
              }}
            >
              <div style={{ overflow: 'hidden' }}>
                <img
                  src={product.image}
                  alt={product.name}
                  style={{
                    width: '100%',
                    aspectRatio: '4/3',
                    objectFit: 'cover',
                    display: 'block',
                    transition: 'transform 0.6s ease',
                  }}
                />
              </div>
              <div style={{ padding: 32 }}>
                <h3
                  style={{
                    fontFamily: "'Geist Sans', 'GeistSans', 'Geist', sans-serif",
                    fontSize: 24,
                    fontWeight: 400,
                    color: '#ffffff',
                    letterSpacing: -0.3,
                    lineHeight: 1.3,
                  }}
                >
                  {product.name}
                </h3>
                <p
                  style={{
                    fontFamily: "'Geist Sans', 'GeistSans', 'Geist', sans-serif",
                    fontSize: 16,
                    fontWeight: 400,
                    color: 'rgba(255, 255, 255, 0.5)',
                    marginTop: 12,
                    lineHeight: 1.6,
                  }}
                >
                  {product.description}
                </p>
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: 8,
                    marginTop: 20,
                  }}
                >
                  {product.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        fontFamily: "'Geist Mono', 'GeistMono', monospace",
                        fontSize: 10,
                        textTransform: 'uppercase',
                        letterSpacing: '0.08em',
                        color: 'rgba(200, 165, 124, 0.7)',
                        border: '1px solid rgba(200, 165, 124, 0.2)',
                        padding: '4px 10px',
                        borderRadius: 0,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
