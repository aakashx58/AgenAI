'use client';

import React, { useEffect, useRef } from 'react';

export function DottedGlobe() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = 560;
    const height = 280;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    // Simplified landmass mask approximations (lon/lat bounds focused on North America & Atlantic)
    const isLand = (lat: number, lon: number): boolean => {
      // Canada & US
      if (lat > 24 && lat < 72 && lon > -135 && lon < -55) {
        if (lat < 31 && lon > -80) return false; // Atlantic south of NC
        if (lat < 29 && lon < -98) return false; // Gulf/Mexico split
        if (lat > 52 && lon > -66) return lat < 58 && lon < -56; // Labrador/Newfoundland
        if (lat > 56 && lat < 65 && lon > -94 && lon < -78) return false; // Hudson Bay
        if (lat > 43 && lat < 48 && lon > -88 && lon < -76) return lon < -80 ? true : lat < 46.8;
        if (lat > 62 && lon > -115 && lon < -85) return (lat + lon) % 7 > 2; // Arctic islands
        return true;
      }
      // Alaska
      if (lat > 57 && lat < 70 && lon >= -164 && lon <= -135) return true;
      // Mexico / Central America
      if (lat > 12 && lat <= 26 && lon > -114 && lon < -83) {
        const taper = -108 + (26 - lat) * 1.4;
        return lon > taper && lon < taper + 12;
      }
      // Greenland
      if (lat > 60 && lat < 81 && lon > -54 && lon < -18) return true;
      // South America tip
      if (lat > -18 && lat < 11 && lon > -78 && lon < -38) return true;
      // Western Europe edge
      if (lat > 36 && lat < 62 && lon > -10 && lon < 20) return true;
      // West Africa edge
      if (lat > 5 && lat < 35 && lon > -17 && lon < 16) return true;
      return false;
    };

    let rafId = 0;
    let phase = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height + 108;
      const radius = 335;

      // Subtle atmospheric rim glow
      const glow = ctx.createRadialGradient(cx, cy - radius * 0.25, radius * 0.65, cx, cy, radius + 36);
      glow.addColorStop(0, 'rgba(255,255,255,0)');
      glow.addColorStop(0.84, 'rgba(255,255,255,0.03)');
      glow.addColorStop(0.95, 'rgba(255,255,255,0.14)');
      glow.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, radius + 34, Math.PI, Math.PI * 2);
      ctx.fill();

      // Subtle dark sphere body
      const sphereGrad = ctx.createRadialGradient(cx, cy - radius * 0.85, 20, cx, cy, radius);
      sphereGrad.addColorStop(0, '#2a2a2f');
      sphereGrad.addColorStop(0.5, '#131316');
      sphereGrad.addColorStop(1, '#09090a');
      ctx.fillStyle = sphereGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, Math.PI, Math.PI * 2);
      ctx.fill();

      // Crisp arc hairline
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, Math.PI, Math.PI * 2);
      ctx.stroke();

      const lonCenter = -78 + Math.sin(phase) * 3;
      const latCenter = 38;
      const rad = Math.PI / 180;
      const lat0 = latCenter * rad;
      const lon0 = lonCenter * rad;

      const project = (latDeg: number, lonDeg: number) => {
        const lat = latDeg * rad;
        const lon = lonDeg * rad;
        const cosC =
          Math.sin(lat0) * Math.sin(lat) +
          Math.cos(lat0) * Math.cos(lat) * Math.cos(lon - lon0);
        if (cosC < 0.08) return null;
        const x = cx + radius * Math.cos(lat) * Math.sin(lon - lon0);
        const y =
          cy -
          radius *
            (Math.cos(lat0) * Math.sin(lat) -
              Math.sin(lat0) * Math.cos(lat) * Math.cos(lon - lon0));
        return { x, y, cosC };
      };

      // Draw dot lattice
      for (let lat = -16; lat <= 78; lat += 3.2) {
        const stepLon = 3.2 / Math.max(0.32, Math.cos(lat * rad));
        for (let lon = -165; lon <= 18; lon += stepLon) {
          const p = project(lat, lon);
          if (!p || p.y > height + 4 || p.y < 2) continue;

          const land = isLand(lat, lon);
          const alpha = land
            ? 0.28 + p.cosC * 0.62
            : 0.05 + p.cosC * 0.08;
          const dotRadius = land ? 1.05 + p.cosC * 0.7 : 0.75;

          ctx.fillStyle = land
            ? `rgba(244, 244, 245, ${alpha.toFixed(3)})`
            : `rgba(180, 180, 190, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, dotRadius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Highlight Montréal (45.5°N, 73.6°W)
      const mtl = project(45.5, -73.6);
      if (mtl) {
        const pulse = 1 + 0.35 * Math.sin(phase * 3.5);
        const beacon = ctx.createRadialGradient(mtl.x, mtl.y, 1, mtl.x, mtl.y, 18 * pulse);
        beacon.addColorStop(0, 'rgba(237, 59, 30, 0.9)');
        beacon.addColorStop(0.45, 'rgba(237, 59, 30, 0.3)');
        beacon.addColorStop(1, 'rgba(237, 59, 30, 0)');
        ctx.fillStyle = beacon;
        ctx.beginPath();
        ctx.arc(mtl.x, mtl.y, 18 * pulse, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#ed3b1e';
        ctx.beginPath();
        ctx.arc(mtl.x, mtl.y, 3.6, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(mtl.x, mtl.y, 1.4, 0, Math.PI * 2);
        ctx.fill();
      }

      phase += 0.012;
      rafId = window.requestAnimationFrame(render);
    };

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    render();
    if (reducedMotion) {
      window.cancelAnimationFrame(rafId);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Dotted globe highlighting Montréal, Canada"
      className="h-auto w-full max-w-[560px] select-none"
      style={{ aspectRatio: '2 / 1' }}
    />
  );
}
