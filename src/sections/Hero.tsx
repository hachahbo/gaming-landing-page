import { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';

interface HeroProps {
  lenisRef: React.MutableRefObject<any>;
}

export default function Hero({ lenisRef }: HeroProps) {
  const tagRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    const el = headlineRef.current;
    if (!el) return;

    const text = el.textContent || '';
    const chars = text.split('');
    el.innerHTML = '';

    const charSpans: HTMLSpanElement[] = [];

    chars.forEach((char) => {
      const span = document.createElement('span');
      if (char === ' ') {
        span.innerHTML = '&nbsp;';
      } else {
        span.textContent = char;
      }
      span.style.display = 'inline-block';
      span.style.willChange = 'transform, opacity';
      span.style.whiteSpace = 'pre';
      el.appendChild(span);
      charSpans.push(span);
    });

    const ctx = gsap.context(() => {
      gsap.from(charSpans, {
        opacity: 0,
        y: 40,
        duration: 0.8,
        stagger: 0.03,
        ease: 'power3.out',
        delay: 0.5,
      });

      gsap.from(tagRef.current, {
        opacity: 0,
        y: 20,
        duration: 1,
        delay: 0.3,
        ease: 'power3.out',
      });

      gsap.from(subRef.current, {
        opacity: 0,
        y: 20,
        duration: 1,
        delay: 0.7,
        ease: 'power3.out',
      });

      gsap.from(ctaRef.current, {
        opacity: 0,
        y: 20,
        duration: 1,
        delay: 1.2,
        ease: 'power3.out',
      });
    });

    return () => {
      ctx.revert();
    };
  }, []);

  const scrollToOffer = () => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo('#offer', { offset: -70 });
    }
  };

  return (
    <section
      id="hero"
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'flex-end',
      }}
    >
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          pointerEvents: 'none',
          padding: '0 40px',
          paddingBottom: '15vh',
          maxWidth: 700,
        }}
        className="px-5 md:px-10 pb-[12vh] md:pb-[15vh]"
      >
        <div
          ref={tagRef}
          style={{
            fontFamily: "'Geist Mono', 'GeistMono', monospace",
            fontSize: 11,
            textTransform: 'uppercase',
            letterSpacing: '0.15em',
            color: '#c8a57c',
            marginBottom: 20,
          }}
        >
          3-IN-1 GAMING BUNDLE
        </div>

        <h1
          ref={headlineRef}
          style={{
            fontFamily: "'Geist Sans', 'GeistSans', 'Geist', sans-serif",
            fontSize: 'clamp(40px, 5vw, 72px)',
            fontWeight: 400,
            color: '#ffffff',
            letterSpacing: -1.5,
            lineHeight: 1.1,
            textShadow: '0 2px 30px rgba(0,0,0,0.6)',
          }}
        >
          Upgrade Your Entire Setup in One Click
        </h1>

        <p
          ref={subRef}
          style={{
            fontFamily: "'Geist Sans', 'GeistSans', 'Geist', sans-serif",
            fontSize: 18,
            fontWeight: 400,
            color: 'rgba(255, 255, 255, 0.5)',
            maxWidth: 480,
            marginTop: 24,
            lineHeight: 1.6,
            textShadow: '0 2px 20px rgba(0,0,0,0.5)',
          }}
        >
          RGB Mechanical Keyboard. Precision Gaming Mouse. Surround Sound Headset. All matching. All premium. Just 400 DH.
        </p>

        <button
          ref={ctaRef}
          onClick={scrollToOffer}
          style={{
            fontFamily: "'Geist Mono', 'GeistMono', monospace",
            fontSize: 12,
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            color: '#ffffff',
            background: 'transparent',
            border: '1px solid rgba(255, 255, 255, 0.3)',
            padding: '14px 40px',
            borderRadius: 0,
            cursor: 'pointer',
            marginTop: 40,
            pointerEvents: 'auto',
            transition: 'border-color 0.4s ease, color 0.4s ease',
          }}
          onMouseEnter={(e) => {
            const el = e.target as HTMLElement;
            el.style.borderColor = '#c8a57c';
            el.style.color = '#c8a57c';
          }}
          onMouseLeave={(e) => {
            const el = e.target as HTMLElement;
            el.style.borderColor = 'rgba(255, 255, 255, 0.3)';
            el.style.color = '#ffffff';
          }}
        >
          Claim Your Bundle
        </button>
      </div>
    </section>
  );
}
