interface AIProject {
  title: string;
  status: 'Active' | 'Beta' | 'Research';
  description: string;
  capabilities: string[];
}

const aiProjects: AIProject[] = [
  {
    title: 'Neural Video Gen',
    status: 'Active',
    description:
      'A text-to-video pipeline pairing prompt conditioning with camera-motion controls for short-form visual sequences.',
    capabilities: ['Text-to-video', 'Style control', 'Motion guidance'],
  },
  {
    title: 'Generative Storytelling',
    status: 'Beta',
    description:
      'A branching narrative engine that tracks scene state and character continuity across interactive story drafts.',
    capabilities: ['Script structure', 'State tracking', 'Branching paths'],
  },
  {
    title: 'Visual Intelligence',
    status: 'Research',
    description:
      'Computer vision experiments for scene layout analysis, subject detection, and automatic frame composition.',
    capabilities: ['Scene analysis', 'Object detection', 'Framing cues'],
  },
  {
    title: 'Voice Synthesis',
    status: 'Active',
    description:
      'Multilingual character voice synthesis tools built for narration tests and prototype film dubbing.',
    capabilities: ['Voice modeling', 'Multilingual output', 'Tone pacing'],
  },
];

function PipelineDiagram() {
  return (
    <div
      className="surface-panel-subtle p-5 sm:p-6 mb-10 overflow-x-auto"
      aria-label="D’AI generation pipeline"
    >
      <svg
        role="img"
        aria-labelledby="dai-pipeline-title dai-pipeline-desc"
        viewBox="0 0 880 144"
        className="w-full h-auto block"
        style={{ minWidth: '640px' }}
      >
        <title id="dai-pipeline-title">D’AI creative generation pipeline</title>
        <desc id="dai-pipeline-desc">
          Four-stage orthogonal flow from script prompt to context conditioning,
          model inference, and rendered media output.
        </desc>

        <defs>
          <marker
            id="arrow-muted"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 1 1 L 9 5 L 1 9 z" fill="var(--ink-muted)" />
          </marker>
          <marker
            id="arrow-accent"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 1 1 L 9 5 L 1 9 z" fill="var(--accent)" />
          </marker>
        </defs>

        <line
          x1="196"
          y1="72"
          x2="240"
          y2="72"
          stroke="var(--ink-muted)"
          strokeWidth="1.5"
          markerEnd="url(#arrow-muted)"
        />
        <line
          x1="416"
          y1="72"
          x2="460"
          y2="72"
          stroke="var(--accent)"
          strokeWidth="1.75"
          markerEnd="url(#arrow-accent)"
        />
        <line
          x1="636"
          y1="72"
          x2="680"
          y2="72"
          stroke="var(--ink-muted)"
          strokeWidth="1.5"
          markerEnd="url(#arrow-muted)"
        />

        <g>
          <rect
            x="20"
            y="32"
            width="176"
            height="80"
            rx="6"
            fill="var(--bg-surface)"
            stroke="var(--border-strong)"
            strokeWidth="1"
          />
          <text
            x="36"
            y="62"
            fill="var(--ink-primary)"
            fontSize="14"
            fontWeight="600"
            fontFamily="var(--font-sans)"
          >
            01 Input brief
          </text>
          <text
            x="36"
            y="88"
            fill="var(--ink-muted)"
            fontSize="12"
            fontFamily="var(--font-mono)"
          >
            script / stills
          </text>
        </g>

        <g>
          <rect
            x="244"
            y="32"
            width="172"
            height="80"
            rx="6"
            fill="var(--bg-surface)"
            stroke="var(--border-strong)"
            strokeWidth="1"
          />
          <text
            x="260"
            y="62"
            fill="var(--ink-primary)"
            fontSize="14"
            fontWeight="600"
            fontFamily="var(--font-sans)"
          >
            02 Conditioning
          </text>
          <text
            x="260"
            y="88"
            fill="var(--ink-muted)"
            fontSize="12"
            fontFamily="var(--font-mono)"
          >
            camera / style
          </text>
        </g>

        <g>
          <rect
            x="464"
            y="32"
            width="172"
            height="80"
            rx="6"
            fill="var(--accent-tint)"
            stroke="var(--accent)"
            strokeWidth="1.5"
          />
          <text
            x="480"
            y="62"
            fill="var(--ink-primary)"
            fontSize="14"
            fontWeight="600"
            fontFamily="var(--font-sans)"
          >
            03 Model pass
          </text>
          <text
            x="480"
            y="88"
            fill="var(--accent)"
            fontSize="12"
            fontFamily="var(--font-mono)"
          >
            video / voice / nlp
          </text>
        </g>

        <g>
          <rect
            x="684"
            y="32"
            width="176"
            height="80"
            rx="6"
            fill="var(--bg-surface)"
            stroke="var(--border-strong)"
            strokeWidth="1"
          />
          <text
            x="700"
            y="62"
            fill="var(--ink-primary)"
            fontSize="14"
            fontWeight="600"
            fontFamily="var(--font-sans)"
          >
            04 Media export
          </text>
          <text
            x="700"
            y="88"
            fill="var(--ink-muted)"
            fontSize="12"
            fontFamily="var(--font-mono)"
          >
            review / timeline
          </text>
        </g>
      </svg>
    </div>
  );
}

export function DAISection() {
  return (
    <section id="ai" className="site-section">
      <div className="site-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3">
            <h2 className="type-section">D’AI</h2>
            <p className="type-body">
              Applied machine learning tools built to support film production,
              branching narratives, visual framing, and voice prototyping.
            </p>
          </div>
          <span className="type-meta">04 research tracks</span>
        </div>

        <PipelineDiagram />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {aiProjects.map((project) => (
            <article
              key={project.title}
              className="surface-panel p-6 sm:p-7 flex flex-col justify-between gap-6"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="type-heading">{project.title}</h3>
                  <span
                    className={`tag-chip shrink-0 ${
                      project.status === 'Active' ? 'tag-chip-accent' : ''
                    }`}
                  >
                    {project.status}
                  </span>
                </div>
                <p className="type-body text-sm sm:text-base">
                  {project.description}
                </p>
              </div>

              <div
                className="flex flex-wrap gap-2 pt-4"
                style={{ borderTop: '1px solid var(--border-hairline)' }}
              >
                {project.capabilities.map((capability) => (
                  <span key={capability} className="tag-chip">
                    {capability}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
