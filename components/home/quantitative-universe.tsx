"use client";

import React, { useEffect, useRef } from "react";

/**
 * QuantitativeUniverse — A 100% code-generated glowing-orb environment.
 *
 * Reference look (replaces the former wireframe 3D models):
 *
 * 1. Volumetric Glowing Spheres:
 *    Depth-projected orbs with baked specular highlights, dark terminators
 *    and additive bloom — the signature red / ember / rose spheres from the
 *    design reference, drifting slowly in projected 3D space.
 *
 * 2. Warm Ambient Aura:
 *    A red-orange radial pool behind the cluster that swaps with theme.
 *
 * 3. Stochastic Spark Particles:
 *    Small drifting motes (ember / warm-white / crimson) with soft bloom.
 *
 * 4. Hardware-Accelerated & Accessible:
 *    Zero external dependencies, rAF-managed single canvas loop, pauses when
 *    hidden, supports high-DPI (Retina/4K), respects prefers-reduced-motion
 *    and keeps the original pointer-parallax camera.
 */
export default function QuantitativeUniverse() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Viewport & Scale State
    let width = 0;
    let height = 0;
    let dpr = 1;

    // Camera & Perspective Projection
    const focalLength = 750;
    const cameraDist = 850;
    let rotX = 0.32; // Pitch angle (looking slightly down)
    let rotY = -0.38; // Yaw angle (viewing from side-angle)
    let targetRotX = rotX;
    let targetRotY = rotY;

    // ---- Glowing sphere field (world coordinates, right-biased) ----
    type Hue = "crimson" | "ember" | "rose" | "ice";

    interface Orb {
      x: number;
      y: number;
      z: number;
      r: number;
      hue: Hue;
      phase: number;
      speed: number;
      bob: number;
    }

    const orbs: Orb[] = [
      { x: 150, y: -30, z: 60, r: 158, hue: "crimson", phase: 0.0, speed: 0.32, bob: 26 },
      { x: -170, y: 110, z: -130, r: 92, hue: "ember", phase: 1.7, speed: 0.42, bob: 34 },
      { x: 340, y: 140, z: -240, r: 116, hue: "rose", phase: 3.1, speed: 0.36, bob: 30 },
      { x: -50, y: -180, z: -70, r: 62, hue: "ember", phase: 4.4, speed: 0.5, bob: 22 },
      { x: 250, y: -160, z: -330, r: 74, hue: "crimson", phase: 5.2, speed: 0.4, bob: 28 },
      { x: -330, y: -20, z: -270, r: 46, hue: "ice", phase: 0.9, speed: 0.55, bob: 24 },
      { x: 70, y: 215, z: -190, r: 56, hue: "ember", phase: 2.3, speed: 0.46, bob: 32 },
      { x: 440, y: -70, z: -430, r: 88, hue: "crimson", phase: 3.8, speed: 0.34, bob: 36 },
      { x: -430, y: 175, z: -390, r: 42, hue: "rose", phase: 5.9, speed: 0.52, bob: 26 },
      { x: -260, y: -230, z: -480, r: 52, hue: "rose", phase: 1.2, speed: 0.38, bob: 30 },
    ];

    // Baked sphere palettes: highlight → mid → base → terminator edge
    const HUES: Record<Hue, [string, string, string, string]> = {
      crimson: ["#ffe9dd", "#ff8a5c", "#ff3a1f", "#4e0a05"],
      ember: ["#fff0dc", "#ffb066", "#ff7a30", "#5c2108"],
      rose: ["#ffe3ec", "#ff87ab", "#f2446f", "#4d0e22"],
      ice: ["#ffffff", "#cfeaff", "#7cc6ff", "#0e3352"],
    };

    // Stochastic spark particles
    interface Particle {
      x: number;
      y: number;
      z: number;
      vx: number;
      vy: number;
      vz: number;
      size: number;
      colorType: "ember" | "white" | "crimson";
      alpha: number;
      phase: number;
    }

    const particleCount = window.innerWidth < 768 ? 65 : 150;
    const particles: Particle[] = [];

    for (let i = 0; i < particleCount; i++) {
      const isCrimson = Math.random() < 0.3;
      const isWhite = Math.random() < 0.3;
      particles.push({
        x: (Math.random() - 0.5) * 1100,
        y: (Math.random() - 0.5) * 500 - 40,
        z: (Math.random() - 0.5) * 900,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.35 - 0.1,
        vz: (Math.random() - 0.5) * 0.45,
        size: Math.random() * 2.2 + 0.8,
        colorType: isCrimson ? "crimson" : isWhite ? "white" : "ember",
        alpha: Math.random() * 0.5 + 0.25,
        phase: Math.random() * Math.PI * 2,
      });
    }

    // 3D Perspective Projection Matrix
    const project = (x: number, y: number, z: number, cx: number, cy: number) => {
      // Rotate around X (pitch)
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const y1 = y * cosX - z * sinX;
      const z1 = z * cosX + y * sinX;

      // Rotate around Y (yaw)
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const x2 = x * cosY + z1 * sinY;
      const z2 = z1 * cosY - x * sinY;

      // Perspective divide
      const depth = cameraDist + z2;
      if (depth <= 20) return null; // Behind camera clipping

      const scale = focalLength / depth;
      return {
        px: cx + x2 * scale,
        py: cy - y1 * scale,
        scale,
        depth: z2,
      };
    };

    // Resize Handler
    const handleResize = () => {
      if (!container) return;
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    handleResize();
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Pointer Interaction (Silky Smooth Parallax)
    const handlePointerMove = (e: PointerEvent) => {
      if (reducedMotion) return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      targetRotY = -0.38 + nx * 0.16;
      targetRotX = 0.32 - ny * 0.12;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    let animationId: number;
    let startTime = performance.now();
    let isTabVisible = true;

    const handleVisibilityChange = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible && !reducedMotion) {
        startTime = performance.now();
        animationId = requestAnimationFrame(render);
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    // Main Render Loop
    const render = (now: number) => {
      if (!isTabVisible) return;

      const elapsed = (now - startTime) * 0.001;
      const isDark = typeof document !== 'undefined' && document.documentElement.classList.contains('dark');

      // Smooth camera interpolation
      rotX += (targetRotX - rotX) * 0.05;
      rotY += (targetRotY - rotY) * 0.05;

      // Clear with theme depth
      ctx.clearRect(0, 0, width, height);

      // Center offset & responsive scale: cluster sits right-of-centre to
      // leave hero typography breathing room (same framing as before)
      const isMobile = width < 768;
      const isTablet = width < 1024;
      const centerOffsetX = isMobile ? width * 0.5 : isTablet ? width * 0.62 : width * 0.66;
      const centerOffsetY = isMobile ? height * 0.58 : height * 0.52;

      const scaleMultiplier = Math.min(1.35, Math.max(0.68, width / 1280));

      // -------------------------------------------------------------
      // 1. Warm Ambient Radial Glow (behind the sphere cluster)
      // -------------------------------------------------------------
      const glowGrad = ctx.createRadialGradient(
        centerOffsetX,
        centerOffsetY - 30,
        10,
        centerOffsetX,
        centerOffsetY - 30,
        Math.max(width, height) * 0.55
      );
      if (isDark) {
        glowGrad.addColorStop(0, "rgba(255, 74, 40, 0.17)");
        glowGrad.addColorStop(0.25, "rgba(255, 122, 48, 0.09)");
        glowGrad.addColorStop(0.6, "rgba(242, 68, 111, 0.03)");
        glowGrad.addColorStop(1, "rgba(3, 7, 18, 0)");
      } else {
        glowGrad.addColorStop(0, "rgba(255, 96, 50, 0.14)");
        glowGrad.addColorStop(0.25, "rgba(255, 146, 74, 0.08)");
        glowGrad.addColorStop(0.6, "rgba(226, 58, 34, 0.025)");
        glowGrad.addColorStop(1, "rgba(244, 239, 227, 0)");
      }

      ctx.fillStyle = glowGrad;
      ctx.fillRect(0, 0, width, height);

      // -------------------------------------------------------------
      // 2. Volumetric Glowing Spheres (depth-sorted far → near)
      // -------------------------------------------------------------
      interface ProjectedOrb {
        orb: Orb;
        px: number;
        py: number;
        rad: number;
        depth: number;
        drift: number;
      }

      const projected: ProjectedOrb[] = [];

      for (const orb of orbs) {
        const t = reducedMotion ? 0 : elapsed;
        const ox = orb.x + Math.sin(t * orb.speed * 0.6 + orb.phase) * 34;
        const oy =
          orb.y +
          Math.sin(t * orb.speed + orb.phase) * orb.bob +
          (reducedMotion ? 0 : Math.cos(t * orb.speed * 0.4 + orb.phase) * 12);
        const oz = orb.z + Math.cos(t * orb.speed * 0.5 + orb.phase) * 30;

        const proj = project(ox, oy, oz, centerOffsetX, centerOffsetY);
        if (!proj) continue;

        projected.push({
          orb,
          px: proj.px,
          py: proj.py,
          rad: orb.r * proj.scale * scaleMultiplier,
          depth: proj.depth,
          drift: Math.sin(t * orb.speed * 0.8 + orb.phase * 1.7) * 0.06 + 0.97,
        });
      }

      projected.sort((a, b) => b.depth - a.depth); // far first

      for (const p of projected) {
        const { orb, px, py, rad } = p;
        if (rad < 2) continue;
        const [hi, mid, base, edge] = HUES[orb.hue];

        // Outer bloom — additive on dark, soft wash on light
        if (rad > 10) {
          ctx.globalCompositeOperation = isDark ? "lighter" : "source-over";
          const bloom = ctx.createRadialGradient(px, py, rad * 0.5, px, py, rad * 3);
          const bloomA = isDark ? 0.5 : 0.22;
          bloom.addColorStop(0, colorWithAlpha(base, bloomA));
          bloom.addColorStop(0.4, colorWithAlpha(base, bloomA * 0.35));
          bloom.addColorStop(1, colorWithAlpha(base, 0));
          ctx.fillStyle = bloom;
          ctx.beginPath();
          ctx.arc(px, py, rad * 3, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalCompositeOperation = "source-over";
        }

        // Shaded body: offset specular highlight → terminator edge
        const body = ctx.createRadialGradient(
          px - rad * 0.34,
          py - rad * 0.38,
          rad * 0.05,
          px,
          py,
          rad
        );
        body.addColorStop(0, hi);
        body.addColorStop(0.18, mid);
        body.addColorStop(0.58, base);
        body.addColorStop(1, edge);
        ctx.fillStyle = body;
        ctx.beginPath();
        ctx.arc(px, py, rad, 0, Math.PI * 2);
        ctx.fill();

        // Thin lit rim on the upper-left edge (light source consistency)
        ctx.strokeStyle = colorWithAlpha(hi, 0.35);
        ctx.lineWidth = Math.max(1, rad * 0.02);
        ctx.beginPath();
        ctx.arc(px, py, rad * 0.985, Math.PI * 1.05, Math.PI * 1.75);
        ctx.stroke();
      }

      // -------------------------------------------------------------
      // 3. Stochastic Spark Particles (warm market flow)
      // -------------------------------------------------------------
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!reducedMotion) {
          p.x += p.vx + (Math.random() - 0.5) * 0.4;
          p.y += p.vy + (Math.random() - 0.5) * 0.35;
          p.z += p.vz + (Math.random() - 0.5) * 0.4;

          if (p.x > 600) p.x = -600;
          if (p.x < -600) p.x = 600;
          if (p.y > 300) p.y = -300;
          if (p.y < -300) p.y = 300;
          if (p.z > 500) p.z = -500;
          if (p.z < -500) p.z = 500;
        }

        const proj = project(p.x, p.y, p.z, centerOffsetX, centerOffsetY);
        if (!proj) continue;

        const pulse = Math.sin(elapsed * 2.5 + p.phase) * 0.25 + 0.75;
        const finalAlpha = Math.min(1, p.alpha * pulse * proj.scale);

        let color = "rgba(255, 154, 92, ";
        if (p.colorType === "crimson") color = "rgba(255, 66, 48, ";
        else if (p.colorType === "white") color = "rgba(255, 240, 224, ";

        ctx.fillStyle = `${color}${finalAlpha.toFixed(3)})`;
        ctx.beginPath();
        const rad = Math.max(0.6, p.size * proj.scale);
        ctx.arc(proj.px, proj.py, rad, 0, Math.PI * 2);
        ctx.fill();

        // Soft bloom around brighter motes
        if (p.colorType === "crimson" || rad > 1.8) {
          ctx.fillStyle = `${color}${(finalAlpha * 0.22).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(proj.px, proj.py, rad * 3, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!reducedMotion) {
        animationId = requestAnimationFrame(render);
      }
    };

    if (reducedMotion) {
      render(0);
    } else {
      animationId = requestAnimationFrame(render);
    }

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 pointer-events-none z-0 overflow-hidden bg-transparent"
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
}

/** "#rrggbb" → "rgba(r,g,b,a)" without another dependency. */
function colorWithAlpha(hex: string, alpha: number): string {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
