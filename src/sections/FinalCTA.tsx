import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function FinalCTA() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const elements = section.querySelectorAll('.animate-in');

    const ctx = gsap.context(() => {
      gsap.from(elements, {
        opacity: 0,
        y: 50,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 70%',
          toggleActions: 'play none none none',
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="final-cta"
      ref={sectionRef}
      style={{
        position: 'relative',
        zIndex: 1,
        padding: '160px 40px',
      }}
      className="px-5 md:px-10"
    >
      <div
        style={{
          maxWidth: 800,
          margin: '0 auto',
          textAlign: 'center',
        }}
      >
        <h2
          className="animate-in"
          style={{
            fontFamily: "'Geist Sans', 'GeistSans', 'Geist', sans-serif",
            fontSize: 'clamp(40px, 5vw, 64px)',
            fontWeight: 400,
            color: '#ffffff',
            letterSpacing: -1.5,
          }}
        >
          Ready to Dominate?
        </h2>

        <p
          className="animate-in"
          style={{
            fontFamily: "'Geist Sans', 'GeistSans', 'Geist', sans-serif",
            fontSize: 18,
            fontWeight: 400,
            color: 'rgba(255, 255, 255, 0.5)',
            marginTop: 20,
            lineHeight: 1.6,
          }}
        >
          Join hundreds of gamers who've upgraded their battlestations with the Aura bundle.
        </p>

        <div className="animate-in" style={{ marginTop: 40 }}>
          <button
            style={{
              fontFamily: "'Geist Mono', 'GeistMono', monospace",
              fontSize: 13,
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              color: '#c8a57c',
              background: 'transparent',
              border: '1px solid #c8a57c',
              padding: '16px 48px',
              borderRadius: 0,
              cursor: 'pointer',
              transition: 'background 0.4s ease, color 0.4s ease',
            }}
            onMouseEnter={(e) => {
              const el = e.target as HTMLElement;
              el.style.background = '#c8a57c';
              el.style.color = '#0a0a0a';
            }}
            onMouseLeave={(e) => {
              const el = e.target as HTMLElement;
              el.style.background = 'transparent';
              el.style.color = '#c8a57c';
            }}
          >
            Claim Your Bundle Now
          </button>
        </div>

        <p
          className="animate-in"
          style={{
            fontFamily: "'Geist Mono', 'GeistMono', monospace",
            fontSize: 11,
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            color: 'rgba(255, 255, 255, 0.3)',
            marginTop: 24,
          }}
        >
          Free delivery nationwide. 30-day satisfaction guarantee.
        </p>
      </div>
    </section>
  );
}
