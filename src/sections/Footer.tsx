export default function Footer() {
  return (
    <footer
      style={{
        position: 'relative',
        zIndex: 1,
        background: 'rgba(10, 10, 10, 0.95)',
        borderTop: '1px solid rgba(255, 255, 255, 0.06)',
        padding: '60px 40px 40px',
      }}
      className="px-5 md:px-10"
    >
      <div
        style={{
          maxWidth: 1200,
          margin: '0 auto',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 40,
          }}
        >
          <div>
            <div
              style={{
                fontFamily: "'Geist Sans', 'GeistSans', 'Geist', sans-serif",
                fontSize: 16,
                fontWeight: 400,
                letterSpacing: '0.2em',
                color: '#ffffff',
              }}
            >
              AURA
            </div>
            <p
              style={{
                fontFamily: "'Geist Sans', 'GeistSans', 'Geist', sans-serif",
                fontSize: 14,
                color: 'rgba(255, 255, 255, 0.4)',
                marginTop: 12,
                lineHeight: 1.6,
              }}
            >
              Premium gaming gear for the discerning player.
            </p>
          </div>

          <div>
            {['Shipping', 'Returns', 'Support'].map((link) => (
              <a
                key={link}
                href="#"
                style={{
                  display: 'block',
                  fontFamily: "'Geist Sans', 'GeistSans', 'Geist', sans-serif",
                  fontSize: 14,
                  color: 'rgba(255, 255, 255, 0.4)',
                  textDecoration: 'none',
                  marginBottom: 8,
                  transition: 'color 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  (e.target as HTMLElement).style.color = '#ffffff';
                }}
                onMouseLeave={(e) => {
                  (e.target as HTMLElement).style.color = 'rgba(255, 255, 255, 0.4)';
                }}
              >
                {link}
              </a>
            ))}
          </div>

          <div>
            <a
              href="mailto:hello@auragaming.com"
              style={{
                display: 'block',
                fontFamily: "'Geist Sans', 'GeistSans', 'Geist', sans-serif",
                fontSize: 14,
                color: 'rgba(255, 255, 255, 0.4)',
                textDecoration: 'none',
                transition: 'color 0.3s ease',
              }}
              onMouseEnter={(e) => {
                (e.target as HTMLElement).style.color = '#ffffff';
              }}
              onMouseLeave={(e) => {
                (e.target as HTMLElement).style.color = 'rgba(255, 255, 255, 0.4)';
              }}
            >
              hello@auragaming.com
            </a>
            <div
              style={{
                fontFamily: "'Geist Sans', 'GeistSans', 'Geist', sans-serif",
                fontSize: 14,
                color: 'rgba(255, 255, 255, 0.4)',
                marginTop: 8,
              }}
            >
              Instagram / Discord
            </div>
          </div>
        </div>

        <div
          style={{
            marginTop: 40,
            paddingTop: 24,
            borderTop: '1px solid rgba(255, 255, 255, 0.06)',
            display: 'flex',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 12,
          }}
        >
          <span
            style={{
              fontFamily: "'Geist Mono', 'GeistMono', monospace",
              fontSize: 11,
              color: 'rgba(255, 255, 255, 0.3)',
            }}
          >
            2026 Aura Gaming. All rights reserved.
          </span>
          <span
            style={{
              fontFamily: "'Geist Mono', 'GeistMono', monospace",
              fontSize: 11,
              color: 'rgba(255, 255, 255, 0.3)',
            }}
          >
            Made for gamers.
          </span>
        </div>
      </div>
    </footer>
  );
}
