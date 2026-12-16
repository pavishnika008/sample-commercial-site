import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Compass, X } from 'lucide-react';

interface ProjectInquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PROJECT_SCOPES = [
  'Commercial High-Rise',
  'Mixed-Use Residential',
  'Industrial & Logistics',
  'Masterplanning & CAD',
];

export function ProjectInquiryModal({ isOpen, onClose }: ProjectInquiryModalProps) {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [scope, setScope] = useState(PROJECT_SCOPES[0]);
  const [area, setArea] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={handleClose}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 100,
            backgroundColor: 'rgba(20, 20, 20, 0.72)',
            backdropFilter: 'blur(6px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.25rem',
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 260, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '540px',
              backgroundColor: '#F4F1EA',
              color: '#141414',
              border: '1px solid #141414',
              padding: 'clamp(1.5rem, 3vw, 2.25rem)',
              position: 'relative',
              boxShadow: '14px 14px 0px #141414',
            }}
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close project brief modal"
              style={{
                position: 'absolute',
                top: '1.25rem',
                right: '1.25rem',
                width: '36px',
                height: '36px',
                border: '1px solid rgba(20,20,20,0.2)',
                background: 'transparent',
                color: '#141414',
                cursor: 'pointer',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <X size={18} />
            </button>

            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.7rem',
                letterSpacing: '0.14em',
                color: '#D95D39',
                textTransform: 'uppercase',
                marginBottom: '0.65rem',
              }}
            >
              <Compass size={14} />
              PROJECT INITIATION BRIEF
            </div>

            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2rem, 4vw, 2.65rem)',
                letterSpacing: '0.03em',
                lineHeight: 0.95,
                margin: '0 0 0.75rem',
              }}
            >
              COMMISSION A BUILD WITH HALDEN
            </h2>

            {submitted ? (
              <div
                style={{
                  marginTop: '1.5rem',
                  padding: '1.5rem',
                  backgroundColor: '#141414',
                  color: '#F4F1EA',
                  borderLeft: '4px solid #D95D39',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    color: '#D95D39',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.78rem',
                    marginBottom: '0.5rem',
                  }}
                >
                  <CheckCircle2 size={18} />
                  BRIEF LOGGED // REF #HLD-2026
                </div>
                <p
                  style={{
                    margin: '0 0 1.25rem',
                    fontSize: '0.95rem',
                    lineHeight: 1.55,
                    color: '#EAE4D8',
                  }}
                >
                  Thank you{name ? `, ${name}` : ''}. Our structural engineering &amp;
                  pre-construction desk has queued your <strong>{scope}</strong>{' '}
                  brief for feasibility review.
                </p>
                <button
                  type="button"
                  onClick={handleClose}
                  style={{
                    backgroundColor: '#D95D39',
                    color: '#F4F1EA',
                    border: 'none',
                    padding: '0.75rem 1.4rem',
                    fontFamily: 'var(--font-condensed)',
                    fontSize: '1.05rem',
                    letterSpacing: '0.08em',
                    cursor: 'pointer',
                  }}
                >
                  RETURN TO SHOWCASE
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1rem',
                  marginTop: '1.25rem',
                }}
              >
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem' }}>
                  <label style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.68rem',
                        letterSpacing: '0.1em',
                        color: '#3F3B37',
                      }}
                    >
                      PRINCIPAL NAME *
                    </span>
                    <input
                      required
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Elena Vance"
                      style={{
                        padding: '0.7rem 0.8rem',
                        border: '1px solid rgba(20,20,20,0.28)',
                        backgroundColor: '#FFFFFF',
                        fontFamily: 'var(--font-sans)',
                        fontSize: '0.9rem',
                        color: '#141414',
                      }}
                    />
                  </label>
                  <label style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.68rem',
                        letterSpacing: '0.1em',
                        color: '#3F3B37',
                      }}
                    >
                      ORGANIZATION
                    </span>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Meridian Capital"
                      style={{
                        padding: '0.7rem 0.8rem',
                        border: '1px solid rgba(20,20,20,0.28)',
                        backgroundColor: '#FFFFFF',
                        fontFamily: 'var(--font-sans)',
                        fontSize: '0.9rem',
                        color: '#141414',
                      }}
                    />
                  </label>
                </div>

                <label style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.68rem',
                      letterSpacing: '0.1em',
                      color: '#3F3B37',
                    }}
                  >
                    DEVELOPMENT TYPOLOGY
                  </span>
                  <select
                    value={scope}
                    onChange={(e) => setScope(e.target.value)}
                    style={{
                      padding: '0.7rem 0.8rem',
                      border: '1px solid rgba(20,20,20,0.28)',
                      backgroundColor: '#FFFFFF',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.9rem',
                      color: '#141414',
                    }}
                  >
                    {PROJECT_SCOPES.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </label>

                <label style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.68rem',
                      letterSpacing: '0.1em',
                      color: '#3F3B37',
                    }}
                  >
                    ESTIMATED GFA / SITE NOTES
                  </span>
                  <input
                    type="text"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    placeholder="e.g. 240,000 sq ft urban parcel, Q3 groundbreaking"
                    style={{
                      padding: '0.7rem 0.8rem',
                      border: '1px solid rgba(20,20,20,0.28)',
                      backgroundColor: '#FFFFFF',
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.9rem',
                      color: '#141414',
                    }}
                  />
                </label>

                <button
                  type="submit"
                  style={{
                    marginTop: '0.5rem',
                    backgroundColor: '#D95D39',
                    color: '#F4F1EA',
                    border: 'none',
                    padding: '0.95rem 1.5rem',
                    fontFamily: 'var(--font-condensed)',
                    fontSize: '1.2rem',
                    letterSpacing: '0.1em',
                    cursor: 'pointer',
                  }}
                >
                  SUBMIT ARCHITECTURAL BRIEF
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
