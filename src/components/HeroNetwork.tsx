import React, { useEffect, useRef } from 'react';

interface Node {
  x: number;
  y: number;
  baseXPct: number;
  baseYPct: number;
  vx: number;
  vy: number;
  r: number;
  breathePhase: number;
  breatheSpeed: number;
}

// Two loose clusters — People/Skills on the left, Organizations/Opportunities on the
// right — kept out of the center column so they never sit directly behind the headline.
const NODES: Array<{ xPct: number; yPct: number; r: number }> = [
  { xPct: 6, yPct: 18, r: 5 },
  { xPct: 14, yPct: 38, r: 4 },
  { xPct: 5, yPct: 56, r: 6 },
  { xPct: 16, yPct: 73, r: 4 },
  { xPct: 8, yPct: 89, r: 5 },
  { xPct: 94, yPct: 16, r: 5 },
  { xPct: 86, yPct: 35, r: 4 },
  { xPct: 95, yPct: 54, r: 6 },
  { xPct: 88, yPct: 72, r: 4 },
];

const CONNECTIONS: Array<[number, number]> = [
  [0, 1], [1, 2], [2, 3], [3, 4], [0, 2],
  [5, 6], [6, 7], [7, 8],
];

const FLOAT_MS = 1800;
const FORM_MS = 1900;
const NODE_COLOR = '112, 196, 232'; // #70C4E8
const LINE_COLOR = '240, 139, 52'; // #F08B34
const MOUSE_RADIUS = 150;

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export const HeroNetwork: React.FC<{ className?: string }> = ({ className = '' }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    // Establish real dimensions before seeding node positions off of them.
    resize();

    const nodes: Node[] = NODES.map((n) => ({
      x: (n.xPct / 100) * width + (Math.random() - 0.5) * 40,
      y: (n.yPct / 100) * height + (Math.random() - 0.5) * 40,
      baseXPct: n.xPct,
      baseYPct: n.yPct,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: n.r,
      breathePhase: Math.random() * Math.PI * 2,
      breatheSpeed: 0.4 + Math.random() * 0.3,
    }));

    const mouse = { x: -9999, y: -9999 };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const handleMouseLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    const start = performance.now();
    let raf = 0;

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      const pos = nodes.map((n) => ({
        x: (n.baseXPct / 100) * width,
        y: (n.baseYPct / 100) * height,
      }));
      drawConnections(pos, 1);
      pos.forEach((p, i) => drawNode(p.x, p.y, nodes[i].r, 0.85));
    };

    function drawNode(x: number, y: number, r: number, alpha: number) {
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, r * 2.4);
      gradient.addColorStop(0, `rgba(${NODE_COLOR}, ${0.55 * alpha})`);
      gradient.addColorStop(1, `rgba(${NODE_COLOR}, 0)`);
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(x, y, r * 2.4, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.fillStyle = `rgba(${NODE_COLOR}, ${0.75 * alpha})`;
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    function drawConnections(pos: { x: number; y: number }[], alpha: number) {
      CONNECTIONS.forEach(([a, b]) => {
        const pa = pos[a];
        const pb = pos[b];
        let lineAlpha = 0.28 * alpha;
        const midX = (pa.x + pb.x) / 2;
        const midY = (pa.y + pb.y) / 2;
        const dm = Math.hypot(mouse.x - midX, mouse.y - midY);
        if (dm < MOUSE_RADIUS) {
          lineAlpha += (1 - dm / MOUSE_RADIUS) * 0.35;
        }
        ctx.beginPath();
        ctx.strokeStyle = `rgba(${LINE_COLOR}, ${Math.min(lineAlpha, 0.6)})`;
        ctx.lineWidth = 1;
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        ctx.stroke();
      });
    }

    if (reduceMotion) {
      drawStatic();
      return () => {
        resizeObserver.disconnect();
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseleave', handleMouseLeave);
      };
    }

    const tick = (now: number) => {
      const elapsed = now - start;
      ctx.clearRect(0, 0, width, height);

      const positions = nodes.map((n) => {
        let x: number;
        let y: number;

        if (elapsed < FLOAT_MS) {
          // Phase 1: independent slow floating drift.
          n.x += n.vx;
          n.y += n.vy;
          const zoneX = (n.baseXPct / 100) * width;
          const zoneY = (n.baseYPct / 100) * height;
          if (Math.abs(n.x - zoneX) > 30) n.vx *= -1;
          if (Math.abs(n.y - zoneY) > 30) n.vy *= -1;
          x = n.x;
          y = n.y;
        } else if (elapsed < FLOAT_MS + FORM_MS) {
          // Phase 2: ease from the last floating position into formation.
          const t = easeInOutCubic((elapsed - FLOAT_MS) / FORM_MS);
          const targetX = (n.baseXPct / 100) * width;
          const targetY = (n.baseYPct / 100) * height;
          x = n.x + (targetX - n.x) * t;
          y = n.y + (targetY - n.y) * t;
          if (t > 0.98) {
            n.x = targetX;
            n.y = targetY;
          }
        } else {
          // Phase 3: settled — gentle breathing + slow drift, forever.
          const t = (elapsed - FLOAT_MS - FORM_MS) / 1000;
          const baseX = (n.baseXPct / 100) * width;
          const baseY = (n.baseYPct / 100) * height;
          const angle = n.breathePhase + t * n.breatheSpeed;
          x = baseX + Math.cos(angle) * 6;
          y = baseY + Math.sin(angle * 1.3) * 6;
        }

        // Mouse repulsion, applied as a render-time offset only.
        const dx = x - mouse.x;
        const dy = y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < MOUSE_RADIUS && dist > 0.01) {
          const push = (1 - dist / MOUSE_RADIUS) * 18;
          x += (dx / dist) * push;
          y += (dy / dist) * push;
        }

        return { x, y };
      });

      const formProgress = Math.min(Math.max((elapsed - FLOAT_MS) / FORM_MS, 0), 1);
      drawConnections(positions, formProgress);
      positions.forEach((p, i) => {
        const nodeAlpha = elapsed < FLOAT_MS ? 0.6 : 0.85;
        drawNode(p.x, p.y, nodes[i].r, nodeAlpha);
      });

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div ref={containerRef} className={`absolute inset-0 pointer-events-none ${className}`}>
      <canvas ref={canvasRef} />
    </div>
  );
};
