"use client";

// Adapted from the supplied React Bits AnimatedContent for semantic wrappers.
import { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
const useLayout = typeof window === "undefined" ? useEffect : useLayoutEffect;

export default function AnimatedContent({
  as: Element = "div",
  children,
  distance = 100,
  direction = "vertical",
  duration = 0.8,
  ease = "power3.out",
  blur = 0,
  stagger = 0.08,
  threshold = 0.1,
  delay = 0,
  byRow = false,
  trigger = "scroll",
  ...props
}) {
  const ref = useRef(null);
  useLayout(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      const targets =
        stagger && el.children.length ? Array.from(el.children) : [el];
      const axis = direction === "horizontal" ? "x" : "y";
      const from = {
        [axis]: distance,
        opacity: 0,
        ...(blur ? { filter: "blur(" + blur + "px)" } : {}),
      };
      const to = {
        [axis]: 0,
        opacity: 1,
        ...(blur ? { filter: "blur(0px)" } : {}),
        duration,
        delay,
        ease,
        stagger,

        clearProps: blur ? "transform,opacity,filter" : "transform,opacity",
      };
      const start = "top " + (1 - threshold) * 100 + "%";
      if (byRow && trigger === "scroll") {
        // Keep each row's reveal in view when a grid becomes a long mobile list.
        gsap.set(targets, from);
        ScrollTrigger.batch(targets, {
          start: "top-=" + distance + " " + (1 - threshold) * 100 + "%",
          once: true,
          interval: 0.05,
          onEnter: (items) => gsap.to(items, to),
        });
        return;
      }
      const animation = gsap.fromTo(targets, from, { ...to, paused: true });
      if (trigger === "mount") animation.play();
      else
        ScrollTrigger.create({
          trigger: el,
          start,
          once: true,
          onEnter: () => animation.play(),
        });
    }, el);
    return () => ctx.revert();
  }, [
    distance,
    direction,
    duration,
    ease,
    blur,
    stagger,
    threshold,
    delay,
    byRow,
    trigger,
  ]);
  return (
    <Element {...props} ref={ref}>
      {children}
    </Element>
  );
}
