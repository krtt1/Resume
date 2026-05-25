export const resumeData = {
  name: "KITTITAD SRIMOON",
  title: "Full-Stack Developer",
  location: "Chiang Mai, Thailand",
  phone: "099-2719028",
  email: "Krittitadsr@gmail.com",
  github: "github.com/krtt1",
  githubUrl: "https://github.com/krtt1",

  summary:
    "Detail-oriented Full-Stack Developer with a solid foundation in React.js, Next.js, and TypeScript, and expanding expertise in Node.js, Express.js, and ORMs. Recent Digital Business graduate with hands-on experience building high-performance HR dashboards, conducting comprehensive API testing, and performing Code Reviews. Passionate about delivering end-to-end web applications and dedicated to writing clean, maintainable code.",

  skills: {
    frontend: [
      "React.js",
      "Next.js 15",
      "TypeScript",
      "JavaScript (ES6+)",
      "Tailwind CSS",
      "SWR",
      "Recharts",
      "React Leaflet",
    ],
    backendAndTesting: [
      "Node.js",
      "Express.js",
      "Sequelize / Prisma ORM",
      "RESTful API",
      "API Testing (Postman)",
      "Code Review",
      "JWT",
      "bcrypt",
    ],
    databaseAndTools: [
      "MySQL",
      "SQL",
      "Git",
      "GitHub",
      "Docker",
      "VS Code",
      "Agile Methodology",
    ],
    languages: ["Thai (Native)", "English (Professional Reading & Writing)"],
  },

  experience: [
    {
      company: "The Office of Disease Prevention and Control Region 1",
      location: "Chiang Mai, Thailand",
      role: "Frontend Developer Intern",
      period: "Nov 2025 – Feb 2026",
      bullets: [
        "Architected and co-developed a Personnel Data Management System (DDC-1), optimizing tracking of employee work histories, competencies, and meeting schedules.",
        "Engineered a high-performance dashboard with Next.js 15, TypeScript, and Tailwind CSS, ensuring seamless cross-device UX and 100% responsiveness.",
        "Visualized complex datasets by integrating Recharts for interactive analytics and React Leaflet for geographic mapping, improving analytical efficiency.",
        "Optimized state management and data fetching by writing custom SWR hooks, reducing redundant API requests and improving UI performance.",
      ],
    },
  ],

  projects: [
    {
      name: "Personnel Data Management System (ODPC1)",
      tech: [
        "Next.js 15",
        "TypeScript",
        "Tailwind CSS",
        "SWR",
        "Recharts",
        "React Leaflet",
        "Express.js",
        "Sequelize",
        "MySQL",
      ],
      liveUrl: null,
      githubUrl: null,
      sections: [
        {
          label: "Frontend (DDC-1)",
          bullets: [
            "Built an 8-page HR dashboard with JWT role-based authentication (user/admin/superadmin) and custom SWR hooks for optimized data fetching and state management.",
            "Integrated Recharts for interactive analytics and React Leaflet for geographic mapping; achieved full mobile responsiveness with Tailwind CSS.",
          ],
        },
        {
          label: "Backend (ODPC1 API)",
          bullets: [
            "Conducted comprehensive Code Reviews for the backend team, ensuring code quality, maintainability, and adherence to RESTful architectural best practices.",
            "Executed rigorous Postman API testing across all controllers (employee, job history, competency, meeting, command) and debugged Sequelize/MySQL relational queries to guarantee consistent data flow to the Next.js frontend.",
          ],
        },
      ],
    },
    {
      name: "Vanacourt Property Management Platform",
      tech: [
        "Next.js 14",
        "TypeScript",
        "Tailwind CSS",
        "Recharts",
        "React Calendar",
      ],
      liveUrl: null,
      githubUrl: null,
      sections: [
        {
          label: "Frontend (Admin Dashboard & User Storefront)",
          bullets: [
            "Developed two separate Next.js 14 frontends — an Admin Dashboard and a User Storefront — featuring room management, repairs, payments, finance tracking, and notification systems for a property management business.",
            "Designed mobile-first UI with Tailwind CSS; integrated Recharts and React Calendar for visual analytics and booking data, and implemented QR payment flow with Server Action patterns for all form submissions.",
          ],
        },
      ],
    },
    {
      name: "Job Applicant Management System",
      tech: [
        "Next.js 16",
        "TypeScript",
        "Tailwind CSS",
        "Google Apps Script",
        "Google Sheets",
        "Vercel",
      ],
      liveUrl: "https://job-applicant-management-system.vercel.app/applicants",
      githubUrl: null,
      sections: [
        {
          label: "Full-Stack (Next.js + Google Apps Script)",
          bullets: [
            "Built a full CRUD applicant tracking system using Next.js 16 as the frontend and Google Apps Script as a serverless backend, with Google Sheets as the database — zero infrastructure cost.",
            "Implemented status flow enforcement (Applied → Interview → Passed/Rejected) with duplicate detection on both frontend and backend, plus search, filter, sort, and pagination for 10 records per page.",
            "Deployed on Vercel with environment-based GAS URL configuration; all form submissions validated for required fields, email format, and phone digit constraints.",
          ],
        },
      ],
    },
  ],

  education: {
    university: "University of Phayao",
    location: "Phayao, Thailand",
    graduated: "2026",
    gpa: "2.98",
    degree: "B.Sc. in Information and Communication Technology (Digital Business)",
  },
};
