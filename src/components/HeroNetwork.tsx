import React, { useEffect, useRef, useState } from 'react';
import { motion, useAnimation, useMotionValue, useTransform, MotionValue } from 'motion/react';

interface NodeSpec {
  xPct: number;
  yPct: number;
  r: number;
}

// Two loose clusters — People/Skills on the left, Organizations/Opportunities on the
// right — kept out of the center column so they never sit directly behind the headline.
const NODES: NodeSpec[] = [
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
  [0, 1], [1, 2], [0, 2], [2, 3], [3, 4],
  [5, 6], [6, 7], [7, 8],
];

// Node 0 lights up first and large — the "signature" moment the rest of the network grows from.
const NODE_DELAY_MS = [400, 900, 1700, 2200, 2600, 2700, 3000, 3300, 3600];

const CONNECTION_TIMING: Array<{ start: number; duration: number }> = [
  { start: 1000, duration: 900 },  // 0-1: the first connection, drawn slow and deliberate
  { start: 1900, duration: 700 },  // 1-2
  { start: 2000, duration: 700 },  // 0-2
  { start: 2400, duration: 700 },  // 2-3
  { start: 2800, duration: 700 },  // 3-4
  { start: 3000, duration: 700 },  // 5-6: right side begins
  { start: 3300, duration: 700 },  // 6-7
  { start: 3600, duration: 700 },  // 7-8
];

export const NETWORK_SETTLE_MS = 4600;

const NODE_COLOR = '#70C4E8';
const LINE_COLOR = '#F08B34';
const MOUSE_RADIUS = 140;

function useReducedMotionQuery() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
  }, []);
  return reduced;
}

const NetworkNode: React.FC<{
  x: number;
  y: number;
  r: number;
  signature: boolean;
  delay: number;
  trigger: boolean;
  settled: boolean;
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
}> = ({ x, y, r, signature, delay, trigger, settled, mouseX, mouseY }) => {
  const controls = useAnimation();
  const restScale = signature ? 1.8 : 1;

  useEffect(() => {
    if (!trigger) {
      controls.set({ opacity: 0, scale: 0.2 });
      return;
    }
    let cancelled = false;
    (async () => {
      await controls.start({
        opacity: 1,
        scale: [0.2, signature ? 2.15 : 1.3, restScale],
        transition: { delay: delay / 1000, duration: 0.9, ease: 'easeOut' },
      });
      if (cancelled) return;
      controls.start({
        scale: [restScale, restScale * 1.04, restScale],
        opacity: [0.85, 1, 0.85],
        transition: { duration: 4 + Math.random() * 2, repeat: Infinity, ease: 'easeInOut' },
      });
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trigger]);

  const offsetX = useTransform([mouseX, mouseY], (values: number[]) => {
    if (!settled) return 0;
    const [mx, my] = values;
    const dx = x - mx;
    const dy = y - my;
    const dist = Math.hypot(dx, dy);
    if (dist > MOUSE_RADIUS || dist < 0.01) return 0;
    return (dx / dist) * (1 - dist / MOUSE_RADIUS) * 10;
  });
  const offsetY = useTransform([mouseX, mouseY], (values: number[]) => {
    if (!settled) return 0;
    const [mx, my] = values;
    const dx = x - mx;
    const dy = y - my;
    const dist = Math.hypot(dx, dy);
    if (dist > MOUSE_RADIUS || dist < 0.01) return 0;
    return (dy / dist) * (1 - dist / MOUSE_RADIUS) * 10;
  });

  return (
    <motion.g
      initial={{ opacity: 0, scale: 0.2 }}
      animate={controls}
      style={{ x: offsetX, y: offsetY, transformOrigin: `${x}px ${y}px` }}
    >
      <circle cx={x} cy={y} r={r * 2.6} fill="url(#hero-node-glow)" />
      <circle cx={x} cy={y} r={r} fill={NODE_COLOR} opacity={0.9} />
    </motion.g>
  );
};

const NetworkConnection: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  start: number;
  duration: number;
  trigger: boolean;
  settled: boolean;
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
}> = ({ x1, y1, x2, y2, start, duration, trigger, settled, mouseX, mouseY }) => {
  const lineControls = useAnimation();
  const pulseControls = useAnimation();

  useEffect(() => {
    if (!trigger) {
      lineControls.set({ pathLength: 0 });
      pulseControls.set({ opacity: 0 });
      return;
    }
    lineControls.start({
      pathLength: 1,
      transition: { delay: start / 1000, duration: duration / 1000, ease: 'easeOut' },
    });
    pulseControls.start({
      cx: [x1, x2],
      cy: [y1, y2],
      opacity: [0, 1, 1, 0],
      transition: {
        delay: start / 1000,
        duration: duration / 1000 + 0.15,
        times: [0, 0.12, 0.85, 1],
        ease: 'easeOut',
      },
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trigger]);

  const midX = (x1 + x2) / 2;
  const midY = (y1 + y2) / 2;
  const lineOpacity = useTransform([mouseX, mouseY], (values: number[]) => {
    if (!settled) return 0.55;
    const [mx, my] = values;
    const dist = Math.hypot(mx - midX, my - midY);
    if (dist > MOUSE_RADIUS) return 0.55;
    return 0.55 + (1 - dist / MOUSE_RADIUS) * 0.4;
  });

  return (
    <>
      <motion.line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke={LINE_COLOR}
        strokeWidth={1}
        style={{ opacity: lineOpacity }}
        initial={{ pathLength: 0 }}
        animate={lineControls}
      />
      <motion.circle
        r={3}
        fill={LINE_COLOR}
        style={{ filter: 'blur(1px)' }}
        initial={{ cx: x1, cy: y1, opacity: 0 }}
        animate={pulseControls}
      />
    </>
  );
};

const IdlePulse: React.FC<{ x1: number; y1: number; x2: number; y2: number }> = ({ x1, y1, x2, y2 }) => (
  <motion.circle
    r={3}
    fill={LINE_COLOR}
    style={{ filter: 'blur(1px)' }}
    initial={{ cx: x1, cy: y1, opacity: 0 }}
    animate={{ cx: [x1, x2], cy: [y1, y2], opacity: [0, 0.85, 0.85, 0] }}
    transition={{ duration: 1.4, times: [0, 0.15, 0.85, 1], ease: 'easeInOut' }}
  />
);

export const HeroNetwork: React.FC<{ className?: string; trigger: boolean }> = ({ className = '', trigger }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [settled, setSettled] = useState(false);
  const [idlePulse, setIdlePulse] = useState<{ pair: [number, number]; key: number } | null>(null);
  const mouseX = useMotionValue(-9999);
  const mouseY = useMotionValue(-9999);
  const reducedMotion = useReducedMotionQuery();

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = () => {
      const rect = el.getBoundingClientRect();
      setSize({ width: rect.width, height: rect.height });
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!trigger) {
      setSettled(false);
      return;
    }
    const settleAt = reducedMotion ? 300 : NETWORK_SETTLE_MS;
    const t = setTimeout(() => setSettled(true), settleAt);
    return () => clearTimeout(t);
  }, [trigger, reducedMotion]);

  useEffect(() => {
    if (!settled || reducedMotion) return;
    let cancelled = false;
    let timer: ReturnType<typeof setTimeout>;
    const schedule = () => {
      timer = setTimeout(() => {
        if (cancelled) return;
        const pair = CONNECTIONS[Math.floor(Math.random() * CONNECTIONS.length)];
        setIdlePulse({ pair, key: Date.now() });
        schedule();
      }, 5000 + Math.random() * 3000);
    };
    schedule();
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [settled, reducedMotion]);

  useEffect(() => {
    if (!settled) return;
    const el = containerRef.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      mouseX.set(e.clientX - rect.left);
      mouseY.set(e.clientY - rect.top);
    };
    const onLeave = () => {
      mouseX.set(-9999);
      mouseY.set(-9999);
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseleave', onLeave);
    };
  }, [settled, mouseX, mouseY]);

  const pts = NODES.map((n) => ({
    x: (n.xPct / 100) * size.width,
    y: (n.yPct / 100) * size.height,
  }));
  const ready = size.width > 0;

  return (
    <div ref={containerRef} className={`absolute inset-0 pointer-events-none ${className}`}>
      <svg width="100%" height="100%" className="overflow-visible">
        <defs>
          <radialGradient id="hero-node-glow">
            <stop offset="0%" stopColor={NODE_COLOR} stopOpacity="0.55" />
            <stop offset="100%" stopColor={NODE_COLOR} stopOpacity="0" />
          </radialGradient>
        </defs>

        {ready &&
          CONNECTIONS.map(([a, b], i) => (
            <NetworkConnection
              key={i}
              x1={pts[a].x}
              y1={pts[a].y}
              x2={pts[b].x}
              y2={pts[b].y}
              start={reducedMotion ? 0 : CONNECTION_TIMING[i].start}
              duration={reducedMotion ? 200 : CONNECTION_TIMING[i].duration}
              trigger={trigger}
              settled={settled}
              mouseX={mouseX}
              mouseY={mouseY}
            />
          ))}

        {ready && idlePulse && (
          <IdlePulse
            key={idlePulse.key}
            x1={pts[idlePulse.pair[0]].x}
            y1={pts[idlePulse.pair[0]].y}
            x2={pts[idlePulse.pair[1]].x}
            y2={pts[idlePulse.pair[1]].y}
          />
        )}

        {ready &&
          NODES.map((n, i) => (
            <NetworkNode
              key={i}
              x={pts[i].x}
              y={pts[i].y}
              r={n.r}
              signature={i === 0}
              delay={reducedMotion ? 0 : NODE_DELAY_MS[i]}
              trigger={trigger}
              settled={settled}
              mouseX={mouseX}
              mouseY={mouseY}
            />
          ))}
      </svg>
    </div>
  );
};
