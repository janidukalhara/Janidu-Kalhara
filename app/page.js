"use client";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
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
  Medal,
  GraduationCap,
  Trophy,
  X,
  Box,
  Send,
} from "lucide-react";
import { useForm } from "@formspree/react";
import { Header, StudioMotion } from "@/components/StudioMotion";
import IdPass from "@/components/IdPass";
import ProjectCube from "@/components/ProjectCube";
import Magnet from "@/components/effects/Magnet";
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
  studies,
  families,
} from "@/lib/portfolio";

function Hero() {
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
    <div className="kicker chapter">
      {number(index)}
      <i />
      {children}
    </div>
  );
}
function Title({ children, accent }) {
  return (
    <h2>
      <FoldText
        text={children}
        trigger="scroll"
        fontSize="inherit"
        fontWeight={700}
        hoverRefold
        stagger={0.032}
      />{" "}
      <em>{accent}</em>
    </h2>
  );
}

function About() {
  return (
    <section id="about" className="wash">
      <div className="wrap about">
        <div data-reveal>
          <Label index={1}>About</Label>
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
        </div>
        <IdPass />
        <div className="facts" data-reveal>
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
        </div>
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
      <div className="families row">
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
      </div>
      <div className="chemistry" data-reveal>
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
          <div key={current.name}>
            <strong>{current.symbol}</strong>
            <h3>{current.name}</h3>
            <span>{current.family}</span>
          </div>
        </div>
      </div>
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
            <div className="row">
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
            </div>
          </div>
          <div className="showcase" data-reveal>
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
                        {p.image ? (
                          <img
                            loading="lazy"
                            src={"/work/" + p.image + ".webp"}
                            alt={p.name + " preview"}
                          />
                        ) : (
                          <div className="note">
                            <b>CollabNotes</b>
                            <hr />
                            <p>Project notes</p>
                            <span>
                              ✓ Draft the first idea
                              <br />✓ Invite a collaborator
                              <br />✓ Edit together
                            </span>
                          </div>
                        )}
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
          </div>
          <div className="pager">
            {[0, 3, 6].map((n) => (
              <button
                key={n}
                aria-pressed={first === n}
                aria-label={"Projects " + (n + 1) + " to " + (n + 3)}
                onClick={() => choose(n)}
              />
            ))}
          </div>
        </div>
      </section>
      <section id="experience" className="wrap cubeStage">
        <div>
          <Label index={4}>Interactive 3D</Label>
          <Title accent="cube.">Project</Title>
          <p>Drag to rotate. Choose a face to open its project.</p>
          <div className="cubeList">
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
          </div>
        </div>
        <ProjectCube projects={projects.slice(0, 6)} onSelect={choose} />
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
          <div>
            {studies.map(([date, name, place, detail]) => (
              <details key={name} data-reveal>
                <summary>
                  <span className="counter">{date}</span>
                  <span>
                    {name}
                    <small>{place}</small>
                  </span>
                  <b>+</b>
                </summary>
                <p>{detail}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section id="achievements" className="wrap blockpad">
        <Label index={6}>Achievements</Label>
        <Title accent="moments.">Proud</Title>
        <div className="awards">
          {[
            [Trophy, "Digital Vesak Lantern", "ESOFT Uni", "1st"],
            [Medal, "Eco Trace", "University of Sri Jayewardenepura", "2nd"],
            [
              GraduationCap,
              "First Class Honours",
              "Kingston University",
              "BSc",
            ],
          ].map(([Icon, name, org, rank]) => (
            <article key={name} data-reveal>
              <Icon />
              <em>{rank}</em>
              <h3>{name}</h3>
              <p>{org}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

function Article({ post }) {
  return (
    <div className="story">
      {post.content.split(/```/).map((part, i) =>
        i % 2 ? (
          <pre key={i}>
            <code>{part.slice(part.indexOf("\n") + 1).trimEnd()}</code>
          </pre>
        ) : (
          part.split("\n").map((line, n) => {
            if (!line.trim() || line.startsWith("## ")) return null;
            if (line.startsWith("### "))
              return <h3 key={i + "-" + n}>{line.slice(4)}</h3>;
            return (
              <p key={i + "-" + n}>
                {line
                  .split(/\*\*(.*?)\*\*/g)
                  .map((s, x) => (x % 2 ? <b key={x}>{s}</b> : s))}
              </p>
            );
          })
        ),
      )}
    </div>
  );
}
function Blog() {
  const dialog = useRef(null);
  const [post, read] = useState(POSTS[0]);
  return (
    <section id="blog" className="wash">
      <div className="wrap blockpad">
        <Label index={7}>Blog</Label>
        <Title accent="the build.">Behind</Title>
        <div className="articles">
          {POSTS.map((p) => (
            <button
              data-reveal
              key={p.title}
              onClick={() => {
                read(p);
                dialog.current.showModal();
                dialog.current.scrollTop = 0;
              }}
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
        </div>
        <dialog
          ref={dialog}
          data-lenis-prevent
          aria-labelledby="article-title"
          onClick={(e) => {
            if (e.target === dialog.current) dialog.current.close();
          }}
        >
          <div className="paper">
            <button
              className="circle solid"
              aria-label="Close article"
              onClick={() => dialog.current.close()}
            >
              <X />
            </button>
            <small>
              {post.date} · {post.read} read
            </small>
            <h2 id="article-title">{post.title}</h2>
            <img src={post.cover} alt="" />
            <Article post={post} />
          </div>
        </dialog>
      </div>
    </section>
  );
}
function Contact() {
  const [state, submit] = useForm("mpqbjbpq");
  return (
    <section id="contact" className="wrap blockpad">
      <Label index={8}>Contact</Label>
      <div className="contact">
        <div>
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
        </div>
        {state.succeeded ? (
          <h3 role="status">
            Thanks for getting in touch. I’ll reply by email.
          </h3>
        ) : (
          <form onSubmit={submit}>
            <label>
              Your name
              <input
                name="name"
                autoComplete="name"
                placeholder="Name"
                required
              />
            </label>
            <label>
              Your email
              <input
                type="email"
                autoComplete="email"
                name="email"
                placeholder="you@example.com"
                required
              />
            </label>
            <label>
              Message
              <textarea
                name="message"
                rows={3}
                placeholder="What’s on your mind?"
                required
              />
            </label>
            {state.errors && (
              <p role="alert">
                The message couldn’t be sent. Please try again or reach me on LinkedIn.
              </p>
            )}
            <button className="pill solid large" disabled={state.submitting}>
              {state.submitting ? "Sending…" : "Send message"}
              <Send />
            </button>
          </form>
        )}
      </div>
      <div className="pressure">
        <TextPressure
          text="JANIDU"
          idle="wave"
          italic={false}
          pressureColor="#d59824"
        />
      </div>
      <footer>
        <span>© 2026 Janidu Kalhara</span>
        <div className="row">
          <a href={profile}>GitHub</a>
          <a href={linkedin}>LinkedIn</a>
          <a className="circle" href="#home" aria-label="Back to top">
            <ArrowUp />
          </a>
        </div>
      </footer>
    </section>
  );
}
export default function Home() {
  return (
    <>
      <StudioMotion />
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Blog />
        <Contact />
      </main>
    </>
  );
}
