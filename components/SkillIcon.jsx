// Original technology marks from Devicon. Retain the symbol for concepts
// without a corresponding mark and the full skill name in the parent label.
const icons = {
  Js: "javascript",
  Ts: "typescript",
  Py: "python",
  Ph: "php",
  Jv: "java",
  "C#": "csharp",
  Re: "react",
  Nx: "nextjs",
  Vu: "vuejs",
  Th: "threejs",
  Ht: "html5",
  Cs: "css3",
  Tw: "tailwindcss",
  No: "nodejs",
  Ex: "express",
  Lv: "laravel",
  Fa: "fastapi",
  Sp: "spring",
  My: "mysql",
  Pg: "postgresql",
  Mg: "mongodb",
  Fb: "firebase",
  Cv: "opencv",
  Gm: "gemini",
  Gt: "git",
  Gh: "github",
  Fg: "figma",
  Pm: "postman",
};
export default function SkillIcon({ symbol }) {
  const name = icons[symbol];
  return name ? (
    <svg
      aria-hidden="true"
      className={"skill-icon " + name}
      viewBox="0 0 128 128"
    >
      <use href={"/skills.svg#" + name} />
    </svg>
  ) : (
    <strong>{symbol}</strong>
  );
}
