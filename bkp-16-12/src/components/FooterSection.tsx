import { ArrowUpRight } from 'lucide-react';

interface FooterSectionProps {
  onStartProject: () => void;
}

export function FooterSection({ onStartProject }: FooterSectionProps) {
  return (
    <footer
      style={{
        backgroundColor: '#141414',
        color: '#F4F1EA',
        borderTop: '4px solid #D95D39',
        padding: 'clamp(3rem, 6vw, 5rem) clamp(1.25rem, 4vw, 3rem) 2.5rem',
      }}
    >
      <div
        style={{
          maxWidth: '1440px',
          margin: '0 auto',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: '2rem',
            paddingBottom: '3rem',
            borderBottom: '1px solid rgba(244, 241, 234, 0.16)',
          }}
        >
          <div>
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                letterSpacing: '0.18em',
                color: '#D95D39',
                marginBottom: '0.75rem',
              }}
            >
              READY FOR GROUNDBREAKING
            </div>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2.6rem, 6vw, 5rem)',
                lineHeight: 0.94,
                letterSpacing: '0.02em',
                margin: 0,
              }}
            >
              BUILD THE NEXT LANDMARK
            </h2>
          </div>

          <button
            type="button"
            onClick={onStartProject}
            style={{
              backgroundColor: '#D95D39',
              color: '#F4F1EA',
              border: 'none',
              padding: '1rem 1.85rem',
              fontFamily: 'var(--font-condensed)',
              fontSize: '1.25rem',
              letterSpacing: '0.1em',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
            }}
          >
            START A PROJECT
            <ArrowUpRight size={18} />
          </button>
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '1rem',
            paddingTop: '1.75rem',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.72rem',
            letterSpacing: '0.1em',
            color: '#9e9588',
          }}
        >
          <span>HALDEN CONSTRUCTION &amp; DEVELOPMENT CORP. // LICENSED STRUCTURAL BUILDERS</span>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <a href="#services" style={{ color: '#EAE4D8', textDecoration: 'none' }}>
              SERVICES
            </a>
            <a href="#blueprint" style={{ color: '#EAE4D8', textDecoration: 'none' }}>
              BLUEPRINT
            </a>
            <a href="#projects" style={{ color: '#EAE4D8', textDecoration: 'none' }}>
              PROJECTS
            </a>
          </div>
          <span>© 2026 HALDEN</span>
        </div>
      </div>
    </footer>
  );
}
