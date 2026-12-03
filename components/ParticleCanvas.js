import React, { useEffect, useRef } from 'react';

const STORAGE_KEY = 'etech-constellation-spawned';

export const ParticleCanvas = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles = [];
    let spawnedParticles = [];
    let initialized = false;
    let animationFrameId = null;
    let holdSpawnTimer = null;
    const pointer = { x: -9999, y: -9999, active: false };

    const linkDistance = 135;
    const repulsionRadius = 130;

    const loadSpawned = () => {
      try {
        const raw = window.sessionStorage.getItem(STORAGE_KEY);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
      } catch {
        return [];
      }
    };

    const saveSpawned = () => {
      try {
        window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(spawnedParticles));
      } catch {
        // Ignore storage quota errors
      }
    };

    const createParticles = (w, h) => {
      const count = Math.max(18, Math.min(46, Math.round((w * h) / 22000)));
      const next = [];
      for (let i = 0; i < count; i += 1) {
        next.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.42,
          vy: (Math.random() - 0.5) * 0.42,
          r: 1.3 + Math.random() * 1.9,
        });
      }
      return next;
    };

    const spawnBurst = (x, y, count = 5) => {
      if (x < 0 || y < 0 || x > width || y > height) return;
      for (let i = 0; i < count; i += 1) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.25 + Math.random() * 0.55;
        const dot = {
          x: x + (Math.random() - 0.5) * 14,
          y: y + (Math.random() - 0.5) * 14,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          r: 1.4 + Math.random() * 2.0,
        };
        particles.push(dot);
        spawnedParticles.push(dot);
      }
      saveSpawned();
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const nextWidth = Math.max(1, Math.round(rect.width));
      const nextHeight = Math.max(1, Math.round(rect.height));
      if (initialized && nextWidth === width && nextHeight === height) {
        return;
      }

      width = nextWidth;
      height = nextHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (!initialized) {
        spawnedParticles = loadSpawned();
        particles = [...createParticles(width, height), ...spawnedParticles];
        initialized = true;
      }

      for (let i = 0; i < particles.length; i += 1) {
        particles[i].x = Math.max(0, Math.min(width, particles[i].x));
        particles[i].y = Math.max(0, Math.min(height, particles[i].y));
      }
    };

    const drawFrame = (animate) => {
      ctx.clearRect(0, 0, width, height);

      if (animate) {
        for (let i = 0; i < particles.length; i += 1) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;

          if (p.x <= 0 || p.x >= width) {
            p.vx *= -1;
            p.x = Math.max(0, Math.min(width, p.x));
          }
          if (p.y <= 0 || p.y >= height) {
            p.vy *= -1;
            p.y = Math.max(0, Math.min(height, p.y));
          }

          if (pointer.active) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 0 && dist < repulsionRadius) {
              const force = (repulsionRadius - dist) / repulsionRadius;
              p.x += (dx / dist) * force * 1.4;
              p.y += (dy / dist) * force * 1.4;
            }
          }
        }
      }

      ctx.lineWidth = 0.8;
      for (let i = 0; i < particles.length; i += 1) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j += 1) {
          const b = particles[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < linkDistance) {
            const alpha = (1 - dist / linkDistance) * 0.24;
            ctx.strokeStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = () => {
      drawFrame(true);
      animationFrameId = window.requestAnimationFrame(tick);
    };

    resize();

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (prefersReducedMotion) {
        drawFrame(false);
      }
    });
    resizeObserver.observe(canvas);

    const updatePointer = (clientX, clientY) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = clientX - rect.left;
      pointer.y = clientY - rect.top;
      pointer.active =
        pointer.x >= 0 &&
        pointer.y >= 0 &&
        pointer.x <= rect.width &&
        pointer.y <= rect.height;
    };

    const stopHoldSpawn = () => {
      if (holdSpawnTimer) {
        window.clearInterval(holdSpawnTimer);
        holdSpawnTimer = null;
      }
    };

    const handlePointerMove = (event) => {
      updatePointer(event.clientX, event.clientY);
    };

    const handlePointerDown = (event) => {
      if (prefersReducedMotion) return;
      updatePointer(event.clientX, event.clientY);
      spawnBurst(pointer.x, pointer.y, 6);
      stopHoldSpawn();
      holdSpawnTimer = window.setInterval(() => {
        if (pointer.active) {
          spawnBurst(pointer.x, pointer.y, 4);
        }
      }, 140);
    };

    const handlePointerLeave = () => {
      pointer.active = false;
      stopHoldSpawn();
    };

    const parent = canvas.parentElement;
    if (parent) {
      parent.addEventListener('pointermove', handlePointerMove);
      parent.addEventListener('pointerdown', handlePointerDown);
      parent.addEventListener('pointerup', stopHoldSpawn);
      parent.addEventListener('pointercancel', stopHoldSpawn);
      parent.addEventListener('pointerleave', handlePointerLeave);
    }

    if (prefersReducedMotion) {
      drawFrame(false);
    } else {
      tick();
    }

    return () => {
      stopHoldSpawn();
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      if (parent) {
        parent.removeEventListener('pointermove', handlePointerMove);
        parent.removeEventListener('pointerdown', handlePointerDown);
        parent.removeEventListener('pointerup', stopHoldSpawn);
        parent.removeEventListener('pointercancel', stopHoldSpawn);
        parent.removeEventListener('pointerleave', handlePointerLeave);
      }
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-particle-canvas" aria-hidden="true" />;
};
