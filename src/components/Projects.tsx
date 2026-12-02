
import {
  SiReact,
  SiTypescript,
  SiCss,
  SiTailwindcss,
  SiVite,
  SiEslint,
  SiVercel,
  SiJavascript
} from "react-icons/si";

function Projects() {
  const projects = [
    {
      title: "LexiGo",
      description: "application interactive pour enrichir son vocabulaire et améliorer son expression écrite en français.",
      technologies: [
        { name: "React", icon: SiReact, color: "#61DAFB" },
        { name: "Vite", icon: SiVite, color: "#646CFF" },
        { name: "CSS3", icon: SiCss, color: "#1572B6" },
        { name: "JavaScript", icon: SiJavascript, color: "#F0DB4F" },
        { name: "ESLint", icon: SiEslint, color: "#4B32C3" },
        { name: "Vercel", icon: SiVercel, color: "#FFFFFF" },
      ],
      image: "/images/LexiGo.png",
      lien: "https://lexigo-fr.vercel.app",
      github: "https://github.com/AlexandreCoussediere/LexiGo",
    },
    {
      title: "Costasis",
      description: "Application web d'apprentissage permettant de mémoriser des définitions et des cours grâce aux flashcards, à la méthode du masquage et au suivi de progression. Les données sont stockées localement.",
      technologies: [
        { name: "React", icon: SiReact, color: "#61DAFB" },
        { name: "Vite", icon: SiVite, color: "#646CFF" },
        { name: "Tailwindcss", icon: SiTailwindcss, color: "#38BDF8" },
        { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
        { name: "ESLint", icon: SiEslint, color: "#4B32C3" },
        { name: "Vercel", icon: SiVercel, color: "#FFFFFF" },
      ],
      image: "/images/Costasis.png",
      lien: "https://costasis.vercel.app",
      github: "https://github.com/AlexandreCoussediere/Costasis",
    },
    {
      title: "Expérience HTML/CSS",
      description: "Un site statique avec un design travaillé et identité visuelle",
      technologies: [
        { name: "React", icon: SiReact, color: "#61DAFB" },
        { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
        { name: "CSS3", icon: SiCss, color: "#1572B6" },
      ],
      image: "https://placehold.co/600x400",
    },
  ];

  return (
    <section
      id="projects"
      className="bg-slate-900 px-8 md:px-20 py-24"
    >
      <h2 className="text-4xl font-bold text-center mb-14 text-indigo-900">
        Mes <span className="text-cyan-400">projets</span>
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <div
            key={project.title}
            className="bg-slate-950 rounded-xl overflow-hidden border border-slate-800 hover:-translate-y-2 hover:border-cyan-400 transition duration-300"
          >
            {/* Logos des technologies */}
            <div className="flex items-center gap-4 px-5 py-4">
              {project.technologies.map((tech) => {
                const Icon = tech.icon;

                return (
                  <div
                    key={tech.name}
                    className="relative group flex items-center justify-center"
                    title={tech.name}
                  >
                    <Icon
                      size={28}
                      style={{ color: tech.color }}
                    />

                    {/* Nom au survol */}
                    <span className="absolute -top-9 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap pointer-events-none">
                      {tech.name}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Image */}
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-52 object-cover"
            />

            {/* Description */}
            <div className="p-6">
              <h3 className="text-2xl font-bold mb-3 text-white">
                {project.title}
              </h3>

              <p className="text-slate-400 mb-5">
                {project.description}
              </p>

              <div className="flex items-center gap-4">
                <a
                  href={project.lien}
                  className="text-cyan-400 hover:text-cyan-300 font-semibold"
                >
                  Voir le projet ↗
                </a>
                <a
                  href={project.github}
                  className="text-cyan-400 hover:text-cyan-300 font-semibold"
                >
                  Github ↗
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
