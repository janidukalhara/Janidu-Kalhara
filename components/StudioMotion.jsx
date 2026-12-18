"use client";
import { useEffect, useRef, useState } from "react";
import CircularText from "./effects/CircularText";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useTheme } from "next-themes";

// One project per cut. The last frame dissolves into the solid wordmark.
const shots = [
  ["chill", "40%"],
  ["NexusJ", "37%"],
  ["terramind", "54%"],
  ["OEH", "26%"],
  ["medilink", "46%"],
  ["vito", "51%"],
];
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
  const press = useRef(null);
  function reload(event) {
    if (event.metaKey || event.shiftKey || event.ctrlKey || event.altKey)
      return;
    event.preventDefault();
    if (
      event.detail &&
      press.current &&
      Math.hypot(
        press.current.x - event.clientX,
        press.current.y - event.clientY,
      ) > 5
    )
      return;
    sessionStorage.removeItem("jk-title");
    history.replaceState(
      history.state,
      "",
      location.pathname + location.search,
    );
    history.scrollRestoration = "manual";
    location.reload();
  }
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
      <a
        href="/"
        className="signature"
        aria-label="Janidu Kalhara, reload portfolio"
        draggable={false}
        onPointerDown={(e) => (press.current = { x: e.clientX, y: e.clientY })}
        onClick={reload}
      >
        <span className="monogram" aria-hidden="true">
          <CircularText
            text="JANIDU ✦ KALHARA ✦ "
            size={48}
            fontSize={7}
            spinDuration={20}
            hoverTilt={20}
            draggable
            onHover="speedUp"
            direction="clockwise"
            fontWeight={900}
          >
            <strong>JK</strong>
          </CircularText>
        </span>
        Janidu Kalhara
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
    let fallback;
    if (reduced || location.hash || sessionStorage.getItem("jk-title"))
      show(false);
    else {
      sessionStorage.setItem("jk-title", "played");
      // The CSS intro may finish before hydration on slow connections.
      fallback = setTimeout(() => show(false), 4300);
    }
    const lenis = reduced
      ? null
      : new Lenis({
          lerp: 0.083,
          smoothWheel: true,
          anchors: false,
          allowNestedScroll: false,
          prevent: (el) => !!el.closest?.("dialog,textarea"),
        });
    // Keep scroll time accurate even when GSAP smooths a slow frame.
    const tick = () => lenis.raf(performance.now());
    const navigate = (event) => {
      const a = event.target.closest('a[href^="#"]');
      if (
        !a ||
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        event.shiftKey
      )
        return;
      const target = document.getElementById(a.hash.slice(1));
      if (!target) return;
      event.preventDefault();
      if (location.hash !== a.hash) history.pushState(null, "", a.hash);
      lenis.scrollTo(target, {
        duration: 1.18,
        easing: (t) => 1 - Math.pow(1 - t, 4),
        onComplete: () => {
          target.setAttribute("tabindex", "-1");
          target.focus({ preventScroll: true });
        },
      });
    };
    if (lenis) {
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      document.addEventListener("click", navigate);
    }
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
      clearTimeout(fallback);
      gsap.ticker.remove(tick);
      document.removeEventListener("click", navigate);
      lenis?.destroy();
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
          onAnimationEnd={(event) => {
            if (event.animationName === "curtain") show(false);
          }}
          onClick={() => show(false)}
        >
          <span className="film-title">
            <span className="film-name">JANIDU</span>
            <span className="film-frames" aria-hidden="true">
              {shots.map(([image, center], i) => (
                <span
                  key={image}
                  className="film-shot"
                  style={{
                    backgroundImage: "url(/work/" + image + ".webp)",
                    "--cut": i,
                    "--center": center,
                  }}
                >
                  JANIDU
                </span>
              ))}
            </span>
            <span aria-hidden="true" className="film-glint">
              JANIDU
            </span>
            <small>KALHARA</small>
          </span>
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
