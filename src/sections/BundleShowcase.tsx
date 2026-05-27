import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function BundleShowcase() {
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
      id="bundle"
      ref={sectionRef}
      style={{
        position: 'relative',
        zIndex: 1,
        padding: '80px 40px',
      }}
      className="px-5 md:px-10"
    >
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div className="animate-in" style={{ textAlign: 'center', marginBottom: 48 }}>
          <div
            style={{
              fontFamily: "'Geist Mono', 'GeistMono', monospace",
              fontSize: 11,
              textTransform: 'uppercase',
              letterSpacing: '0.15em',
              color: '#c8a57c',
            }}
          >
            THE COMPLETE SETUP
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
            Everything You Need. One Unbeatable Price.
          </h2>
        </div>

        <div className="animate-in" style={{ overflow: 'hidden', borderRadius: 0 }}>
          <img
            src="/images/hero-bundle.jpg"
            alt="The Ultimate Pro Gaming Bundle - Keyboard, Mouse, and Headset on black marble desk"
            style={{
              width: '100%',
              maxHeight: '70vh',
              objectFit: 'cover',
              display: 'block',
            }}
          />
        </div>

        <div
          className="animate-in"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 24,
            marginTop: 48,
          }}
        >
          {[
            { num: '01', label: 'RGB Mechanical Keyboard', desc: 'Tactile switches + per-key RGB' },
            { num: '02', label: 'Precision Gaming Mouse', desc: '12,000 DPI + ergonomic grip' },
            { num: '03', label: 'Surround Sound Headset', desc: '7.1 audio + noise-canceling mic' },
          ].map((item) => (
            <div
              key={item.num}
              style={{
                borderLeft: '1px solid rgba(200, 165, 124, 0.3)',
                paddingLeft: 20,
              }}
            >
              <div
                style={{
                  fontFamily: "'Geist Mono', 'GeistMono', monospace",
                  fontSize: 11,
                  color: '#c8a57c',
                  letterSpacing: '0.1em',
                  marginBottom: 8,
                }}
              >
                {item.num}
              </div>
              <div
                style={{
                  fontFamily: "'Geist Sans', 'GeistSans', 'Geist', sans-serif",
                  fontSize: 18,
                  fontWeight: 400,
                  color: '#ffffff',
                  letterSpacing: -0.3,
                }}
              >
                {item.label}
              </div>
              <div
                style={{
                  fontFamily: "'Geist Sans', 'GeistSans', 'Geist', sans-serif",
                  fontSize: 14,
                  color: 'rgba(255, 255, 255, 0.5)',
                  marginTop: 4,
                }}
              >
                {item.desc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
