import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'SkillVerse - AI-Powered Career Roadmap & Learning Management System',
  description: 'Accelerate your career with SkillVerse. An intelligent AI-powered LMS providing adaptive assessments, personalized learning roadmaps, interactive coding assessments, mock interviews, and RAG document assistance.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-slate-950 text-slate-100 flex flex-col antialiased`}>
        {children}
      </body>
    </html>
  );
}
