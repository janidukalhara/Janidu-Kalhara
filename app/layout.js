import './globals.css';
import Providers from '@/components/Providers';

export const metadata = {
  title: "Janidu Kalhara — Software Engineer | Full-Stack Developer | AI Engineer",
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
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased bg-app text-app selection:bg-cyan-400/30 transition-colors duration-500">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
