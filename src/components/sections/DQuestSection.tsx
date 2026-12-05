import { useState } from 'react';
import {
  CompassIcon,
  MailIcon,
  GlobeIcon,
  AtSignIcon,
  BriefcaseIcon,
  CheckIcon,
} from '../Icons';

const contactItems = [
  {
    id: 'email',
    Icon: MailIcon,
    label: 'Email',
    value: 'hello@dverse.studio',
    action: 'Copy email',
    href: 'mailto:hello@dverse.studio',
    copyValue: 'hello@dverse.studio',
  },
  {
    id: 'portfolio',
    Icon: GlobeIcon,
    label: 'Portfolio',
    value: 'dverse.studio',
    action: 'Visit site',
    href: 'https://dverse.studio',
  },
  {
    id: 'social',
    Icon: AtSignIcon,
    label: 'Social',
    value: '@dverse_studio',
    action: 'Open profile',
    href: 'https://dverse.studio',
  },
  {
    id: 'linkedin',
    Icon: BriefcaseIcon,
    label: 'LinkedIn',
    value: "D'Verse Studio",
    action: 'Connect',
    href: 'https://dverse.studio',
  },
];

const skills = [
  'React',
  'Three.js',
  'WebGL',
  'Swift / iOS',
  'AI / ML',
  'Cinema 4D',
  'After Effects',
  'Blender',
  'Figma',
  'Node.js',
  'Python',
  'Firebase',
];

const disciplines = [
  {
    name: 'Interactive Web & 3D',
    detail: 'Real-time WebGL scenes, responsive interfaces, and browser-native creative tools.',
  },
  {
    name: 'Cinema & Motion',
    detail: 'Short-form narrative direction, 3D animation, and visual storytelling.',
  },
  {
    name: 'Applied AI & Mobile',
    detail: 'Generative media workflows and performance-focused iOS experiences.',
  },
];

export function DQuestSection() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((curr) => (curr === id ? null : curr));
      }, 2200);
    } catch {
      window.location.href = `mailto:${value}`;
    }
  };

  return (
    <section id="quest" className="section-container py-24 sm:py-32 relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 relative z-10">
        <div className="mb-14 max-w-2xl">
          <p className="text-sm font-medium text-[#7cc0ff] mb-3 inline-flex items-center gap-2">
            <CompassIcon className="w-4 h-4" />
            <span>Contact and about</span>
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold font-space tracking-[-0.03em] text-white mb-4">
            D'<span className="text-editorial">Quest</span>
          </h2>
          <p className="text-[#9ea5b4] text-base sm:text-lg leading-relaxed">
            Ready to collaborate on a film, an AI prototype, a game, or an interactive
            web product? Reach out directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Left — About & Disciplines */}
          <div className="space-y-6 min-w-0">
            <div className="glass-card rounded-3xl p-6 sm:p-8">
              <h3 className="text-xl font-bold font-space text-white mb-3">
                About the Architect
              </h3>
              <p className="text-sm text-[#9ea5b4] leading-relaxed mb-6">
                Dhairya Shah is a creative technologist working at the intersection of
                cinema, artificial intelligence, and interactive media — building cohesive
                digital experiences across web and mobile platforms.
              </p>

              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-white/[0.04] text-white/80 border border-white/10"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="glass-card rounded-3xl p-6 sm:p-8">
              <h3 className="text-lg font-bold font-space text-white mb-5">
                Core Disciplines
              </h3>
              <ul className="space-y-4">
                {disciplines.map((item) => (
                  <li
                    key={item.name}
                    className="pb-4 last:pb-0 border-b last:border-b-0 border-white/[0.07]"
                  >
                    <div className="text-sm font-semibold text-white">{item.name}</div>
                    <p className="text-sm text-[#9ea5b4] mt-1 leading-relaxed">
                      {item.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right — Contact actions */}
          <div className="space-y-4 min-w-0">
            {contactItems.map((item) => {
              const ContactIcon = item.Icon;
              const isCopied = copiedId === item.id;

              if (item.copyValue) {
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleCopy(item.id, item.copyValue!)}
                    className="btn-press glass-card glass-card-interactive rounded-2xl p-5 w-full text-left flex items-center justify-between gap-4 min-h-[72px]"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="w-11 h-11 rounded-xl bg-white/[0.05] border border-white/10 text-[#7cc0ff] flex items-center justify-center shrink-0">
                        <ContactIcon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs text-[#9ea5b4]">{item.label}</div>
                        <div className="text-base font-medium text-white mt-0.5 truncate">
                          {item.value}
                        </div>
                      </div>
                    </div>
                    <span
                      role="status"
                      aria-live="polite"
                      className="text-xs font-medium text-[#7cc0ff] shrink-0 inline-flex items-center gap-1.5"
                    >
                      {isCopied ? (
                        <>
                          <CheckIcon className="w-3.5 h-3.5" />
                          <span>Copied</span>
                        </>
                      ) : (
                        item.action
                      )}
                    </span>
                  </button>
                );
              }

              return (
                <a
                  key={item.id}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-press glass-card glass-card-interactive rounded-2xl p-5 w-full text-left flex items-center justify-between gap-4 min-h-[72px]"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-11 h-11 rounded-xl bg-white/[0.05] border border-white/10 text-[#7cc0ff] flex items-center justify-center shrink-0">
                      <ContactIcon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs text-[#9ea5b4]">{item.label}</div>
                      <div className="text-base font-medium text-white mt-0.5 truncate">
                        {item.value}
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-medium text-[#7cc0ff] shrink-0">
                    {item.action}
                  </span>
                </a>
              );
            })}

            {/* Direct CTA card */}
            <div className="glass-card rounded-3xl p-7 sm:p-8 border-[#7cc0ff]/25">
              <h3 className="text-xl font-bold font-space text-white mb-2">
                Start a conversation
              </h3>
              <p className="text-sm text-[#9ea5b4] mb-6 leading-relaxed">
                Have a film concept, an AI experiment, or an interactive product in mind?
                Send a note and let&apos;s build it together.
              </p>
              <a
                href="mailto:hello@dverse.studio"
                className="btn-press min-h-[48px] px-7 py-3 rounded-full bg-[#7cc0ff] text-[#04121f] font-semibold text-sm inline-flex items-center justify-center [@media(hover:hover)]:hover:bg-[#5aa9f7]"
              >
                Email Dhairya
              </a>
            </div>
          </div>
        </div>

        <footer className="mt-24 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9ea5b4]">
          <p className="tabular-nums">© 2026 Dhairya Shah — D&apos;Verse</p>
          <p>Built with React, Three.js, and WebGL</p>
        </footer>
      </div>
    </section>
  );
}
