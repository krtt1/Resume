import { resumeData } from "../data/resume";

const skillCategories = [
  {
    label: "Frontend",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    color: "cyan",
    items: resumeData.skills.frontend,
  },
  {
    label: "Backend & Testing",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2" />
      </svg>
    ),
    color: "blue",
    items: resumeData.skills.backendAndTesting,
  },
  {
    label: "Database & Tools",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
      </svg>
    ),
    color: "violet",
    items: resumeData.skills.databaseAndTools,
  },
  {
    label: "Languages",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
      </svg>
    ),
    color: "emerald",
    items: resumeData.skills.languages,
  },
];

const colorMap: Record<string, string> = {
  cyan: "border-cyan-500/30 bg-cyan-500/5 text-cyan-400",
  blue: "border-blue-500/30 bg-blue-500/5 text-blue-400",
  violet: "border-violet-500/30 bg-violet-500/5 text-violet-400",
  emerald: "border-emerald-500/30 bg-emerald-500/5 text-emerald-400",
};

const iconColorMap: Record<string, string> = {
  cyan: "text-cyan-400 bg-cyan-500/10",
  blue: "text-blue-400 bg-blue-500/10",
  violet: "text-violet-400 bg-violet-500/10",
  emerald: "text-emerald-400 bg-emerald-500/10",
};

const badgeColorMap: Record<string, string> = {
  cyan: "bg-cyan-500/10 text-cyan-300 border border-cyan-500/20",
  blue: "bg-blue-500/10 text-blue-300 border border-blue-500/20",
  violet: "bg-violet-500/10 text-violet-300 border border-violet-500/20",
  emerald: "bg-emerald-500/10 text-emerald-300 border border-emerald-500/20",
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-gray-900">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-cyan-400 text-sm font-medium uppercase tracking-widest mb-3">
            What I work with
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white">Core Competencies</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((cat) => (
            <div
              key={cat.label}
              className={`rounded-xl border p-6 ${colorMap[cat.color]}`}
            >
              <div className="flex items-center gap-3 mb-5">
                <div className={`p-2 rounded-lg ${iconColorMap[cat.color]}`}>
                  {cat.icon}
                </div>
                <h3 className="font-semibold text-white text-lg">{cat.label}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.items.map((item) => (
                  <span
                    key={item}
                    className={`px-3 py-1 rounded-full text-sm font-medium ${badgeColorMap[cat.color]}`}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
