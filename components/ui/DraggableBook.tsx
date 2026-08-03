"use client";

import { useEffect, useRef, useState } from "react";

interface Props {
  isbn: string;
  initialLeft: string | number;
  initialTop: number;
  rotate: number;
  width: number;
  height: number;
  zIndex: number;
  className?: string;
  delay?: number;
  dur?: number;
}

const FRICTION = 0.94; // Higher = slower deceleration, much smoother glide
const MAX_VEL  = 70;
const STOP_AT  = 0.1;  // Lower = settles more gently

export default function DraggableBook({
  isbn, initialLeft, initialTop,
  rotate, width, height, zIndex, className = "",
  delay = 0, dur = 4,
}: Props) {
  const wrapRef  = useRef<HTMLDivElement>(null);
  const [zBoost, setZBoost] = useState(zIndex);
  const [lifted, setLifted] = useState(false);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    // The base position is maintained via CSS left/top for native responsiveness.
    // The translation state purely tracks the user's drag offset relative to that base.
    const initX = 0;
    const initY = 0;

    wrap.style.transform = `translate(${initX}px, ${initY}px) rotate(${rotate}deg)`;

    let rafId: number | null = null;
    const s = {
      dragging: false,
      x: initX, y: initY,
      startMX: 0, startMY: 0,
      startX: 0,  startY: 0,
      prevX: 0,   prevY: 0,
      prevTime: 0,
      vx: 0,      vy: 0,
      scale: 1,
    };

    const clamp = (v: number, max: number) =>
      Math.sign(v) * Math.min(Math.abs(v), max);

    // Always apply via transform so the layout box stays at (0,0)
    const applyTransform = (x: number, y: number, sc: number) => {
      s.x = x; s.y = y; s.scale = sc;
      wrap.style.transform = `translate(${x}px, ${y}px) rotate(${rotate}deg) scale(${sc})`;
    };

    const stopInertia = () => {
      if (rafId !== null) { cancelAnimationFrame(rafId); rafId = null; }
    };

    const runInertia = () => {
      s.vx *= FRICTION;
      s.vy *= FRICTION;
      if (Math.abs(s.vx) < STOP_AT && Math.abs(s.vy) < STOP_AT) {
        // Fully settled — restore scale
        applyTransform(s.x, s.y, 1);
        setZBoost(zIndex);
        setTimeout(() => setLifted(false), 400);
        return;
      }
      applyTransform(s.x + s.vx, s.y + s.vy, s.scale);
      rafId = requestAnimationFrame(runInertia);
    };

    const onDown = (e: MouseEvent) => {
      e.preventDefault();
      stopInertia();
      s.dragging = true;
      s.startMX = e.clientX; s.startMY = e.clientY;
      s.startX  = s.x;       s.startY  = s.y;
      s.prevX   = e.clientX; s.prevY   = e.clientY;
      s.prevTime = performance.now();
      s.vx = 0; s.vy = 0;
      wrap.style.cursor = "grabbing";
      applyTransform(s.x, s.y, 1.08);
      setLifted(true);
      setZBoost(9999);
    };

    const onMove = (e: MouseEvent) => {
      if (!s.dragging) return;
      const now = performance.now();
      const dt  = Math.max(now - s.prevTime, 1);
      const newVx = clamp(((e.clientX - s.prevX) / dt) * 25, MAX_VEL);
      const newVy = clamp(((e.clientY - s.prevY) / dt) * 25, MAX_VEL);
      
      // Smooth the velocity calculation (low-pass filter) for more consistent throws
      s.vx = s.vx * 0.5 + newVx * 0.5;
      s.vy = s.vy * 0.5 + newVy * 0.5;
      
      s.prevX    = e.clientX;
      s.prevY    = e.clientY;
      s.prevTime = now;
      applyTransform(
        s.startX + e.clientX - s.startMX,
        s.startY + e.clientY - s.startMY,
        1.08,
      );
    };

    const onUp = () => {
      if (!s.dragging) return;
      s.dragging = false;
      wrap.style.cursor = "grab";
      if (Math.abs(s.vx) < STOP_AT && Math.abs(s.vy) < STOP_AT) {
        applyTransform(s.x, s.y, 1);
        setZBoost(zIndex);
        setTimeout(() => setLifted(false), 400);
        return;
      }
      rafId = requestAnimationFrame(runInertia);
    };

    wrap.addEventListener("mousedown", onDown);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup",   onUp);
    return () => {
      stopInertia();
      wrap.removeEventListener("mousedown", onDown);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup",   onUp);
    };
  }, [zIndex, rotate]);

  return (
    // Layout position is always (0,0) — visual position via transform only
    <div
      ref={wrapRef}
      className={`absolute select-none will-change-transform cursor-grab active:cursor-grabbing ${className}`}
      style={{
        width,
        height,
        left: initialLeft,
        top: initialTop,
        zIndex: zBoost,
        touchAction: "none", // Prevent native scrolling while dragging
      }}
    >
      <div style={{ animation: `bookFloat ${dur}s ease-in-out infinite`, animationDelay: `${delay}s` }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`https://covers.openlibrary.org/b/isbn/${isbn}-M.jpg`}
          alt="book cover"
          draggable={false}
          style={{
            width:  `${width}px`,
            height: `${height}px`,
            objectFit:     "cover",
            borderRadius:  "6px",
            display:       "block",
            userSelect:    "none",
            pointerEvents: "none",
            boxShadow: lifted
              ? "0 40px 80px rgba(0,0,0,0.95), 0 8px 24px rgba(0,0,0,0.8)"
              : "0 18px 48px rgba(0,0,0,0.82), 0 4px 12px rgba(0,0,0,0.55)",
            transition: "box-shadow 0.35s ease",
          } as React.CSSProperties}
        />
      </div>
    </div>
  );
}
