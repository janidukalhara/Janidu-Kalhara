"use client";
import { useEffect, useRef, useState } from "react";
import SideRays from "./effects/SideRays";
import CircularText from "./effects/CircularText";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import GooeyNav from "./effects/GooeyNav";
import StaggeredMenu from "./effects/StaggeredMenu";
import { profile, linkedin } from "@/lib/portfolio";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "next-themes";

const frames = ["/intro/scenes-a.avif", "/intro/scenes-b.avif"];

// The two strips share a coordinate system. Each project occupies 260 units.
function ComicIntro({ dismiss }) {
  const { resolvedTheme } = useTheme();
  const [ready, start] = useState(false);
  useEffect(() => {
    let live = true;
    const play = () => {
      if (live) start(true);
    };
    const timeout = setTimeout(play, 1200);
    const images = frames.map((src) => {
      const image = new Image();
      image.src = src;
      return image.decode();
    });
    Promise.allSettled([
      ...images,
      document.fonts.load('1000 300px "DM Sans"', "JANIDU"),
    ]).then(play);
    return () => {
      live = false;
      clearTimeout(timeout);
    };
  }, []);
  return (
    <button
      className="cinema"
      data-playing={ready}
      aria-label="Skip introduction"
      onAnimationEnd={(event) => {
        if (event.animationName === "curtain") dismiss();
      }}
      onClick={dismiss}
    >
      {ready && (
        <div className="intro-rays" aria-hidden="true">
          <SideRays
            rayColor1="#FFC46B"
            rayColor2="#96c8ff"
            origin="top-right"
            speed={2.5}
            intensity={2}
            spread={2}
            density={5}
            followMouse
            blend={0.6}
            sharpness={0.5}
            tilt={0}
            falloff={1.6}
            glow={1}
            saturation={1}
            dust={0}
            mouseInfluence={0.5}
            intro
            lightMode={resolvedTheme !== "dark"}
            opacity={1}
            maxDevicePixelRatio={1}
          />
        </div>
      )}
      <span className="film-title">
        <svg aria-hidden="true" className="film-name" viewBox="0 0 1000 260">
          <defs>
            <clipPath id="intro-letters">
              <text
                x="4"
                y="240"
                textLength="972"
                lengthAdjust="spacingAndGlyphs"
              >
                JANIDU
              </text>
            </clipPath>
            <linearGradient id="intro-sheen">
              <stop stopColor="#fff" stopOpacity="0" />
              <stop offset=".5" stopColor="#ffce5f" stopOpacity=".8" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <g clipPath="url(#intro-letters)">
            <rect width="1000" height="260" fill="currentColor" />
            <g className="film-frames">
              <g transform="rotate(-1.4 500 130)">
                <g className="film-strip">
                  {frames.map((src, i) => (
                    <image
                      key={src}
                      href={src}
                      x="-20"
                      y={1300 * i}
                      width="1040"
                      height="1301"
                      preserveAspectRatio="none"
                    />
                  ))}
                </g>
              </g>
            </g>
            <rect
              className="film-glint"
              width="480"
              height="260"
              fill="url(#intro-sheen)"
            />
          </g>
        </svg>
        <small>KALHARA</small>
      </span>
      <i>Skip intro ↗</i>
    </button>
  );
}

const nav = [
  ["home", "Home"],
  ["about", "About"],
  ["skills", "Skills"],
  ["projects", "Work"],
  ["education", "Education"],
  ["achievements", "Awards"],
  ["blog", "Blog"],
  ["contact", "Contact"],
].map(([id, label]) => ({
  label,
  href: "#" + id,
  link: "#" + id,
  ariaLabel: "Go to " + label,
}));

const socials = [
  { label: "GitHub", link: profile },
  { label: "LinkedIn", link: linkedin },
];
const compactQuery =
  "(max-width: 960px), (pointer: coarse) and (max-width: 1180px)";
export function Header() {
  const { resolvedTheme, setTheme } = useTheme();
  const dark = resolvedTheme === "dark";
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
  const [compact, setCompact] = useState(null);
  const targetRef = useRef(null);
  const [active, select] = useState("home");
  useEffect(() => {
    const sections = [...document.querySelectorAll("main section[id]")];
    const query = window.matchMedia(compactQuery);
    const resize = () => setCompact(query.matches);
    resize();
    query.addEventListener("change", resize);
    const watch = () => {
      const section = sections
        .filter((s) => s.getBoundingClientRect().top <= innerHeight * 0.36)
        .pop();
      if (!targetRef.current)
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
    const release = () => {
      targetRef.current = null;
      watch();
    };
    const follow = (event) => {
      targetRef.current = event.detail;
      select(event.detail);
    };
    const interrupts = ["wheel", "touchstart", "keydown", "portfolio:arrived"];
    watch();
    window.addEventListener("scroll", watch, { passive: true });
    window.addEventListener("portfolio:travel", follow);
    interrupts.forEach((type) =>
      window.addEventListener(type, release, { passive: true }),
    );
    return () => {
      query.removeEventListener("change", resize);
      window.removeEventListener("scroll", watch);
      window.removeEventListener("portfolio:travel", follow);
      interrupts.forEach((type) => window.removeEventListener(type, release));
    };
  }, []);
  const index = nav.findIndex((item) => item.href === "#" + active);
  return (
    <header className="sitebar">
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
      {compact === false && (
        <GooeyNav
          className="desktop-nav"
          items={nav}
          activeIndex={index}
          initialActiveIndex={0}
          theme={dark ? "dark" : "light"}
          size="md"
          frame={false}
          particleCount={15}
          spread={56}
          animationTime={600}
          timeVariance={300}
          gooeyness={0.5}
          wobble={0.5}
          hoverEffect
          color={dark ? "#fff5de" : "#212437"}
          activeTextColor="var(--paper)"
          colors={
            dark
              ? ["#ffe09a", "#fff5de", "#fff5de"]
              : ["#d59824", "#212437", "#212437"]
          }
          style={{
            "--gn-ink": "var(--ink)",
            "--gn-muted": "var(--ink)",
            "--gn-gap": "0.22vw",
            "--gn-font": "clamp(13px, 1vw, 17px)",
            "--gn-x": "var(--link-padding, 1.05em)",
            "--gn-y": "0.72em",
          }}
        />
      )}
      <button
        className="circle theme"
        aria-label="Switch color theme"
        onClick={() => setTheme(dark ? "light" : "dark")}
      >
        <Moon />
        <Sun />
      </button>
      {compact && (
        <StaggeredMenu
          items={nav}
          activeIndex={index}
          socialItems={socials}
          position="right"
          displaySocials
          displayItemNumbering
          menuButtonColor="#ffffff"
          openMenuButtonColor="#ffffff"
          colors={["#B497CF", "#5227FF"]}
          accentColor="#5227FF"
        />
      )}
    </header>
  );
}

export function StudioMotion({ intro, show }) {
  const cursor = useRef(null);
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let fallback;
    if (reduced || location.hash || sessionStorage.getItem("jk-title"))
      show(false);
    else {
      sessionStorage.setItem("jk-title", "played");
      // Failsafe for an interrupted animation or unavailable images.
      fallback = setTimeout(() => show(false), 6000);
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
      window.dispatchEvent(
        new CustomEvent("portfolio:travel", { detail: target.id }),
      );
      lenis.scrollTo(target, {
        duration: 1.18,
        easing: (t) => 1 - Math.pow(1 - t, 4),
        onComplete: () => {
          window.dispatchEvent(new Event("portfolio:arrived"));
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
  }, [show]);
  return (
    <>
      {intro && <ComicIntro dismiss={() => show(false)} />}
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
