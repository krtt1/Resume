import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Kittitad Srimoon — Full-Stack Developer",
  description:
    "Portfolio of Kittitad Srimoon, a Full-Stack Developer specializing in React.js, Next.js, TypeScript, and Node.js.",
  keywords: ["Full-Stack Developer", "React", "Next.js", "TypeScript", "Portfolio"],
  authors: [{ name: "Kittitad Srimoon" }],
  openGraph: {
    title: "Kittitad Srimoon — Full-Stack Developer",
    description:
      "Portfolio of Kittitad Srimoon, a Full-Stack Developer specializing in React.js, Next.js, TypeScript, and Node.js.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-gray-950 text-white antialiased`}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
