import { resumeData } from "../data/resume";

export default function Education() {
  const edu = resumeData.education;

  return (
    <section id="education" className="py-24 bg-gray-950">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-cyan-400 text-sm font-medium uppercase tracking-widest mb-3">
            Academic background
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white">Education</h2>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-xl p-8 hover:border-cyan-500/30 transition-colors duration-300">
          <div className="flex flex-col md:flex-row md:items-center gap-6">
            {/* Icon */}
            <div className="flex-shrink-0">
              <div className="w-16 h-16 bg-cyan-500/10 border border-cyan-500/20 rounded-xl flex items-center justify-center">
                <svg
                  className="w-8 h-8 text-cyan-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 14l9-5-9-5-9 5 9 5z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
                  />
                </svg>
              </div>
            </div>

            {/* Info */}
            <div className="flex-1">
              <h3 className="text-white font-bold text-xl mb-1">{edu.degree}</h3>
              <p className="text-cyan-400 font-medium text-lg mb-1">{edu.university}</p>
              <p className="text-gray-500 text-sm">{edu.location}</p>
            </div>

            {/* Stats */}
            <div className="flex gap-6 md:flex-col md:items-end">
              <div className="text-center md:text-right">
                <p className="text-gray-500 text-xs uppercase tracking-wide mb-1">Graduated</p>
                <p className="text-white font-semibold">{edu.graduated}</p>
              </div>
              <div className="text-center md:text-right">
                <p className="text-gray-500 text-xs uppercase tracking-wide mb-1">GPA</p>
                <p className="text-cyan-400 font-bold text-xl">{edu.gpa}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
