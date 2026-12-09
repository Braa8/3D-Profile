import TitleHeader from "../components/TitleHeader";
import { techStackIcons } from "../constants";
import TechIcon from "../components/Models/TechLogos/TechIcon";

const coreSkills = [
  "React",
  "Next.js",
  "JavaScript",
  "HTML5",
  "CSS3",
  "Tailwind CSS",
  "Three.js",
  "GSAP",
  "Framer Motion",
  "Git",
  "Responsive Design",
  "REST API Integration",
];

const Skills = () => {
  return (
    <section id="skills" className="section-padding flex-center">
      <div className="h-full w-full md:px-10">
        <TitleHeader
          title="Tools & Technologies"
          sub="The tools I use to build for the web"
        />

        <div className="tech-grid">
          {techStackIcons.map((icon) => (
            <div
              key={icon.name}
              className="card-border tech-card group overflow-hidden rounded-lg xl:rounded-full"
            >
              <div className="tech-card-content">
                <div className="tech-icon-wrapper">
                  <TechIcon model={icon} />
                </div>
                <div className="w-full px-5">
                  <p>{icon.name}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-12 flex max-w-4xl flex-wrap justify-center gap-3">
          {coreSkills.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-white-50 transition hover:border-blue-300/40 hover:bg-blue-300/10"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
