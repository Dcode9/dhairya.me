import { useEffect, useRef, useState } from 'react';

interface Stroke {
  color: 'ink' | 'accent';
  points: Array<{ x: number; y: number }>;
}

const features = [
  {
    title: 'Google Sign-In',
    description:
      'Sign in with a Google account to open your saved boards from any browser without manual password setup.',
  },
  {
    title: 'Cloud Boards',
    description:
      'Boards persist to the cloud automatically so sketches and layouts remain available across devices.',
  },
  {
    title: 'Real-Time Collaboration',
    description:
      'Multiple people can sketch and annotate the same workspace together with live stroke updates.',
  },
  {
    title: 'Rich Drawing Tools',
    description:
      'Freehand pen, highlighter, geometric shapes, text labels, and image placement in one unified toolbar.',
  },
  {
    title: 'Cross-Platform',
    description:
      'Responsive canvas controls tuned for desktop pointers, trackpads, tablets, and phone touchscreens.',
  },
  {
    title: 'Share and Export',
    description:
      'Share a direct board link or export finished diagrams to PNG, PDF, and SVG for slides and docs.',
  },
];

export function WebBoardSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawingRef = useRef(false);
  const strokesRef = useRef<Stroke[]>([]);
  const [inkMode, setInkMode] = useState<'accent' | 'ink'>('accent');
  const [strokeCount, setStrokeCount] = useState(0);

  const redraw = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const styles = getComputedStyle(document.documentElement);
    const inkColor = styles.getPropertyValue('--ink-primary').trim() || '#f4f2ed';
    const accentColor = styles.getPropertyValue('--accent').trim() || '#d97736';
    const dotColor = 'rgba(244, 242, 237, 0.14)';

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = dotColor;
    for (let x = 24; x < canvas.width; x += 28) {
      for (let y = 24; y < canvas.height; y += 28) {
        ctx.fillRect(x, y, 1.5, 1.5);
      }
    }

    for (const stroke of strokesRef.current) {
      if (stroke.points.length < 2) continue;
      ctx.beginPath();
      ctx.strokeStyle = stroke.color === 'accent' ? accentColor : inkColor;
      ctx.lineWidth = 2.5;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.moveTo(stroke.points[0].x, stroke.points[0].y);
      for (let i = 1; i < stroke.points.length; i++) {
        ctx.lineTo(stroke.points[i].x, stroke.points[i].y);
      }
      ctx.stroke();
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const syncSize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(300, Math.floor(rect.width * dpr));
      canvas.height = Math.max(220, Math.floor(rect.height * dpr));
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      redraw();
    };

    syncSize();
    window.addEventListener('resize', syncSize);
    return () => window.removeEventListener('resize', syncSize);
  }, []);

  const getPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    const pt = getPoint(e);
    strokesRef.current.push({ color: inkMode, points: [pt, pt] });
    setStrokeCount(strokesRef.current.length);
    redraw();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    const current = strokesRef.current[strokesRef.current.length - 1];
    if (!current) return;
    current.points.push(getPoint(e));
    redraw();
  };

  const handlePointerUp = () => {
    drawingRef.current = false;
  };

  const handleUndo = () => {
    strokesRef.current.pop();
    setStrokeCount(strokesRef.current.length);
    redraw();
  };

  const handleClear = () => {
    strokesRef.current = [];
    setStrokeCount(0);
    redraw();
  };

  return (
    <section id="webboard" className="site-section">
      <div className="site-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3">
            <h2 className="type-section">WebBoard</h2>
            <p className="type-body">
              A browser-based collaborative whiteboard with cloud sync, drawing
              tools, and vector export. Sketch directly on the live surface below.
            </p>
          </div>
          <span className="type-meta">Live interactive preview</span>
        </div>

        <div className="surface-panel p-4 sm:p-5 mb-12 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2" role="group" aria-label="Ink color">
              <button
                type="button"
                onClick={() => setInkMode('accent')}
                aria-pressed={inkMode === 'accent'}
                className="btn-ghost text-sm"
                style={{
                  borderColor:
                    inkMode === 'accent'
                      ? 'var(--accent-border)'
                      : 'var(--border-hairline)',
                  backgroundColor:
                    inkMode === 'accent' ? 'var(--accent-tint)' : 'transparent',
                  color:
                    inkMode === 'accent'
                      ? 'var(--ink-primary)'
                      : 'var(--ink-secondary)',
                }}
              >
                <span
                  className="w-3 h-3 rounded-full inline-block"
                  style={{ backgroundColor: 'var(--accent)' }}
                  aria-hidden="true"
                />
                <span>Amber ink</span>
              </button>

              <button
                type="button"
                onClick={() => setInkMode('ink')}
                aria-pressed={inkMode === 'ink'}
                className="btn-ghost text-sm"
                style={{
                  borderColor:
                    inkMode === 'ink'
                      ? 'var(--border-strong)'
                      : 'var(--border-hairline)',
                  backgroundColor:
                    inkMode === 'ink' ? 'var(--bg-surface-hover)' : 'transparent',
                  color:
                    inkMode === 'ink'
                      ? 'var(--ink-primary)'
                      : 'var(--ink-secondary)',
                }}
              >
                <span
                  className="w-3 h-3 rounded-full inline-block"
                  style={{ backgroundColor: 'var(--ink-primary)' }}
                  aria-hidden="true"
                />
                <span>Bone ink</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleUndo}
                disabled={strokeCount === 0}
                className="btn-ghost text-sm disabled:opacity-40 disabled:cursor-not-allowed"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                Undo
              </button>
              <button
                type="button"
                onClick={handleClear}
                disabled={strokeCount === 0}
                className="btn-ghost text-sm disabled:opacity-40 disabled:cursor-not-allowed"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                Clear board
              </button>
            </div>
          </div>

          <div
            className="relative w-full h-64 sm:h-72 rounded-lg overflow-hidden"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              border: '1px solid var(--border-hairline)',
            }}
          >
            <canvas
              ref={canvasRef}
              aria-label="Interactive WebBoard sketch canvas. Drag with pointer or touch to draw."
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className="w-full h-full block touch-none cursor-crosshair"
            />
            {strokeCount === 0 && (
              <p
                className="pointer-events-none absolute inset-0 flex items-center justify-center text-sm px-4 text-center"
                style={{ color: 'var(--ink-muted)' }}
              >
                Draw anywhere on this canvas to test WebBoard strokes
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="pt-5 space-y-2"
              style={{ borderTop: '1px solid var(--border-hairline)' }}
            >
              <h3 className="type-heading text-lg">{feature.title}</h3>
              <p className="type-body text-sm sm:text-base">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
