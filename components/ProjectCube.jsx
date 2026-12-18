"use client";
import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { number } from "@/lib/portfolio";

// Keep native links on all six planes so the cube works without a WebGL context.
const faces = [
  "rotateY(0deg)",
  "rotateY(90deg)",
  "rotateY(180deg)",
  "rotateY(-90deg)",
  "rotateX(90deg)",
  "rotateX(-90deg)",
];
export default function ProjectCube({ projects, onSelect }) {
  const stage = useRef(null),
    cube = useRef(null);
  const rotation = useRef({
    x: -18,
    y: -28,
    drag: null,
    moved: false,
    hover: false,
  });
  useEffect(() => {
    const state = rotation.current,
      box = cube.current;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let raf,
      last = 0;
    const frame = (time) => {
      const delta = Math.min(50, time - last);
      last = time;
      if (!state.drag && !reduce.matches && !state.hover)
        state.y += delta * 0.013;
      box.style.transform =
        "rotateX(" + state.x + "deg) rotateY(" + state.y + "deg)";
      raf = requestAnimationFrame(frame);
    };
    const watch = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      if (entry.isIntersecting) raf = requestAnimationFrame(frame);
    });
    watch.observe(stage.current);
    return () => {
      watch.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);
  const state = rotation.current;
  function start(e) {
    if (e.button !== 0) return;
    state.drag = { x: e.clientX, y: e.clientY, rx: state.x, ry: state.y };
    state.moved = false;
    e.target.setPointerCapture(e.pointerId);
  }
  function move(e) {
    const d = state.drag;
    if (!d) return;
    const dx = e.clientX - d.x,
      dy = e.clientY - d.y;
    if (Math.hypot(dx, dy) > 4) state.moved = true;
    if (state.moved) {
      state.y = d.ry + dx * 0.54;
      state.x = Math.max(-90, Math.min(90, d.rx - dy * 0.54));
    }
  }
  return (
    <div className="turntable" ref={stage}>
      <div
        className="cube"
        ref={cube}
        onPointerDown={start}
        onPointerMove={move}
        onPointerUp={() => (state.drag = null)}
        onPointerCancel={() => (state.drag = null)}
        onPointerEnter={() => (state.hover = true)}
        onPointerLeave={() => (state.hover = false)}
      >
        {projects.map((p, i) => (
          <a
            href="#projects"
            draggable={false}
            tabIndex={-1}
            className={"face side" + i}
            key={p.name}
            style={{
              transform: faces[i] + " translateZ(calc(var(--edge) / 2))",
            }}
            onClick={(e) => {
              if (state.moved) {
                e.preventDefault();
                e.stopPropagation();
                return;
              }
              onSelect(i);
            }}
          >
            <span>
              {number(i + 1)} / 06 <ArrowUpRight />
            </span>
            <strong>{p.name}</strong>
            <small>{p.kind}</small>
          </a>
        ))}
      </div>
    </div>
  );
}
