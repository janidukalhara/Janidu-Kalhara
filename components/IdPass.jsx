"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const Lanyard = dynamic(() => import("./effects/Lanyard"), { ssr: false });
function textures(portrait) {
  const surface = document.createElement("canvas"),
    ctx = surface.getContext("2d");
  surface.width = 640;
  surface.height = 900;
  const dark = "#232638",
    light = "#fffdf6",
    gold = "#ffcf52";
  function rect(x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  }
  function label(text, x, y, size, color = dark, weight = 700) {
    ctx.fillStyle = color;
    ctx.font = weight + " " + size + 'px "DM Sans", sans-serif';
    ctx.textAlign = "center";
    ctx.fillText(text, x, y);
  }
  rect(0, 0, 640, 900, light);
  rect(0, 0, 640, 159, dark);
  label("JK", 95, 105, 52, gold);
  label("DEVELOPER  ID", 359, 99, 37, light);
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(172, 201, 296, 350, 26);
  ctx.clip();
  ctx.drawImage(portrait, 0, 65, 1023, 1210, 172, 201, 296, 350);
  ctx.restore();
  label("Janidu Kalhara", 320, 623, 59);
  label("Full Stack Developer", 320, 673, 32, dark, 500);
  for (let x = 96; x < 545; x += 11) rect(x, 743, 2 + ((x * 7) % 8), 60, dark);
  label("J K   /   C O L O M B O   /   2 0 2 6", 320, 848, 21);
  const frontImage = surface.toDataURL("image/jpeg", 0.94);
  rect(0, 0, 640, 900, dark);
  label("JK", 320, 410, 230, gold);
  label("Janidu Kalhara", 320, 525, 57, light);
  label("github.com/janidukalhara", 320, 609, 32, light, 400);
  const backImage = surface.toDataURL();
  surface.width = 680;
  surface.height = 128;
  rect(0, 0, 680, 128, dark);
  label("JK      ✦      JANIDU  KALHARA      ✦", 340, 80, 35, light);
  return { frontImage, backImage, strapImage: surface.toDataURL() };
}
export default function IdPass() {
  const wrap = useRef(null);
  const [assets, set] = useState(null),
    [fallback, flat] = useState(true),
    [back, flip] = useState(false);
  useEffect(() => {
    let live = true;
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        watch.disconnect();
        const image = new Image();
        image.src = "/portrait.webp";
        Promise.all([image.decode(), document.fonts.ready])
          .then(() => {
            if (!live) return;
            set(textures(image));
            const canRun =
              !matchMedia("(prefers-reduced-motion: reduce)").matches &&
              !!window.WebGL2RenderingContext;
            flat(!canRun);
          })
          .catch(() => flat(true));
      },
      { rootMargin: "0px" },
    );
    watch.observe(wrap.current);
    return () => {
      live = false;
      watch.disconnect();
    };
  }, []);
  return (
    <div ref={wrap} className="pass">
      {assets && !fallback ? (
        <Lanyard
          {...assets}
          size={0.56}
          damping={0.64}
          strapColor="#232638"
          onUnavailable={() => flat(true)}
        />
      ) : (
        <button
          onClick={() => flip(!back)}
          aria-label="Flip developer pass"
          className="flat-id"
        >
          <img
            src={
              assets
                ? back
                  ? assets.backImage
                  : assets.frontImage
                : "/portrait.webp"
            }
            alt="Janidu Kalhara, Full Stack Developer"
          />
        </button>
      )}
      <span>{fallback ? "Tap to flip" : "Drag or tap to flip"}</span>
    </div>
  );
}
