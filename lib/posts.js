export const POSTS = [
  {
    title: "Building with the Gemini API: A Practical Field Guide",
    excerpt:
      "Lessons from shipping the Culinary Assistant — vision pipelines, structured output, and turning prompts into product features users actually love.",
    tag: "AI · Gemini",
    accent: "#ff6ad5",
    date: "Jun 18, 2025",
    read: "8 min",
    cover: "/gemini.png",
    content: `
## Building with the Gemini API: A Practical Field Guide

When I started building the **Culinary Assistant**, I had one goal: let users photograph whatever's in their fridge and get a real recipe back in seconds. Simple idea. Harder than it sounds.

### Vision Pipelines — What Actually Works

The Gemini Vision API is remarkably good at identifying ingredients from images, but raw outputs need post-processing. Here's the pipeline I settled on:

1. **Image pre-processing** — resize to 1024px max, convert to base64
2. **Structured prompt** — ask Gemini to return JSON only: \`{ ingredients: [], confidence: [] }\`
3. **Validation layer** — strip hallucinations using a known-ingredient dictionary
4. **Recipe generation** — second Gemini call with the cleaned ingredient list

### Structured Output — The Game Changer

The biggest win was switching from free-form text responses to JSON mode. Instead of parsing prose, I get structured data I can directly map to UI components.

\`\`\`js
const result = await genAI.generateContent({
  contents: [{ parts: [{ inlineData: { mimeType, data } }, { text: prompt }] }],
  generationConfig: { responseMimeType: 'application/json' }
});
\`\`\`

### Lessons Learned

- **Always validate model output** — Gemini is confident even when wrong
- **Stream long responses** — users bail after 3 seconds of nothing
- **Cache aggressively** — same image shouldn't cost two API calls
- **Prompt versioning** — treat prompts like code, version control them

The result: a photo-to-recipe pipeline under 4 seconds with 91% ingredient accuracy. Worth every debug session.
    `,
  },
  {
    title: "MERN at Scale: Lessons from MediLink",
    excerpt:
      "Schema design for sensitive medical uploads, queue patterns for quotation flows, and how I cut turnaround time end-to-end.",
    tag: "MERN · Architecture",
    accent: "#00f5ff",
    date: "May 02, 2025",
    read: "6 min",
    cover: "/mern.png",
    content: `
## MERN at Scale: Lessons from PharmaQuote

PharmaQuote started as a simple prescription upload tool. It became a lesson in what happens when real users hit your system at scale.

### Schema Design for Medical Data

Medical data is sensitive. Every prescription upload needed audit trails, access control, and soft deletes. MongoDB's flexible schema is a double-edged sword here.

\`\`\`js
const prescriptionSchema = new Schema({
  patientId: { type: ObjectId, ref: 'User', required: true },
  fileUrl: { type: String, required: true },
  status: { type: String, enum: ['pending', 'processing', 'quoted', 'fulfilled'] },
  auditLog: [{ action: String, by: ObjectId, at: Date }],
  deletedAt: { type: Date, default: null }, // soft delete
}, { timestamps: true });
\`\`\`

### Queue Patterns for Quotation Flows

The biggest performance bottleneck was synchronous pharmacy matching. Every prescription triggered N pharmacy API calls — blocking the response for 8+ seconds.

**The fix:** Bull queue with Redis. Upload returns instantly, processing happens async, client polls for status.

- Upload endpoint → pushes job to queue → returns jobId
- Worker → processes matching → updates DB
- Client → polls \`/api/quote/:jobId/status\` every 2s

### Results

Turnaround dropped from **8.2 seconds** to **under 1.5 seconds** perceived by users. Queue throughput: 200+ prescriptions/minute on a single worker.
    `,
  },
  {
    title: "From Figma to Production Without the Pain",
    excerpt:
      "My pipeline for translating high-fidelity prototypes into shipped UIs — design tokens, component contracts, and automation that pays back weekly.",
    tag: "Design · UX",
    accent: "#a259ff",
    date: "Apr 14, 2025",
    read: "5 min",
    cover: "/Edu.png",
    content: `
## From Figma to Production Without the Pain

The gap between a Figma mockup and a shipped UI costs projects weeks. Here's the pipeline I refined across five production projects.

### Design Tokens First

Before writing a single component, export your design tokens from Figma as CSS variables. Colors, spacing, radii, shadows — everything.

\`\`\`css
:root {
  --color-accent: #00f5ff;
  --color-surface: rgba(255,255,255,0.05);
  --radius-card: 1.5rem;
  --shadow-glow: 0 0 30px rgba(0,245,255,0.3);
}
\`\`\`

### Component Contracts

Every component gets a written contract before code: what props it accepts, what states it has, what it emits. This prevents the "I'll just hardcode this for now" trap.

### The Automation That Pays Back

- **Figma → GitHub** via tokens-studio: design changes auto-PR your token file
- **Storybook** for visual regression — catch UI breaks before they ship
- **Chromatic** for screenshot diffs on every PR

### The Result

On my last three projects, the Figma-to-shipped timeline dropped from 3 weeks to under 6 days. The investment in tooling pays back on week two.
    `,
  },
  {
    title: "Why I Built a 3D Portfolio (and What I Learned)",
    excerpt:
      "React Three Fiber, Lenis smooth scroll, custom cursors and the small details that make a portfolio feel premium without killing performance.",
    tag: "Three.js · Web",
    accent: "#00ff88",
    date: "Mar 29, 2025",
    read: "7 min",
    cover: "/3D.png",
    content: `
## Why I Built a 3D Portfolio (and What I Learned)

Every developer has a portfolio. I wanted mine to feel like a product, not a resume. That decision led me deep into React Three Fiber, shader math, and performance debugging.

### React Three Fiber — The Right Abstraction

Three.js raw is powerful but verbose. R3F brings React's component model to 3D, which means I can colocate 3D logic with UI logic.

\`\`\`jsx
<Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
  <ambientLight intensity={0.5} />
  <FloatingParticles count={200} />
  <OrbitControls enableZoom={false} autoRotate />
</Canvas>
\`\`\`

### Lenis Smooth Scroll

Native scroll is choppy on most displays. Lenis gives you butter-smooth scrolling with one config:

\`\`\`js
const lenis = new Lenis({ duration: 1.2, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
\`\`\`

### Performance — The Real Battle

3D + animations + scroll effects = frame drops on mid-range hardware. My fixes:

- **Suspend 3D components** — don't block initial paint
- **Reduce particle count** on mobile via \`useMediaQuery\`
- **Dispose geometries** on unmount — memory leaks kill return visits
- **Lighthouse score: 94** after optimization

### The Details That Matter Most

Custom cursor, magnetic buttons, page loader with progress — none of these are "necessary" but together they signal craft. Users notice.
    `,
  },
];
