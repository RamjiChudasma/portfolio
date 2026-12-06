import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans, Geist_Mono } from "next/font/google";
import { Navbar } from "@/components/navbar";
import { BackToTop } from "@/components/ui/back-to-top";
import { ThemeProvider } from "@/components/theme-provider";
import { MotionProvider, ScrollProgressBar } from "@/components/ui/motion";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-space",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ramji Chudasma — MERN Stack & AI Software Engineer",
  description:
    "MERN Stack Developer with 3 years of experience building scalable SaaS platforms, AI/LLM applications (OpenAI, LangChain, LangGraph, LangSmith, RAG), Electron desktop clients, and SEO-optimized web apps using React.js, Next.js, Node.js, TypeScript, and NestJS.",
  keywords: [
    "MERN Stack Developer",
    "Frontend Developer",
    "React.js",
    "Next.js",
    "TypeScript",
    "Node.js",
    "NestJS",
    "OpenAI API",
    "LangChain",
    "LangGraph",
    "LangSmith",
    "RAG",
    "Electron.js",
    "Technical SEO",
    "Tailwind CSS",
    "Socket.IO",
  ],
  authors: [{ name: "Ramji Chudasma" }],
  openGraph: {
    type: "website",
    title: "Ramji Chudasma — MERN Stack & AI Software Engineer",
    description:
      "MERN Stack Developer building scalable SaaS platforms, AI assistants, and high-performance web applications.",
    siteName: "Ramji Chudasma",
  },
};

const themeInitScript = `
  (function() {
    try {
      var t = localStorage.getItem('portfolio-theme');
      var resolved = (t === 'light' || t === 'dark') ? t : 'dark';
      document.documentElement.setAttribute('data-theme', resolved);
      document.documentElement.classList.toggle('dark', resolved === 'dark');
    } catch (e) {}
  })();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${plusJakarta.variable} ${geistMono.variable} h-full antialiased overflow-x-clip`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col bg-bg-primary text-text-primary font-sans overflow-x-clip w-full">
        <ThemeProvider>
          <MotionProvider>
            <ScrollProgressBar />

            {/* Background grid — spans full page */}
            <div className="fixed inset-0 bg-grid bg-grid-fade pointer-events-none z-0" />

            {/* Noise texture — spans full page */}
            <div className="fixed inset-0 bg-noise pointer-events-none z-0" />

            {/* Top accent glow */}
            <div className="accent-glow" />

            {/* Navbar */}
            <Navbar />

            {/* Page content */}
            <main className="relative z-10 flex-1">{children}</main>

            {/* Back to top */}
            <BackToTop />
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
