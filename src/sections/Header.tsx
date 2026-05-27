import { useCallback } from 'react';

interface HeaderProps {
  lenisRef: React.MutableRefObject<any>;
}

export default function Header({ lenisRef }: HeaderProps) {
  const scrollTo = useCallback(
    (id: string) => {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(id, { offset: -70 });
      }
    },
    [lenisRef]
  );

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: 70,
        zIndex: 50,
        background: 'rgba(10, 10, 10, 0.85)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 40px',
      }}
    >
      <div
        style={{
          fontFamily: "'Geist Sans', 'GeistSans', 'Geist', sans-serif",
          fontSize: 18,
          fontWeight: 400,
          letterSpacing: '0.2em',
          textTransform: 'uppercase' as const,
          color: '#ffffff',
          cursor: 'pointer',
        }}
        onClick={() => scrollTo('#hero')}
      >
        AURA
      </div>

      <nav
        style={{
          display: 'flex',
          gap: 40,
          alignItems: 'center',
        }}
        className="hidden md:flex"
      >
        {[
          { label: 'The Bundle', target: '#bundle' },
          { label: 'The Arsenal', target: '#arsenal' },
          { label: 'Offer', target: '#offer' },
        ].map((item) => (
          <button
            key={item.target}
            onClick={() => scrollTo(item.target)}
            className="nav-link"
            style={{
              fontFamily: "'Geist Mono', 'GeistMono', monospace",
              fontSize: 11,
              textTransform: 'uppercase' as const,
              letterSpacing: '0.1em',
              color: 'rgba(255, 255, 255, 0.5)',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: 0,
              transition: 'color 0.3s ease',
            }}
            onMouseEnter={(e) => {
              (e.target as HTMLElement).style.color = '#ffffff';
            }}
            onMouseLeave={(e) => {
              (e.target as HTMLElement).style.color = 'rgba(255, 255, 255, 0.5)';
            }}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <button
        onClick={() => scrollTo('#offer')}
        style={{
          fontFamily: "'Geist Mono', 'GeistMono', monospace",
          fontSize: 11,
          textTransform: 'uppercase' as const,
          letterSpacing: '0.08em',
          color: '#0a0a0a',
          background: '#c8a57c',
          border: 'none',
          padding: '10px 24px',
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
        Buy Now — 400 DH
      </button>
    </header>
  );
}
