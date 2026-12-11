import { useLoaderData } from "react-router";
import { PageCard } from "../components/PageCard";
import { loadAboutPageData } from "../features/about/data";

export async function loader() {
  return loadAboutPageData();
}

const SKILL_TONES = [
  "bg-coral/25",
  "bg-sun/50",
  "bg-mint/35",
  "bg-sky/35",
  "bg-grape/25",
];

export default function About() {
  const { experiences, skillCategories } = useLoaderData<typeof loader>();

  return (
    <PageCard wide id="print-content">
      <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold">Experience</h1>
          <p className="mt-1 opacity-70">
            {experiences.length} roles · latest first
          </p>
        </div>
        <button onClick={() => window.print()} className="btn print:hidden">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-4 h-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="6 9 6 2 18 2 18 9" />
            <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
            <rect x="6" y="14" width="12" height="8" />
          </svg>
          Download PDF
        </button>
      </div>

      <ol className="relative ml-2 space-y-8 border-l-4 border-ink/10 pl-6 md:ml-3 md:pl-8">
        {experiences.map((exp, i) => (
          <li key={exp._id} className="relative">
            <span
              className={`absolute top-1.5 -left-[2.1rem] h-4 w-4 rounded-full ring-4 ring-white md:-left-[2.6rem] ${
                i === 0 ? "bg-coral" : "bg-ink/30"
              }`}
            />
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <h2 className="text-2xl font-bold">{exp.company}</h2>
              <span className="tag">{exp.date}</span>
            </div>
            <p className="mb-3 text-lg font-semibold opacity-80">{exp.title}</p>
            <ul className="space-y-1">
              {exp.duties?.map((duty) => (
                <li key={duty} className="flex items-start">
                  <span className="mr-2 text-coral">→</span>
                  {duty}
                </li>
              ))}
            </ul>
            {!!exp.technologies?.length && (
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {exp.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full bg-ink/10 px-2.5 py-0.5 text-xs font-semibold"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>

      <h2 className="mt-12 mb-5 text-3xl font-bold">Skills</h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {skillCategories.map((category, i) => (
          <div key={category._id} className="card-flat">
            <h3 className="mb-3 text-lg font-bold">{category.title}</h3>
            <ul className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <li
                  key={skill}
                  className={`rounded-full px-3 py-1 text-sm font-semibold ${
                    SKILL_TONES[i % SKILL_TONES.length]
                  }`}
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </PageCard>
  );
}
