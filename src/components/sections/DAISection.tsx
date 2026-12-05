import { SparkCpuIcon, VideoIcon, BookIcon, EyeIcon, MicIcon } from '../Icons';

const aiProjects = [
  {
    title: 'Neural Video Gen',
    description:
      'AI-driven video generation pipeline that transforms text prompts into cinematic sequences with fine-grained motion control.',
    features: ['Text-to-Video', 'Style Transfer', 'Motion Control'],
    Icon: VideoIcon,
    status: 'Active',
  },
  {
    title: 'Generative Storytelling',
    description:
      'AI-powered narrative engine that crafts stories with dynamic branching paths and expressive pacing.',
    features: ['NLP Engine', 'Emotion AI', 'Branching Logic'],
    Icon: BookIcon,
    status: 'Beta',
  },
  {
    title: 'Visual Intelligence',
    description:
      'Computer vision system for real-time scene analysis, object detection, and intelligent frame composition.',
    features: ['Scene Analysis', 'Object Detection', 'Auto-Compose'],
    Icon: EyeIcon,
    status: 'Research',
  },
  {
    title: 'Voice Synthesis',
    description:
      'Voice cloning and synthesis workflow for creating natural character voices across multiple languages.',
    features: ['Voice Clone', 'Multi-Language', 'Emotion Tone'],
    Icon: MicIcon,
    status: 'Active',
  },
];

const pipelineSteps = ['Input', 'Process', 'Generate', 'Output'];

export function DAISection() {
  return (
    <section id="ai" className="section-container py-24 sm:py-32 relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-6">
        <div className="mb-14 max-w-2xl">
          <p className="text-sm font-medium text-[#7cc0ff] mb-3 inline-flex items-center gap-2">
            <SparkCpuIcon className="w-4 h-4" />
            <span>Artificial intelligence</span>
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold font-space tracking-[-0.03em] text-white">
            D'<span className="text-editorial">AI</span>
          </h2>
          <p className="text-[#9ea5b4] mt-4 leading-relaxed">
            Applied artificial intelligence for creative workflows — from video generation
            to narrative design and real-time visual analysis.
          </p>
        </div>

        {/* AI Pipeline steps */}
        <ol className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-14">
          {pipelineSteps.map((step, i) => (
            <li
              key={step}
              className="glass-card rounded-2xl px-5 py-4 flex items-center gap-3.5"
            >
              <span className="w-9 h-9 rounded-full bg-[#7cc0ff]/12 border border-[#7cc0ff]/30 flex items-center justify-center text-[#7cc0ff] text-sm font-semibold font-mono tabular-nums shrink-0">
                0{i + 1}
              </span>
              <span className="text-sm font-medium text-white/90">{step}</span>
            </li>
          ))}
        </ol>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {aiProjects.map((project) => {
            const ProjectIcon = project.Icon;
            return (
              <article
                key={project.title}
                className="glass-card glass-card-interactive rounded-2xl p-6 sm:p-8 flex flex-col gap-5 min-w-0"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-12 h-12 rounded-xl bg-white/[0.05] border border-white/10 text-[#7cc0ff] flex items-center justify-center shrink-0">
                      <ProjectIcon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-xl font-bold font-space text-white">
                        {project.title}
                      </h3>
                      <span
                        className={`text-xs font-medium px-2.5 py-0.5 rounded-full mt-1.5 inline-block border ${
                          project.status === 'Active'
                            ? 'bg-emerald-500/12 text-emerald-300 border-emerald-500/25'
                            : project.status === 'Beta'
                            ? 'bg-amber-500/12 text-amber-300 border-amber-500/25'
                            : 'bg-[#7cc0ff]/12 text-[#7cc0ff] border-[#7cc0ff]/25'
                        }`}
                      >
                        {project.status}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-[#9ea5b4] leading-relaxed flex-1">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 pt-2 border-t border-white/[0.07]">
                  {project.features.map((feature) => (
                    <span
                      key={feature}
                      className="px-3 py-1.5 rounded-lg text-xs font-medium bg-white/[0.04] text-white/80 border border-white/[0.08]"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
