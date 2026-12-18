export const profile = "https://github.com/janidukalhara";
export const linkedin = "https://www.linkedin.com/in/janidu-perera";
export const cv = "/Janidu-Kalhara-CV.pdf";
export const number = (n) => String(n).padStart(2, "0");

export const projects = [
  {
    name: "MediLink",
    kind: "Healthcare · AI",
    repo: "medilink",
    image: "medilink",
    description:
      "Patients upload a prescription, find nearby pharmacies and compare quotes. I built separate workspaces for patients, pharmacists and administrators, with real-time updates as quotes come in.",
    tech: ["MERN", "FastAPI", "Gemini", "Socket.io"],
  },
  {
    name: "Culinary Assistant",
    kind: "Computer vision",
    repo: "Culinary-Assistant",
    image: "CA",
    description:
      "A photo of the fridge becomes a list of ingredients. A YOLO detector identifies the food, FastAPI returns the results and Gemini suggests recipes for what’s actually on hand.",
    tech: ["Python", "YOLO", "OpenCV", "FastAPI"],
  },
  {
    name: "Vito Pizza",
    kind: "Restaurant · Web",
    repo: "vito-pizza",
    image: "vito",
    demo: "https://vito-pizza.vercel.app/",
    description:
      "A five-page home for a wood-fired pizza restaurant. I paired food photography with scroll reveals, a mobile menu and touch-responsive cards for each branch.",
    tech: ["React", "TypeScript", "Vite"],
  },
  {
    name: "e-ScrapLink",
    kind: "Circular economy",
    repo: "eScrap-Link",
    image: "escraping",
    description:
      "A marketplace for discarded electronics. I designed a flow that matches people with broken devices to repairers looking for specific parts.",
    tech: ["React", "TypeScript", "Express", "PostgreSQL"],
  },
  {
    name: "Nexus J Commerce",
    kind: "E-commerce",
    repo: "Nexus-J-Commerce",
    image: "NexusJ",
    description:
      "An online shop with distinct permissions for shoppers and staff. I connected the storefront to payments, order tracking and a product management dashboard.",
    tech: ["React", "Express", "PostgreSQL"],
  },
  {
    name: "TerraMind",
    kind: "Analytics · Concept",
    repo: "TerraMind-Analytics",
    image: "terramind",
    description:
      "A dashboard concept for anticipating waste surges. It brings together event announcements, weather alerts and local news to help teams plan collections.",
    tech: ["React", "TypeScript", "Node.js", "PostgreSQL"],
  },
  {
    name: "Chill Colombo",
    kind: "Hospitality · Web",
    repo: "Chill-Colombo",
    image: "chill",
    description:
      "A restaurant website built around a cinematic video introduction, venue photography and a browsable collection of the restaurant’s original menu pages.",
    tech: ["React", "TypeScript", "Vite"],
  },
  {
    name: "CollabNotes",
    kind: "Productivity",
    repo: "collabnotes",
    description:
      "A shared notebook with rich-text editing, code blocks and full-text search. I used short-lived access tokens and rotating refresh tokens to manage user sessions.",
    tech: ["MERN", "Quill", "Tailwind CSS"],
  },
  {
    name: "OEH Treads",
    kind: "E-commerce",
    repo: "OEH-TRADERS",
    image: "OEH",
    description:
      "A web store with a filterable catalog and a separate product management interface. The React storefront communicates with a Python API.",
    tech: ["Python", "React", "REST"],
  },
];

export const studies = [
  [
    "2025 – 2026",
    "BSc (Hons) Computer Science",
    "Kingston University, UK",
    "Software Engineering · First Class Honours",
  ],
  [
    "2023 – 2025",
    "HND in Software Engineering",
    "Pearson BTEC · ESU",
    "Object-oriented programming, databases and software architecture",
  ],
  [
    "2023 – 2024",
    "Diploma in Full-Stack Development",
    "University of Moratuwa",
    "Web development and cloud deployment",
  ],
  [
    "2022",
    "GCE Advanced Level",
    "D. S. Senanayake College, Colombo",
    "Physical Science · Combined Mathematics, ICT and Physics",
  ],
  [
    "2019",
    "GCE Ordinary Level",
    "Science College, Mount Lavinia",
    "8 A grades and 1 C grade",
  ],
];

export const families = {
  Languages: "Js:JavaScript Ts:TypeScript Py:Python Ph:PHP Jv:Java C#:C#",
  Frontend:
    "Re:React Nx:Next.js Vu:Vue.js Th:Three.js Ht:HTML Cs:CSS Tw:Tailwind",
  Backend: "No:Node.js Ex:Express Lv:Laravel Fa:FastAPI Sp:Spring Rt:REST",
  Databases: "My:MySQL Pg:PostgreSQL Mg:MongoDB Fb:Firebase",
  "AI & Vision": "Yo:YOLO Cv:OpenCV Gm:Gemini Oc:OCR Nl:NLP",
  Tools: "Gt:Git Gh:GitHub Fg:Figma Pm:Postman",
};
export const skills = Object.entries(families).flatMap(
  ([family, values], category) =>
    values.split(" ").map((pair) => {
      const [symbol, name] = pair.split(":");
      return { family, category, symbol, name };
    }),
);
