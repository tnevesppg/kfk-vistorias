"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { introMs } from "./Preloader";
import { readConsent } from "@/lib/cookies";

/** the Matrice 4T flies over the home page once per visit: in from the top left, hovers over the title, leaves to the right */
const ENTER_MS = 5400;
const HOVER_MS = 3800;
const EXIT_MS = 4800;
const START_DELAY_MS = 500; // after the loader opens

// rotor discs on the 1200x675 canvas of the photo: pivot, half the major axis (R), tilt of the disc, flatness
const ROTORS = [
  { x: 318, y: 205, r: 222, a: -19, k: 0.2 },
  { x: 872, y: 203, r: 215, a: 19, k: 0.2 },
  { x: 222, y: 378, r: 165, a: 23, k: 0.25 },
  { x: 978, y: 380, r: 162, a: -24, k: 0.25 },
];

let played = false;

const KEY = "kfk-drone";
const MIN_GAP = 5; // after a flight, the next one comes on a random entry between the 5th and the 10th
const MAX_GAP = 10;
let decided: boolean | null = null;

/**
 * Always flies on the very first visit. After that it comes back intermittently: each time the home loads
 * counts as an entry, and the drone returns on a random one between the 5th and the 10th after the last flight.
 * Decided once per page load (React strict mode runs effects twice in dev). `?drone=1` forces a flight for testing.
 */
function shouldFly(): boolean {
  if (decided !== null) return decided;
  if (new URLSearchParams(location.search).get("drone") === "1") return (decided = true);
  // the visit counter is a "functional" storage: refused, the drone stays home; not decided yet, it flies without writing anything
  const consent = readConsent();
  if (consent && !consent.functional) return (decided = false);
  if (!consent) return (decided = true);
  const next = () => MIN_GAP + Math.floor(Math.random() * (MAX_GAP - MIN_GAP + 1));
  try {
    const raw = localStorage.getItem(KEY);
    const left = raw === null ? 0 : Number(raw) - 1; // first visit: no record yet, fly now
    if (raw === null || !Number.isFinite(left) || left <= 0) {
      localStorage.setItem(KEY, String(next()));
      return (decided = true);
    }
    localStorage.setItem(KEY, String(left));
    return (decided = false);
  } catch {
    return (decided = true); // storage blocked: cannot count entries, keep the behavior simple
  }
}

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

export default function DroneFlight() {
  const [mounted, setMounted] = useState(false);
  const [done, setDone] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (played || matchMedia("(prefers-reduced-motion: reduce)").matches || !shouldFly()) return;
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const el = box.current;
    if (!el) return;
    let raf = 0;
    let alive = true;

    const title = () =>
      Array.from(document.querySelectorAll<HTMLElement>("[data-hero-title]")).find((n) => n.getClientRects().length > 0) ?? null;

    const run = () => {
      const target = title();
      if (!target) return setDone(true);
      played = true;

      const vw = window.innerWidth;
      const D = vw < 1024 ? vw * 0.5 : Math.min(vw * 0.15, 330); // width of the photo canvas
      const Hc = (D * 675) / 1200;
      el.style.width = `${D}px`;

      // where the drone hovers (top-left of its canvas, in page coordinates), re-read every frame so it follows the title
      const hover = () => {
        const r = target.getBoundingClientRect();
        const desktop = vw >= 1024;
        const F = vw * 0.0475;
        const cx = r.left + window.scrollX + r.width * (desktop ? 0.3 : 0.42);
        const bottom = r.top + window.scrollY + (desktop ? F * 0.1 : -Hc * 0.02);
        return { x: cx - D / 2, y: bottom - Hc * (545 / 675) };
      };

      const h0 = hover();
      const start = { x: -D - 30, y: -Hc - 30 + window.scrollY };
      const exitDx = vw - h0.x + 60;
      const exitDy = Hc * 0.8;

      let t0 = 0;
      let lastX = 0;
      let vx = 0;
      let lastT = 0;
      el.style.visibility = "visible";

      const frame = (now: number) => {
        if (!alive) return;
        if (!t0) {
          t0 = now;
          lastT = now;
        }
        const t = now - t0;
        const h = hover();
        let x: number;
        let y: number;
        let calm = 1;
        if (t < ENTER_MS) {
          const p = t / ENTER_MS;
          const ex = 1 - Math.pow(1 - p, 1.9);
          const ey = 1 - Math.pow(1 - p, 2.3);
          x = h.x + (start.x - h0.x) * (1 - ex);
          y = h.y + (start.y - h0.y) * (1 - ey);
          calm = 0.6;
        } else if (t < ENTER_MS + HOVER_MS) {
          x = h.x;
          y = h.y;
        } else if (t < ENTER_MS + HOVER_MS + EXIT_MS) {
          const p = (t - ENTER_MS - HOVER_MS) / EXIT_MS;
          x = h.x + exitDx * Math.pow(p, 2.6);
          y = h.y + exitDy * Math.pow(p, 2);
          calm = 0.6;
        } else {
          return setDone(true);
        }
        // idle hover wobble
        x += Math.sin(now / 760) * D * 0.007 * calm;
        y += Math.sin(now / 470) * Hc * 0.014 * calm;

        // lean into the direction of travel
        const dt = Math.max(1, now - lastT);
        vx += (((x - lastX) / dt) * 1000 - vx) * 0.08;
        lastX = x;
        lastT = now;
        const roll = clamp((vx / D) * 9, -8, 8) + Math.sin(now / 900) * 0.8;

        el.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) rotate(${roll.toFixed(2)}deg)`;
        raf = requestAnimationFrame(frame);
      };
      el.style.transform = `translate3d(${start.x}px,${start.y}px,0)`;
      raf = requestAnimationFrame(frame);
    };

    // after the loader and the first elements, so the title is already there to fly over
    const timer = setTimeout(run, introMs() + START_DELAY_MS);
    return () => {
      alive = false;
      clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [mounted]);

  if (!mounted || done) return null;

  return createPortal(
    <div
      aria-hidden
      className="pointer-events-none absolute left-0 top-0 z-[60] w-full"
      style={{ height: 0, overflowX: "clip" }}
    >
      <div ref={box} className="drone" style={{ position: "absolute", left: 0, top: 0, visibility: "hidden", aspectRatio: "1200 / 675", willChange: "transform" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/photos/drone-corpo.webp" alt="" className="absolute inset-0 h-full w-full select-none" draggable={false} />
        {ROTORS.map((r, i) => (
          <span
            key={i}
            className="drone-rotor"
            style={{
              left: `${(r.x / 1200) * 100}%`,
              top: `${(r.y / 675) * 100}%`,
              width: `${((2 * r.r) / 1200) * 100}%`,
              transform: `translate(-50%,-50%) rotate(${r.a}deg) scaleY(${r.k})`,
            }}
          >
            <i className="drone-disc" />
            <i className="drone-blades" style={{ animationDelay: `${-i * 0.03}s` }} />
            <i className="drone-tips" style={{ animationDelay: `${-i * 0.03}s` }} />
          </span>
        ))}
      </div>
    </div>,
    document.body,
  );
}
