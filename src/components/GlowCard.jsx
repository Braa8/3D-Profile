const projects = [
  {
    title: "Seen — Digital Newspaper",
    category: "Web Application",
    description:
      "An Arabic-first digital newspaper focused on a clear editorial experience and readable article layouts.",
    image: "/images/logo.png",
    path: "https://seen-newspaper.vercel.app/",
    tags: ["Next.js", "Editorial UI"],
  },
  {
    title: "Taleb Plus",
    category: "Web Platform",
    description:
      "A student-focused platform bringing useful academic services together in one place.",
    image: "/images/MainLogo.jpeg",
    path: "https://taleb-plus.vercel.app/",
    tags: ["Web App", "Product UI"],
  },
  {
    title: "DME Events",
    category: "Business Website",
    description:
      "A website for an events planning and decoration business, presenting its identity and services.",
    image: "/images/DME Logo.png",
    path: "https://danat-almuhyt-events.vercel.app",
    tags: ["Business Website", "Responsive UI"],
  },
  {
    title: "Scroll Animation",
    category: "Frontend Experiment",
    description:
      "A responsive frontend experiment built around scroll-based visual animation.",
    image: "/images/scrollimage.png",
    path: "https://braa8.github.io/Animated-project/",
    tags: ["HTML", "CSS", "JavaScript"],
  },
  {
    title: "CRUD System",
    category: "Frontend Project",
    description:
      "A lightweight interface for creating, viewing, updating, and deleting records.",
    image: "/images/crudimage.png",
    path: "https://braa8.github.io/CRUDS/",
    tags: ["HTML", "CSS", "JavaScript"],
  },
  {
    title: "CSS Animation",
    category: "Creative Experiment",
    description:
      "A small visual experiment exploring motion and animation using CSS.",
    image: "/images/flowerimage.png",
    path: "https://braa8.github.io/CSS-Animation/",
    tags: ["HTML", "CSS", "Animation"],
  },
];

const GlowCard = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
      {projects.map((project) => (
        <article
          key={project.title}
          className="group relative overflow-hidden rounded-2xl border border-white/10 bg-black-100 transition duration-300 hover:-translate-y-1 hover:border-blue-300/50"
        >
          <div className="relative h-52 overflow-hidden bg-black-200">
            <img
              src={project.image}
              alt={project.title}
              loading="lazy"
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/70 px-3 py-1 text-xs text-white-50 backdrop-blur">
              {project.category}
            </span>
          </div>

          <div className="flex min-h-56 flex-col p-5">
            <h3 className="text-xl font-semibold text-white">{project.title}</h3>
            <p className="mt-3 flex-1 leading-relaxed text-sm text-gray-300">
              {project.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-white/5 px-2.5 py-1 text-xs text-white-50"
                >
                  {tag}
                </span>
              ))}
            </div>

            <a
              href={project.path}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex w-fit items-center gap-2 text-sm font-medium text-blue-300 transition hover:text-white"
              aria-label={`Open ${project.title} in a new tab`}
            >
              View live project <span aria-hidden="true">↗</span>
            </a>
          </div>
        </article>
      ))}
    </div>
  );
};

export default GlowCard;
