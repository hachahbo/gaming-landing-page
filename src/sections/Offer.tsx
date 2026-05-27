import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface OfferProps {
  lenisRef: React.MutableRefObject<any>;
}

export default function Offer({ lenisRef }: OfferProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const elements = section.querySelectorAll('.animate-in');

    const ctx = gsap.context(() => {
      gsap.from(elements, {
        opacity: 0,
        y: 40,
        duration: 0.8,
        stagger: 0.1,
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

  const scrollToFinal = () => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo('#final-cta', { offset: -70 });
    }
  };

  return (
    <section
      id="offer"
      ref={sectionRef}
      style={{
        position: 'relative',
        zIndex: 1,
        background: 'rgba(200, 165, 124, 0.06)',
        padding: '100px 40px',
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
        <div
          className="animate-in"
          style={{
            fontFamily: "'Geist Mono', 'GeistMono', monospace",
            fontSize: 11,
            textTransform: 'uppercase',
            letterSpacing: '0.15em',
            color: '#c8a57c',
          }}
        >
          LIMITED TIME OFFER
        </div>

        <h2
          className="animate-in"
          style={{
            fontFamily: "'Geist Sans', 'GeistSans', 'Geist', sans-serif",
            fontSize: 'clamp(24px, 3vw, 32px)',
            fontWeight: 400,
            color: 'rgba(255, 255, 255, 0.7)',
            marginTop: 16,
          }}
        >
          Get the Complete Bundle for Just
        </h2>

        <div
          className="animate-in"
          style={{
            fontFamily: "'Geist Sans', 'GeistSans', 'Geist', sans-serif",
            fontSize: 'clamp(64px, 8vw, 96px)',
            fontWeight: 300,
            color: '#c8a57c',
            letterSpacing: -3,
            marginTop: 8,
            lineHeight: 1,
          }}
        >
          400 DH
        </div>

        <p
          className="animate-in"
          style={{
            fontFamily: "'Geist Sans', 'GeistSans', 'Geist', sans-serif",
            fontSize: 18,
            fontWeight: 400,
            color: 'rgba(255, 255, 255, 0.5)',
            marginTop: 24,
            maxWidth: 560,
            marginInline: 'auto',
            lineHeight: 1.6,
          }}
        >
          That's 3 premium peripherals — keyboard, mouse, and headset — with matching RGB aesthetics. Free shipping included.
        </p>

        <div className="animate-in" style={{ marginTop: 32 }}>
          <span
            style={{
              fontFamily: "'Geist Mono', 'GeistMono', monospace",
              fontSize: 11,
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              color: '#0a0a0a',
              background: '#c8a57c',
              padding: '8px 20px',
              display: 'inline-block',
            }}
          >
            STOCK RUNNING LOW
          </span>
        </div>

        <div className="animate-in" style={{ marginTop: 32 }}>
          <button
            onClick={scrollToFinal}
            style={{
              fontFamily: "'Geist Mono', 'GeistMono', monospace",
              fontSize: 13,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              color: '#0a0a0a',
              background: '#c8a57c',
              border: 'none',
              padding: '16px 48px',
              borderRadius: 0,
              cursor: 'pointer',
              transition: 'background 0.4s ease',
            }}
            onMouseEnter={(e) => {
              (e.target as HTMLElement).style.background = '#e2c9a6';
            }}
            onMouseLeave={(e) => {
              (e.target as HTMLElement).style.background = '#c8a57c';
            }}
          >
            Order Now — 400 DH
          </button>
        </div>
      </div>
    </section>
  );
}
