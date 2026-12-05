import { useState } from 'react';

const skills = [
  'React',
  'TypeScript',
  'Three.js',
  'WebGL',
  'Swift / iOS',
  'AI / ML',
  'Blender',
  'Cinema 4D',
  'After Effects',
  'Figma',
  'Node.js',
  'Python',
  'Firebase',
];

const externalLinks = [
  {
    label: 'Portfolio',
    value: 'dhairya-s.me',
    href: 'https://dhairya-s.me',
  },
  {
    label: 'D’Verse Hub',
    value: 'd-verse.in',
    href: 'https://d-verse.in',
  },
  {
    label: 'GitHub',
    value: 'github.com/Dcode9',
    href: 'https://github.com/Dcode9',
  },
];

export function DQuestSection() {
  const [statusMessage, setStatusMessage] = useState('');

  const handleCopyEmail = async () => {
    const email = 'hello@dverse.studio';
    try {
      await navigator.clipboard.writeText(email);
      setStatusMessage('Copied hello@dverse.studio to clipboard.');
    } catch {
      setStatusMessage('Email address: hello@dverse.studio');
    }
    window.setTimeout(() => setStatusMessage(''), 4000);
  };

  return (
    <>
      <section id="quest" className="site-section">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] gap-12 items-start">
            <div className="space-y-8">
              <div className="space-y-3">
                <h2 className="type-section">D’Quest</h2>
                <p className="type-body text-base sm:text-lg">
                  Building at the intersection of software engineering, 3D
                  cinematography, and applied AI from Pune, India. Reach out for
                  collaborations on films, web apps, or experimental tools.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="type-heading text-base">Core tools and stack</h3>
                <ul className="flex flex-wrap gap-2 list-none p-0 m-0">
                  {skills.map((skill) => (
                    <li key={skill} className="tag-chip">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="surface-panel p-6 sm:p-8 space-y-6">
              <div className="space-y-2">
                <h3 className="type-heading text-xl">Start a conversation</h3>
                <p className="type-body text-sm sm:text-base">
                  Send a note directly or browse active D’Verse repositories and
                  live apps.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="btn-primary"
                >
                  <span>Copy hello@dverse.studio</span>
                </button>

                <a
                  href="mailto:hello@dverse.studio"
                  className="btn-secondary"
                >
                  <span>Open email client</span>
                </a>
              </div>

              <div
                role="status"
                aria-live="polite"
                className="min-h-[1.25rem] text-sm"
                style={{ color: 'var(--accent)' }}
              >
                {statusMessage}
              </div>

              <div
                className="divide-y pt-2"
                style={{
                  borderTop: '1px solid var(--border-hairline)',
                  borderColor: 'var(--border-hairline)',
                }}
              >
                {externalLinks.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-4 min-h-[48px] py-3 group"
                    style={{ borderColor: 'var(--border-hairline)' }}
                  >
                    <span className="type-label">{item.label}</span>
                    <span
                      className="type-meta inline-flex items-center gap-2"
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      <span>{item.value}</span>
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 16 16"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M5 11L11 5M6.5 5H11V9.5"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer
        className="relative z-10 py-10"
        style={{ borderTop: '1px solid var(--border-hairline)' }}
      >
        <div className="site-container flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-sm" style={{ color: 'var(--ink-muted)' }}>
            Dhairya Shah, D’Verse
          </p>
          <p className="type-meta">2026</p>
        </div>
      </footer>
    </>
  );
}
