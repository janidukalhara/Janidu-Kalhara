"use client";
import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useTheme } from "next-themes";

const nav = [
  ["about", "About"],
  ["skills", "Skills"],
  ["projects", "Work"],
  ["education", "Education"],
  ["achievements", "Awards"],
  ["blog", "Blog"],
  ["contact", "Contact"],
];
export function Header() {
  const { resolvedTheme, setTheme } = useTheme();
  const [open, toggle] = useState(false);
  const [active, select] = useState("home");
  useEffect(() => {
    const sections = [...document.querySelectorAll("main section[id]")];
    const watch = () => {
      const section = sections
        .filter((s) => s.getBoundingClientRect().top <= innerHeight * 0.36)
        .pop();
      select(
        innerHeight + scrollY >= document.documentElement.scrollHeight - 4
          ? "contact"
          : section?.id === "experience"
            ? "projects"
            : section?.id || "home",
      );
      document
        .querySelector(".sitebar")
        .classList.toggle("scrolled", scrollY > 48);
    };
    const close = (e) => {
      if (e.key === "Escape") toggle(false);
    };
    watch();
    window.addEventListener("scroll", watch);
    window.addEventListener("keydown", close);
    return () => {
      window.removeEventListener("scroll", watch);
      window.removeEventListener("keydown", close);
    };
  }, []);
  return (
    <header className={"sitebar " + (open ? "expanded" : "")}>
      <a href="#home" className="signature" onClick={() => toggle(false)}>
        <strong>JK</strong> Janidu Kalhara
      </a>
      <nav id="mainlinks" aria-label="Sections">
        {nav.map(([id, name]) => (
          <a
            key={id}
            href={"#" + id}
            aria-current={active === id ? "location" : undefined}
            onClick={() => toggle(false)}
          >
            {name}
          </a>
        ))}
      </nav>
      <button
        className="circle theme"
        aria-label="Switch color theme"
        onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      >
        <Moon />
        <Sun />
      </button>
      <button
        className="circle hamburger"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mainlinks"
        onClick={() => toggle(!open)}
      >
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}

export function StudioMotion() {
  const cursor = useRef(null);
  const [intro, show] = useState(true);
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let timer;
    if (reduced || location.hash || sessionStorage.getItem("jk-title"))
      show(false);
    else {
      sessionStorage.setItem("jk-title", "played");
      timer = setTimeout(() => show(false), 2200);
    }
    const lenis = reduced
      ? null
      : new Lenis({
          autoRaf: true,
          anchors: true,
          lerp: 0.105,
          smoothWheel: true,
          prevent: (el) => el.closest?.("dialog"),
        });
    const reveals = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("seen");
            reveals.unobserve(entry.target);
          }
        }),
      { rootMargin: "0px 0px -4% 0px" },
    );
    document
      .querySelectorAll("[data-reveal]")
      .forEach((el) => reveals.observe(el));
    const hero = document.querySelector(".hero");
    const move = (event) => {
      if (event.pointerType !== "mouse" || !cursor.current) return;
      cursor.current.style.transform =
        "translate3d(" + event.clientX + "px," + event.clientY + "px,0)";
      cursor.current.style.opacity = 1;
      cursor.current.classList.toggle(
        "over",
        !!event.target.closest("a,button,summary"),
      );
      if (!reduced && scrollY < innerHeight)
        hero.style.setProperty(
          "--tilt",
          (event.clientX / innerWidth - 0.5) * 18 + "px",
        );
    };
    const hide = () => (cursor.current.style.opacity = 0);
    const scroll = () =>
      hero.style.setProperty("--scroll", Math.min(scrollY, innerHeight) + "px");
    if (!reduced) {
      window.addEventListener("scroll", scroll, { passive: true });
      window.addEventListener("pointermove", move);
      document.documentElement.addEventListener("pointerleave", hide);
    }
    const dismiss = () => show(false);
    window.addEventListener("keydown", dismiss);
    return () => {
      clearTimeout(timer);
      lenis?.destroy();
      reveals.disconnect();
      window.removeEventListener("keydown", dismiss);
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", hide);
    };
  }, []);
  return (
    <>
      {intro && (
        <button
          className="cinema"
          aria-label="Skip introduction"
          onClick={() => show(false)}
        >
          <span>JANIDU</span>
          <small>KALHARA</small>
          <i>Skip intro ↗</i>
        </button>
      )}
      <div ref={cursor} className="cursor" aria-hidden="true">
        <svg width="23" height="26" viewBox="0 0 23 26">
          <path
            d="M2 2L21 16L12 17L7 24Z"
            stroke="white"
            strokeWidth="1.6"
            strokeLinejoin="round"
            fill="#8550ea"
          />
        </svg>
      </div>
    </>
  );
}
