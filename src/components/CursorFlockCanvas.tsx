import { useEffect, useRef } from 'react';

interface CursorAgent {
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  color: string;
  label?: string;
  orbitOffset: number;
  wanderSeed: number;
}

const FLOCK_COLORS = ['#3B82F6', '#06B6D4', '#8B5CF6', '#F59E0B', '#10B981'];
const SKILL_PILL_LABELS = [
  'C/C++',
  'DSA',
  'System Opt',
  'React / TS',
  'Three.js',
  'PC Build',
  'Linux',
  'Web Dev',
  'Firestore',
  'Quuanghh',
];

function drawMultiplayerCursor(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  angle: number,
  color: string,
  label?: string,
) {
  ctx.save();
  ctx.translate(x, y);

  ctx.save();
  ctx.rotate(angle);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(14.5, 5.8);
  ctx.lineTo(6.6, 8.2);
  ctx.lineTo(4.0, 15.2);
  ctx.closePath();

  ctx.shadowColor = color;
  ctx.shadowBlur = 9;
  ctx.fillStyle = color;
  ctx.fill();

  ctx.shadowBlur = 0;
  ctx.lineWidth = 1.1;
  ctx.strokeStyle = 'rgba(248, 250, 252, 0.88)';
  ctx.stroke();
  ctx.restore();

  if (label) {
    ctx.font = '600 10px "JetBrains Mono", monospace';
    const textW = ctx.measureText(label).width;
    const padX = 7;
    const boxW = textW + padX * 2;
    const boxH = 18;
    const lx = 14;
    const ly = 13;

    ctx.fillStyle = 'rgba(11, 14, 20, 0.86)';
    ctx.strokeStyle = `${color}88`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(lx, ly, boxW, boxH, 999);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#F8FAFC';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, lx + padX, ly + boxH / 2 + 0.5);
  }

  ctx.restore();
}

export function CursorFlockCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const baseCount = width < 768 ? 8 : 16;
    let activeCount = baseCount;

    const agents: CursorAgent[] = Array.from({ length: baseCount }, (_, idx) => {
      const theta = (idx / baseCount) * Math.PI * 2;
      const radius = Math.min(width, height) * 0.34;
      return {
        x: width * 0.5 + Math.cos(theta) * radius,
        y: height * 0.5 + Math.sin(theta) * radius,
        vx: -Math.sin(theta) * 1.4,
        vy: Math.cos(theta) * 1.4,
        angle: theta,
        color: FLOCK_COLORS[idx % FLOCK_COLORS.length],
        label: idx < SKILL_PILL_LABELS.length ? SKILL_PILL_LABELS[idx] : undefined,
        orbitOffset: theta,
        wanderSeed: Math.random() * Math.PI * 2,
      };
    });

    const mouse = { x: width / 2, y: height / 2, active: false };
    let lastScrollY = window.scrollY;
    let scrollGust = 0;
    let footerInView = false;

    const onMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };
    const onMouseLeave = () => {
      mouse.active = false;
    };
    const onScroll = () => {
      const currentY = window.scrollY;
      scrollGust = Math.max(-26, Math.min(26, (currentY - lastScrollY) * 0.45));
      lastScrollY = currentY;
    };

    const footerEl = document.getElementById('contact');
    const footerObserver = footerEl
      ? new IntersectionObserver(
          (entries) => {
            footerInView = entries.some((entry) => entry.isIntersecting);
          },
          { threshold: 0.25 },
        )
      : null;
    if (footerEl && footerObserver) footerObserver.observe(footerEl);

    let tabVisible = !document.hidden;
    const onVisibilityChange = () => {
      tabVisible = !document.hidden;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);

    let lastTime = performance.now();
    let slowFrameStreak = 0;
    let rafId = 0;

    const tick = (now: number) => {
      const dt = now - lastTime;
      lastTime = now;

      if (!tabVisible) {
        rafId = requestAnimationFrame(tick);
        return;
      }

      // Real-time FPS telemetry: scale down count if sustained frame time exceeds 16.6ms
      if (dt > 18.5 && dt < 120) {
        slowFrameStreak += 1;
        if (slowFrameStreak >= 18 && activeCount > 4) {
          activeCount = Math.max(4, activeCount - 2);
          slowFrameStreak = 0;
        }
      } else {
        slowFrameStreak = Math.max(0, slowFrameStreak - 1);
      }

      ctx.clearRect(0, 0, width, height);
      ctx.globalAlpha = 0.72;
      scrollGust *= 0.91;

      const footerTargetX = width < 768 ? width * 0.5 : width * 0.28;
      const footerTargetY = height * 0.48;

      for (let i = 0; i < activeCount; i++) {
        const p = agents[i];
        p.wanderSeed += 0.011 + (i % 3) * 0.003;

        if (footerInView) {
          const ringAngle = p.orbitOffset + now * 0.0008;
          const rx = Math.min(width * 0.24, 210) + (i % 3) * 26;
          const ry = rx * 0.62;
          const tx = footerTargetX + Math.cos(ringAngle) * rx;
          const ty = footerTargetY + Math.sin(ringAngle) * ry;
          p.vx += (tx - p.x) * 0.0048;
          p.vy += (ty - p.y) * 0.0048;
        } else {
          // Orbital drift along viewport lanes
          const laneAngle = p.orbitOffset + now * 0.00024;
          const homeX = width * 0.5 + Math.cos(laneAngle) * (width * 0.41);
          const homeY = height * 0.5 + Math.sin(laneAngle * 1.12) * (height * 0.39);

          p.vx += (homeX - p.x) * 0.0009 + Math.cos(p.wanderSeed) * 0.036;
          p.vy += (homeY - p.y) * 0.0009 + Math.sin(p.wanderSeed * 0.88) * 0.036;

          // Mouse curiosity at medium distance & smooth close repulsion
          if (mouse.active) {
            const dx = mouse.x - p.x;
            const dy = mouse.y - p.y;
            const dist = Math.hypot(dx, dy) || 1;
            if (dist < 135) {
              const push = ((135 - dist) / 135) * 0.42;
              p.vx -= (dx / dist) * push;
              p.vy -= (dy / dist) * push;
            } else if (dist < 340) {
              // Gentle tangential swirl + subtle curiosity attraction
              p.vx += (dx / dist) * 0.032 - (dy / dist) * 0.055;
              p.vy += (dy / dist) * 0.032 + (dx / dist) * 0.055;
            }
          }
        }

        // Boids separation so pointers never stack
        for (let j = 0; j < activeCount; j++) {
          if (i === j) continue;
          const other = agents[j];
          const sdx = p.x - other.x;
          const sdy = p.y - other.y;
          const sdist = Math.hypot(sdx, sdy);
          if (sdist > 0 && sdist < 72) {
            const sep = ((72 - sdist) / 72) * 0.14;
            p.vx += (sdx / sdist) * sep;
            p.vy += (sdy / sdist) * sep;
          }
        }

        // Scroll-velocity wind gust
        p.vy -= scrollGust * 0.034;
        p.vx += scrollGust * 0.008 * Math.cos(p.orbitOffset);

        const speed = Math.hypot(p.vx, p.vy);
        const maxSpeed = footerInView ? 3.4 : 2.5;
        if (speed > maxSpeed) {
          p.vx = (p.vx / speed) * maxSpeed;
          p.vy = (p.vy / speed) * maxSpeed;
        }

        p.vx *= 0.972;
        p.vy *= 0.972;
        p.x += p.vx;
        p.y += p.vy;

        const pad = 48;
        if (p.x < -pad) p.x = width + pad;
        if (p.x > width + pad) p.x = -pad;
        if (p.y < -pad) p.y = height + pad;
        if (p.y > height + pad) p.y = -pad;

        const targetAngle = Math.atan2(p.vy, p.vx) - Math.PI / 4;
        const deltaAngle = Math.atan2(
          Math.sin(targetAngle - p.angle),
          Math.cos(targetAngle - p.angle),
        );
        p.angle += deltaAngle * 0.16;

        drawMultiplayerCursor(ctx, p.x, p.y, p.angle, p.color, p.label);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      footerObserver?.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[15] select-none"
    />
  );
}
