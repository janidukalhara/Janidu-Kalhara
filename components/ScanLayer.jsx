"use client";
import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

const Scanner = dynamic(() => import("./effects/Scanner"), { ssr: false });

// A single sticky canvas lives entirely below the hero. The section backgrounds
// let the scan through, while buttons and text stay above it.
export default function ScanLayer() {
  const layer = useRef(null);
  const [ready, mount] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio < 0.001) return;
        observer.disconnect();
        mount(true);
      },
      { threshold: 0.001 },
    );
    observer.observe(layer.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div className="scan-layer" ref={layer} aria-hidden="true">
      {ready && (
        <Scanner
          color1="#5227FF"
          color2="#FF9FFC"
          color3="#FFFFFF"
          dpr={1}
          scanDirection="vertical"
          clickEffect="ping"
          mouseMode="repel"
          mouseInteraction
          scanline
          grain
          intro
          lightMode={false}
        />
      )}
    </div>
  );
}
