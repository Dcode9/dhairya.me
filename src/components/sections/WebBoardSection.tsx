import { useState } from 'react';
import {
  BoardIcon,
  LockIcon,
  CloudIcon,
  UsersIcon,
  PenIcon,
  DevicesIcon,
  ShareIcon,
} from '../Icons';

const features = [
  {
    Icon: LockIcon,
    title: 'Google Sign-In',
    description:
      'Fast authentication with Google Sign-In integration. One click to access your boards from anywhere.',
    highlight: true,
  },
  {
    Icon: CloudIcon,
    title: 'Cloud Boards',
    description:
      'Every whiteboard is automatically saved and synced to the cloud so you can pick up on any device.',
    highlight: true,
  },
  {
    Icon: UsersIcon,
    title: 'Real-Time Collaboration',
    description:
      'Work together simultaneously with your team — live cursors, strokes, and edits in sync.',
    highlight: false,
  },
  {
    Icon: PenIcon,
    title: 'Rich Drawing Tools',
    description:
      'Pen, marker, highlighter, shapes, text, and image placement for visual thinking.',
    highlight: false,
  },
  {
    Icon: DevicesIcon,
    title: 'Cross-Platform',
    description:
      'Responsive canvas designed for desktop, tablet, and phone screens.',
    highlight: false,
  },
  {
    Icon: ShareIcon,
    title: 'Share & Export',
    description:
      'Share boards with a link or export to PNG, PDF, or SVG for presentations and docs.',
    highlight: false,
  },
];

const canvasTools = [
  { id: 'pen', label: 'Freehand pen' },
  { id: 'box', label: 'Frame tool' },
  { id: 'connect', label: 'Connector' },
  { id: 'note', label: 'Text note' },
];

export function WebBoardSection() {
  const [activeTool, setActiveTool] = useState('pen');

  return (
    <section id="webboard" className="section-container py-24 sm:py-32 relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-6">
        <div className="mb-14 max-w-2xl">
          <p className="text-sm font-medium text-[#7cc0ff] mb-3 inline-flex items-center gap-2">
            <BoardIcon className="w-4 h-4" />
            <span>Collaborative tool</span>
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold font-space tracking-[-0.03em] text-white">
            Web<span className="text-editorial">Board</span>
          </h2>
          <p className="text-[#9ea5b4] mt-4 leading-relaxed">
            A real-time collaborative whiteboard that brings teams together with instant
            cloud sync and clean vector tooling.
          </p>
        </div>

        {/* Concentric workspace preview (no faux OS traffic lights) */}
        <div className="glass-card rounded-3xl p-2 mb-14 max-w-4xl">
          <div className="media-frame rounded-2xl bg-[#0e1017] p-5 sm:p-6 relative overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <span className="text-xs text-[#9ea5b4] font-mono">
                webboard.dverse.app
              </span>
              <span className="px-3 py-1 rounded-full bg-[#7cc0ff]/12 border border-[#7cc0ff]/25 text-xs text-[#7cc0ff] font-medium tabular-nums">
                Live canvas preview
              </span>
            </div>

            <div className="h-60 sm:h-64 relative rounded-xl border border-white/[0.08] bg-[#07080c] overflow-hidden">
              <svg
                className="w-full h-full"
                viewBox="0 0 800 256"
                role="img"
                aria-label="Interactive whiteboard preview showing connected Ideas Hub and Design nodes"
              >
                <defs>
                  <pattern
                    id="wb-dots"
                    width="32"
                    height="32"
                    patternUnits="userSpaceOnUse"
                  >
                    <circle cx="16" cy="16" r="0.9" fill="rgba(255,255,255,0.08)" />
                  </pattern>
                </defs>
                <rect width="800" height="256" fill="url(#wb-dots)" />

                {/* Orthogonal connector */}
                <path
                  d="M 280 82 H 340 V 92 H 400"
                  fill="none"
                  stroke="#7cc0ff"
                  strokeWidth="1.5"
                  strokeDasharray="5 4"
                  opacity="0.65"
                />

                <rect
                  x="100"
                  y="44"
                  width="180"
                  height="76"
                  rx="10"
                  fill="#0e1017"
                  stroke="#7cc0ff"
                  strokeWidth="1.5"
                  opacity="0.9"
                />
                <text
                  x="190"
                  y="87"
                  textAnchor="middle"
                  fill="#f4f5f7"
                  fontSize="13"
                  fontFamily="Space Grotesk, sans-serif"
                  fontWeight="600"
                >
                  Ideas Hub
                </text>

                <rect
                  x="400"
                  y="58"
                  width="170"
                  height="68"
                  rx="10"
                  fill="#0e1017"
                  stroke="rgba(255,255,255,0.28)"
                  strokeWidth="1.5"
                />
                <text
                  x="485"
                  y="97"
                  textAnchor="middle"
                  fill="#f4f5f7"
                  fontSize="13"
                  fontFamily="Space Grotesk, sans-serif"
                  fontWeight="600"
                >
                  Design System
                </text>

                <path
                  d="M 150 184 Q 260 148 370 184 T 590 176"
                  fill="none"
                  stroke="#7cc0ff"
                  strokeWidth="2"
                  opacity={activeTool === 'pen' ? 0.85 : 0.35}
                />
              </svg>

              {/* Accessible tool selector */}
              <div
                role="toolbar"
                aria-label="Canvas tool preview"
                className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1 p-1 rounded-full bg-[#0e1017]/90 backdrop-blur-md border border-white/12"
              >
                {canvasTools.map((tool) => {
                  const selected = activeTool === tool.id;
                  return (
                    <button
                      key={tool.id}
                      type="button"
                      onClick={() => setActiveTool(tool.id)}
                      aria-pressed={selected}
                      className={`btn-press min-h-[36px] px-3.5 py-1.5 rounded-full text-xs font-medium ${
                        selected
                          ? 'bg-[#7cc0ff] text-[#04121f]'
                          : 'text-[#9ea5b4] [@media(hover:hover)]:hover:text-white [@media(hover:hover)]:hover:bg-white/[0.06]'
                      }`}
                    >
                      {tool.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature) => {
            const FeatureIcon = feature.Icon;
            return (
              <div
                key={feature.title}
                className={`glass-card glass-card-interactive rounded-2xl p-6 flex items-start gap-4 min-w-0 ${
                  feature.highlight ? 'border-[#7cc0ff]/30' : ''
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/10 text-[#7cc0ff] flex items-center justify-center shrink-0">
                  <FeatureIcon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-base font-bold font-space text-white flex flex-wrap items-center gap-2">
                    <span>{feature.title}</span>
                    {feature.highlight && (
                      <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-[#7cc0ff]/12 text-[#7cc0ff] border border-[#7cc0ff]/25">
                        Core
                      </span>
                    )}
                  </h3>
                  <p className="text-sm text-[#9ea5b4] mt-2 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
