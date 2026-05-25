import { resumeData } from "../data/resume";

export default function Footer() {
  return (
    <footer className="bg-gray-950 border-t border-gray-800 py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-gray-600 text-sm">
          © {new Date().getFullYear()} {resumeData.name}. Built with Next.js & Tailwind CSS.
        </p>
        <div className="flex items-center gap-4">
          <a
            href={`mailto:${resumeData.email}`}
            className="text-gray-600 hover:text-cyan-400 transition-colors text-sm"
          >
            {resumeData.email}
          </a>
          <span className="text-gray-800">·</span>
          <a
            href={resumeData.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-cyan-400 transition-colors text-sm"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
