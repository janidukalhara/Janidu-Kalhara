"use client";
import { useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Medal, Trophy, GraduationCap, RotateCw } from "lucide-react";
import TiltedCard, { TiltedCardLayer } from "./effects/TiltedCard";
import AnimatedContent from "./effects/AnimatedContent";
import { studies, number } from "@/lib/portfolio";

export function StudyList() {
  const [selected, select] = useState(null);
  return (
    <AnimatedContent
      byRow
      className="study-list"
      onTransitionEnd={(event) => {
        if (event.propertyName === "height") ScrollTrigger.refresh(true);
      }}
    >
      {studies.map(([date, name, place, detail], index) => (
        <details
          key={name}
          open={selected === index}
          onToggle={() => ScrollTrigger.refresh(true)}
        >
          <summary
            onClick={(event) => {
              event.preventDefault();
              select((current) => (current === index ? null : index));
            }}
          >
            <span className="counter">{number(index + 1)}</span>
            <span>
              {name}
              <small>{place}</small>
            </span>
            <span className="counter">{date}</span>
            <b aria-hidden="true">+</b>
          </summary>
          <p>{detail}</p>
        </details>
      ))}
    </AnimatedContent>
  );
}

const prizes = [
  [
    Trophy,
    "Digital Vesak Lantern",
    "ESOFT Uni",
    "1st",
    "First place",
    "I brought a Vesak lantern to the browser with Three.js, building the model and animating its light.",
  ],
  [
    Medal,
    "Eco Trace",
    "University of Sri Jayewardenepura",
    "2nd",
    "Second place",
    "I placed second in Eco Trace, a sustainability competition organised by the university’s Leo Club.",
  ],
  [
    GraduationCap,
    "First Class Honours",
    "Kingston University",
    "BSc",
    "Class of 2026",
    "I graduated with First Class Honours in Computer Science, specialising in Software Engineering.",
  ],
];
function Laurel() {
  return (
    <svg
      viewBox="-110 -90 220 180"
      fill="currentColor"
      className="laurel"
      aria-hidden="true"
    >
      {[1, -1].map((k) => (
        <g key={k} transform={"scale(" + k + " 1)"}>
          <path
            d="M-8 80Q-105 60 -75 -44"
            stroke="currentColor"
            fill="none"
            strokeWidth="1.4"
          />
          {Array.from({ length: 9 }, (_, i) => (
            <g
              key={i}
              transform={"rotate(" + (i * 12 - 73) + ") translate(-81,0)"}
            >
              <path d="M0 0Q-15 -6 -14 -23Q-2 -17 0 0M0 0Q14 -5 14 -20Q2 -15 0 0" />
            </g>
          ))}
        </g>
      ))}
    </svg>
  );
}
export function AwardCards() {
  return (
    <AnimatedContent byRow className="awards">
      {prizes.map(([Icon, name, org, rank, title, detail], i) => (
        <TiltedCard
          key={name}
          className={"prize prize-" + i}
          containerHeight="100%"
          imageWidth="100%"
          imageHeight="100%"
          radius={26}
          showTooltip={false}
          captionText={name + " — flip for details"}
          rotateAmplitude={12}
          scaleOnHover={1.05}
          glare={0.5}
          shadow={0.5}
          gyroscope={false}
          backContent={
            <div className="award-back">
              <Icon />
              <h3>{title}</h3>
              <p>{detail}</p>
              <RotateCw />
            </div>
          }
        >
          <TiltedCardLayer depth={12} className="prize-top">
            <Icon />
            <RotateCw />
          </TiltedCardLayer>
          <TiltedCardLayer depth={20} className="prize-rank">
            <Laurel />
            <em>{rank}</em>
          </TiltedCardLayer>
          <TiltedCardLayer depth={30} className="prize-copy">
            <h3>{name}</h3>
            <p>{org}</p>
          </TiltedCardLayer>
        </TiltedCard>
      ))}
    </AnimatedContent>
  );
}
