"use client";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  ArrowDown,
  ArrowUp,
  ArrowRight,
  ArrowLeft,
  Download,
  Github,
  Linkedin,
  Pause,
  Play,
  MapPin,
  X,
  Box,
} from "lucide-react";
import { StudyList, AwardCards } from "@/components/Highlights";
import ContactForm from "@/components/ContactForm";
import SkillIcon from "@/components/SkillIcon";
import ScanLayer from "@/components/ScanLayer";
import AnimatedContent from "@/components/effects/AnimatedContent";
import { Header, StudioMotion } from "@/components/StudioMotion";
import IdPass from "@/components/IdPass";
import ProjectCube from "@/components/ProjectCube";
import Magnet from "@/components/effects/Magnet";
import { useTheme } from "next-themes";
import Antigravity from "@/components/effects/Antigravity";
import FocusLens from "@/components/effects/FocusLens";
import FoldText from "@/components/effects/FoldText";
import SplitFlapText from "@/components/effects/SplitFlapText";
import TextPressure from "@/components/effects/TextPressure";
import { POSTS } from "@/lib/posts";
import {
  profile,
  linkedin,
  cv,
  number,
  projects,
  skills,
  families,
} from "@/lib/portfolio";

// Share each theme's ink and gold tones between WebGL and the CSS fallback.
const heroPalettes = {
  light: ["#212437", "#B77B17", "#F6BD34"],
  dark: ["#F6BD34", "#FFDB74", "#FFF5DE"],
};

function Hero({ showField }) {
  const { resolvedTheme } = useTheme();
  const colors = resolvedTheme === "dark" ? heroPalettes.dark : heroPalettes.light;
  const video = useRef(null);
  const [enabled, enable] = useState(false);
  const [paused, pause] = useState(false);
  useEffect(() => {
    const el = video.current;
    // Browsers without WebM alpha support get the transparent poster.
    if (
      !el.canPlayType('video/webm; codecs="vp9"') ||
      /Apple/.test(navigator.vendor)
    )
      return;
    enable(true);
    const pref = matchMedia("(prefers-reduced-motion: reduce)");
    const change = () => pause(pref.matches);
    change();
    pref.addEventListener("change", change);
    return () => pref.removeEventListener("change", change);
  }, []);
  useEffect(() => {
    if (!enabled) return;
    const el = video.current;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !paused) el.play().catch(() => pause(true));
      else el.pause();
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [enabled, paused]);
  return (
    <section className="hero" id="home" aria-label="Introduction">
      {showField && (
        <div
          className="hero-field"
          aria-hidden="true"
          style={{
            "--particle-start": colors[0],
            "--particle-middle": colors[1],
            "--particle-end": colors[2],
          }}
        >
          <Antigravity
            colors={colors}
            colorMode="flow"
            count={1000}
            magnetRadius={18}
            ringRadius={16}
            particleSize={1}
            autoAnimate
            clickRipple
            colorSpeed={0.05}
            particleShape="capsule"
            particleVariance={0.3}
            fieldMode="repel"
            fieldStrength={10}
            waveAmplitude={1}
            waveCount={3}
            waveSpeed={0.4}
            rotationSpeed={0}
            pulseSpeed={3}
            depthFactor={0.25}
            ambient={0.12}
            lerpSpeed={0.05}
            clickBurst={false}
            interactive
            intro
            lightMode={resolvedTheme !== "dark"}
          />
        </div>
      )}
      <div className="watermark" aria-hidden="true">
        <svg viewBox="0 0 1200 260">
          <text x="0" y="245" textLength="1200" lengthAdjust="spacingAndGlyphs">
            JANIDU
          </text>
        </svg>
      </div>
      <div className="figure">
        <video
          ref={video}
          muted
          playsInline
          loop
          poster="/hello.webp"
          src={enabled ? "/hello.webm" : undefined}
          onError={() => enable(false)}
          aria-label="Animated Janidu greeting visitors"
        />
      </div>
      <div className="annotation" aria-hidden="true">
        <span>Hey, I’m Janidu!</span>
        <svg
          viewBox="0 0 110 65"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M106 3C94 39 62 45 66 26C70 5 92 49 14 50M27 38L10 50L29 59" />
        </svg>
      </div>
      <div className="heroTitle">
        <div className="kicker">
          <i />
          Janidu Kalhara Perera
        </div>
        <h1>
          Full Stack
          <br />
          <span>
            Developer<span className="period">.</span>
            <svg
              viewBox="0 0 458 26"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M5 20Q217 -7 452 11Q328 9 239 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </h1>
        <p>
          Creative developer <b>·</b> AI &amp; web technology
        </p>
      </div>
      <div className="heroLinks">
        <Magnet padding={38} maxOffset={8}>
          <a className="pill solid large" href="#projects">
            Explore work <ArrowDown />
          </a>
        </Magnet>
        <div className="row">
          <a className="pill" href="#contact">
            Let’s talk <ArrowUpRight />
          </a>
          <a className="pill" href={cv} download>
            Résumé <Download />
          </a>
        </div>
      </div>
      <div className="bottomline">
        <span>
          <MapPin /> Sri Lanka
        </span>
        <a href="#about" className="scrollCue">
          <span className="mouse" />
          Scroll to explore
        </a>
        <div className="row">
          <a href={profile} aria-label="GitHub">
            <Github />
          </a>
          <a href={linkedin} aria-label="LinkedIn">
            <Linkedin />
          </a>
          {enabled && (
            <button
              onClick={() => pause(!paused)}
              aria-label={paused ? "Play character" : "Pause character"}
            >
              {paused ? <Play /> : <Pause />}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
function Label({ index, children }) {
  return (
    <AnimatedContent className="kicker chapter" stagger={0} distance={46}>
      {number(index)}
      <i />
      {children}
    </AnimatedContent>
  );
}
function Title({ children, accent }) {
  return (
    <AnimatedContent as="h2" distance={68}>
      <FoldText
        text={children}
        trigger="scroll"
        fontSize="inherit"
        fontWeight={700}
        hoverRefold
        stagger={0.032}
      />{" "}
      <em>{accent}</em>
    </AnimatedContent>
  );
}

function About() {
  return (
    <section id="about" className="wash">
      <div className="wrap about">
        <AnimatedContent>
          <div className="kicker chapter">
            01
            <i />
            About
          </div>
          <h2>
            Hi, I’m <em>Janidu.</em>
          </h2>
          <p>
            I’m a software engineering graduate from Mount Lavinia, Sri Lanka. I
            build full-stack apps and interactive websites, from a prescription
            reader to a digital Vesak lantern.
          </p>
          <p>
            I’m looking for an internship or junior role where I can work across
            the frontend, backend and applied AI.
          </p>
          <div className="row">
            <a className="pill solid" href={cv} download>
              Résumé <Download />
            </a>
            <a className="pill" href={profile}>
              GitHub <ArrowUpRight />
            </a>
            <a className="pill" href={linkedin}>
              LinkedIn <ArrowUpRight />
            </a>
          </div>
        </AnimatedContent>
        <IdPass />
        <AnimatedContent className="facts">
          <div className="kicker">Quick facts</div>
          <dl>
            {[
              ["Based in", "Mount Lavinia, LK"],
              ["Degree", "BSc (Hons)"],
              ["University", "Kingston, UK"],
              ["Graduated", "2026 · First Class"],
              ["Languages", "Sinhala, English"],
            ].map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <em>“I like building things people can try.”</em>
        </AnimatedContent>
      </div>
    </section>
  );
}
function Skills() {
  const [group, filter] = useState("All");
  const [current, inspect] = useState(skills[6]);
  return (
    <section id="skills" className="wrap blockpad">
      <Label index={2}>Skills</Label>
      <Title accent="of my stack.">The periodic table</Title>
      <AnimatedContent className="families row">
        {["All", ...Object.keys(families)].map((f, i) => (
          <button
            className={"pill tone" + (i - 1)}
            key={f}
            aria-pressed={f === group}
            onClick={() => {
              filter(f);
              inspect(skills.find((s) => s.family === f) || skills[6]);
            }}
          >
            {i > 0 && <i />}
            {f}
          </button>
        ))}
      </AnimatedContent>
      <AnimatedContent className="chemistry">
        <div className="elements">
          {skills.map((s, i) => (
            <button
              key={s.symbol}
              className={"element tone" + s.category}
              disabled={group !== "All" && group !== s.family}
              onPointerEnter={() => {
                if (group === "All" || s.family === group) inspect(s);
              }}
              onFocus={() => inspect(s)}
              onClick={() => inspect(s)}
              aria-pressed={s === current}
            >
              <small>{number(i + 1)}</small>
              <strong>{s.symbol}</strong>
              <span>{s.name}</span>
            </button>
          ))}
        </div>
        <div className={"spotlight tone" + current.category}>
          <div key={current.name} aria-live="polite">
            <SkillIcon symbol={current.symbol} />
            <h3>{current.name}</h3>
            <span>{current.family}</span>
          </div>
        </div>
      </AnimatedContent>
    </section>
  );
}

function Projects() {
  const [which, choose] = useState(0);
  const first = Math.floor(which / 3) * 3;
  const change = (n) => choose((n + projects.length) % projects.length);
  return (
    <>
      <section id="projects" className="wash">
        <div className="wrap blockpad">
          <Label index={3}>Selected work</Label>
          <div className="workhead">
            <Title accent="built.">Things I’ve</Title>
            <AnimatedContent className="row">
              <a href="#experience" className="pill">
                <Box />
                Project cube
              </a>
              <button
                className="circle"
                aria-label="Previous project"
                onClick={() => change(which - 1)}
              >
                <ArrowLeft />
              </button>
              <span className="counter">
                {number(which + 1)} / {number(projects.length)}
              </span>
              <button
                className="circle"
                aria-label="Next project"
                onClick={() => change(which + 1)}
              >
                <ArrowRight />
              </button>
            </AnimatedContent>
          </div>
          <AnimatedContent stagger={0} className="showcase">
            {projects.slice(first, first + 3).map((p, i) => {
              const pos = first + i,
                open = pos === which;
              return (
                <article className={open ? "chosen" : ""} key={p.name}>
                  {open ? (
                    <div className="case">
                      <div>
                        <div className="kicker">
                          {number(pos + 1)} · {p.kind}
                        </div>
                        <h3>{p.name}</h3>
                        <p>{p.description}</p>
                        <ul>
                          {p.tech.map((t) => (
                            <li key={t}>{t}</li>
                          ))}
                        </ul>
                        <div className="row">
                          <a
                            className="pill solid"
                            href={profile + "/" + p.repo}
                          >
                            View on GitHub <ArrowUpRight />
                          </a>
                          {p.demo && (
                            <a className="pill" href={p.demo}>
                              Live demo <ArrowUpRight />
                            </a>
                          )}
                        </div>
                      </div>
                      <div className="screen">
                        <FocusLens
                          className="project-lens"
                          src={
                            p.image
                              ? "/work/" + p.image + ".webp"
                              : "/work/CollabNotes.svg"
                          }
                          alt={p.name + " preview"}
                          zoom={2.4}
                          diameter={140}
                          refraction={0.8}
                          dispersion={0.42}
                          softness={0.18}
                          radius={19}
                          showBadge
                        />
                      </div>
                    </div>
                  ) : (
                    <button className="spine" onClick={() => choose(pos)}>
                      <small>{number(pos + 1)}</small>
                      <b>{p.name}</b>
                      <span>+</span>
                    </button>
                  )}
                </article>
              );
            })}
          </AnimatedContent>
          <AnimatedContent className="pager">
            {[0, 3, 6].map((n) => (
              <button
                key={n}
                aria-pressed={first === n}
                aria-label={"Projects " + (n + 1) + " to " + (n + 3)}
                onClick={() => choose(n)}
              />
            ))}
          </AnimatedContent>
        </div>
      </section>
      <section id="experience" className="wrap cubeStage">
        <div>
          <Label index={4}>Interactive 3D</Label>
          <Title accent="cube.">Project</Title>
          <AnimatedContent as="p">
            Drag to rotate. Choose a face to open its project.
          </AnimatedContent>
          <AnimatedContent className="cubeList">
            {projects.slice(0, 6).map((p, i) => (
              <a
                href="#projects"
                className="pill"
                key={p.name}
                onClick={() => choose(i)}
              >
                {p.name}
                <ArrowUpRight />
              </a>
            ))}
          </AnimatedContent>
        </div>
        <AnimatedContent stagger={0}>
          <ProjectCube projects={projects.slice(0, 6)} onSelect={choose} />
        </AnimatedContent>
      </section>
    </>
  );
}
function Education() {
  return (
    <>
      <section className="wash" id="education">
        <div className="wrap blockpad resume">
          <div>
            <Label index={5}>Education</Label>
            <Title accent="learning.">Always</Title>
          </div>
          <StudyList />
        </div>
      </section>
      <section id="achievements" className="wrap blockpad">
        <Label index={6}>Achievements</Label>
        <Title accent="moments.">Proud</Title>
        <AwardCards />
      </section>
    </>
  );
}

function inlineText(line) {
  return line.split(/(\*\*.+?\*\*|`[^`]+`)/g).map((part, i) => {
    if (part.startsWith("**"))
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("`")) return <code key={i}>{part.slice(1, -1)}</code>;
    return part;
  });
}
function Article({ post }) {
  return (
    <div className="story">
      {post.content
        .trim()
        .split(/```/)
        .map((part, i) => {
          if (i % 2) {
            const [lang, ...lines] = part.split("\n");
            return (
              <figure className="snippet" key={i}>
                <figcaption>{lang}</figcaption>
                <pre tabIndex={0}>
                  <code>{lines.join("\n").trimEnd()}</code>
                </pre>
              </figure>
            );
          }
          return part
            .trim()
            .split(/\n\s*\n/)
            .map((block, n) => {
              const id = i + "-" + n;
              if (!block || block.startsWith("## ")) return null;
              if (block.startsWith("### "))
                return <h3 key={id}>{block.slice(4)}</h3>;
              if (/^(\d+\.|-) /.test(block)) {
                const List = block.startsWith("-") ? "ul" : "ol";
                return (
                  <List key={id}>
                    {block.split("\n").map((line, j) => (
                      <li key={j}>
                        {inlineText(line.replace(/^(\d+\.|-) /, ""))}
                      </li>
                    ))}
                  </List>
                );
              }
              return <p key={id}>{inlineText(block)}</p>;
            });
        })}
    </div>
  );
}

function Blog() {
  const dialog = useRef(null);
  const progress = useRef(null);
  const [index, select] = useState(0);
  const post = POSTS[index];
  const next = (index + 1) % POSTS.length;

  function showPost(i) {
    select(i);
    dialog.current.scrollTop = 0;
    progress.current.style.transform = "scaleX(0)";
  }
  function openArticle(e, i) {
    const el = dialog.current;
    const from = e.currentTarget.getBoundingClientRect();
    showPost(i);
    el.showModal();
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const x = from.left + from.width / 2 - innerWidth / 2;
    const y = from.top + from.height / 2 - innerHeight / 2;
    el.animate(
      [
        {
          opacity: 0,
          transform: "translate(" + x + "px," + y + "px) scale(.72,.35)",
        },
        { opacity: 1, transform: "translate(0,0) scale(1)" },
      ],
      { duration: 580, easing: "cubic-bezier(.16,1,.3,1)" },
    );
  }
  return (
    <section id="blog" className="wash">
      <div className="wrap blockpad">
        <Label index={7}>Blog</Label>
        <Title accent="the build.">Behind</Title>
        <AnimatedContent byRow className="articles">
          {POSTS.map((p, i) => (
            <button
              key={p.title}
              onClick={(e) => openArticle(e, i)}
              aria-haspopup="dialog"
            >
              <img src={p.cover} loading="lazy" alt="" />
              <span>
                <small>
                  {p.tag} · {p.read} read
                </small>
                <strong>{p.title}</strong>
              </span>
              <time>{p.date}</time>
              <ArrowUpRight />
            </button>
          ))}
        </AnimatedContent>
        <dialog
          ref={dialog}
          data-lenis-prevent
          aria-labelledby="article-title"
          onScroll={({ currentTarget: el }) => {
            const fraction =
              el.scrollTop / Math.max(1, el.scrollHeight - el.clientHeight);
            progress.current.style.transform =
              "scaleX(" + Math.max(0, Math.min(1, fraction)) + ")";
          }}
          onClick={(e) => {
            if (e.target === dialog.current) dialog.current.close();
          }}
        >
          <div className="reading-bar">
            <BookOpen aria-hidden="true" />
            <span className="counter">
              Article {number(index + 1)} / {number(POSTS.length)}
            </span>
            <button
              className="circle"
              aria-label="Previous article"
              onClick={() =>
                showPost((index + POSTS.length - 1) % POSTS.length)
              }
            >
              <ArrowLeft />
            </button>
            <button
              className="circle"
              aria-label="Next article"
              onClick={() => showPost(next)}
            >
              <ArrowRight />
            </button>
            <button
              className="circle solid"
              aria-label="Close article"
              onClick={() => dialog.current.close()}
            >
              <X />
            </button>
            <i ref={progress} aria-hidden="true" />
          </div>
          <article className="paper" key={post.title}>
            <div className="story-intro">
              <div>
                <small className="kicker">
                  <i />
                  {post.tag}
                </small>
                <h2 id="article-title" aria-live="polite">
                  {post.title}
                </h2>
                <p>
                  <time>{post.date}</time> · {post.read} read
                </p>
              </div>
              <div className="print" style={{ "--accent": post.accent }}>
                <img src={post.cover} alt="" />
              </div>
            </div>
            <Article post={post} />
            <button
              className="next-story"
              onClick={() => {
                showPost(next);
                dialog.current
                  .querySelector('[aria-label="Next article"]')
                  .focus({ preventScroll: true });
              }}
            >
              <span>
                <small>Next article</small>
                {POSTS[next].title}
              </span>
              <span className="circle">
                <ArrowUpRight />
              </span>
            </button>
          </article>
        </dialog>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="wrap blockpad">
      <Label index={8}>Contact</Label>
      <div className="contact">
        <AnimatedContent>
          <h2>
            Let’s build
            <br />
            <em>something.</em>
          </h2>
          <a className="direct" href={linkedin}>
            Connect on LinkedIn <ArrowUpRight />
          </a>
          <a className="direct" href={profile}>
            Follow on GitHub <ArrowUpRight />
          </a>
          <div className="status">
            <SplitFlapText
              words={["OPEN TO WORK", "FULL STACK", "AI AND WEB"]}
              fontSize="clamp(15px, 2.3vw, 32px)"
              gap={3}
              tileRadius={4}
            />
          </div>
        </AnimatedContent>
        <ContactForm />
      </div>
      <AnimatedContent stagger={0} className="pressure">
        <TextPressure
          text="JANIDU"
          idle="wave"
          italic={false}
          pressureColor="#d59824"
        />
      </AnimatedContent>
      <AnimatedContent as="footer" distance={40}>
        <span>© 2026 Janidu Kalhara</span>
        <div className="row">
          <a href={profile}>GitHub</a>
          <a href={linkedin}>LinkedIn</a>
          <a className="circle" href="#home" aria-label="Back to top">
            <ArrowUp />
          </a>
        </div>
      </AnimatedContent>
    </section>
  );
}
export default function Home() {
  const [intro, setIntro] = useState(true);
  return (
    <>
      <StudioMotion intro={intro} show={setIntro} />
      <Header />
      <main>
        <Hero showField={!intro} />
        <div className="after-hero">
          <ScanLayer />
          <About />
          <Skills />
          <Projects />
          <Education />
          <Blog />
          <Contact />
        </div>
      </main>
    </>
  );
}
