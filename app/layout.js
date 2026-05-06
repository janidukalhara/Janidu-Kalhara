import './globals.css';

export const metadata = {
  title: "Janidu Kalhara — Full-Stack Developer & AI Engineer",
  description: "Premium 3D portfolio of Janidu Kalhara Perera. Full-Stack Developer specializing in MERN, AI integrations (Gemini API), and immersive web experiences.",
  keywords: ["Janidu Kalhara", "Full-Stack Developer", "AI Engineer", "React", "Next.js", "3D Portfolio", "MERN"],
  openGraph: {
    title: "Janidu Kalhara — Full-Stack Developer & AI Engineer",
    description: "Premium 3D portfolio showcasing full-stack and AI projects.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased bg-[#0a0a0a] text-white selection:bg-cyan-400/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
