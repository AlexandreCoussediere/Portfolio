
import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiReact,
  SiTypescript,
  SiNodedotjs,
  SiExpress,
  SiMysql,
  SiPython,
} from "react-icons/si";
import { FaCode } from "react-icons/fa";

function Skills() {
  const skills = [
    {
      title: "Web",
      description: "Développement frontend et backend.",
      icon: <SiReact />,
      technologies: [
        { name: "HTML", icon: SiHtml5, color: "#E34F26" },
        { name: "CSS", icon: SiCss, color: "#1572B6" },
        { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
        { name: "React", icon: SiReact, color: "#61DAFB" },
        { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
        { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
        { name: "Express.js", icon: SiExpress, color: "#FFFFFF" },
        { name: "SQL", icon: SiMysql, color: "#4479A1" },
      ],
    },
    {
      title: "Algo",
      description: "Programmation, logique et résolution de problèmes.",
      icon: <FaCode />,
      technologies: [
        { name: "Python", icon: SiPython, color: "#3776AB" },
        { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
        { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
        { name: "C", icon: FaCode, color: "#A8B9CC" },
      ],
    },
  ];

  return (
    <section
      id="skills"
      className="bg-slate-900 px-8 md:px-20 py-24"
    >
      <h2 className="text-4xl font-bold text-center mb-4">
        Mes <span className="text-cyan-400">skills</span>
      </h2>

      <p className="text-slate-400 text-center mb-14">
        Les technologies et langages que j'utilise.
      </p>

      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {skills.map((skill) => {
          const CategoryIcon = skill.icon.type;

          return (
            <div
              key={skill.title}
              className="bg-slate-950 border border-slate-800 rounded-2xl p-8 hover:border-cyan-400 transition duration-300"
            >
              <div className="flex items-center gap-4 mb-3">
                <div className="text-cyan-400 text-3xl">
                  {skill.icon}
                </div>

                <h3 className="text-2xl font-bold">
                  {skill.title}
                </h3>
              </div>

              <p className="text-slate-400 mb-8">
                {skill.description}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {skill.technologies.map((tech) => {
                  const Icon = tech.icon;

                  return (
                    <div
                      key={tech.name}
                      className="flex flex-col items-center justify-center gap-3 bg-slate-900 border border-slate-800 rounded-xl p-5 hover:border-cyan-400 hover:-translate-y-1 transition duration-300"
                    >
                      <Icon
                        size={34}
                        style={{ color: tech.color }}
                      />

                      <span className="text-sm font-medium text-slate-300">
                        {tech.name}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Skills;
