function Projects() {
  return (
    <section
      id="projects"
      className="bg-slate-900 px-8 md:px-20 py-24"
    >
      <h2 className="text-4xl font-bold text-center mb-14">
        Mes <span className="text-cyan-400">projets</span>
      </h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[
          {
            title: "Site vitrine",
            description: "Un site moderne réalisé avec React et Tailwind CSS.",
            image: "https://placehold.co/600x400",
          },
          {
            title: "Application Web",
            description: "Une application interactive et responsive.",
            image: "https://placehold.co/600x400",
          },
          {
            title: "Dashboard",
            description: "Un tableau de bord moderne et intuitif.",
            image: "https://placehold.co/600x400",
          },
        ].map((project) => (
          <div
            key={project.title}
            className="bg-slate-950 rounded-xl overflow-hidden border border-slate-800 hover:-translate-y-2 hover:border-cyan-400 transition duration-300"
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-52 object-cover"
            />
            <div className="p-6">
              <h3 className="text-2xl font-bold mb-3">
                {project.title}
              </h3>
              <p className="text-slate-400 mb-5">
                {project.description}
              </p>
              <a
                href="#contact"
                className="text-cyan-400 hover:text-cyan-300 font-semibold"
              >
                Voir le projet →
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;