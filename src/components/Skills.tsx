function Skills() {
  return (
    <section id="skills" className="px-8 md:px-20 py-24">
          <h2 className="text-4xl font-bold text-center mb-14">
            Mes <span className="text-cyan-400">compétences</span>
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {["HTML", "CSS", "JavaScript", "React", "Tailwind CSS", "Node.js"].map(
              (skill) => (
                <div
                  key={skill}
                  className="bg-slate-900 border border-slate-800 p-8 rounded-xl text-center text-xl font-semibold hover:border-cyan-400 hover:-translate-y-2 transition duration-300"
                >
                  {skill}
                </div>
              )
            )}
          </div>
        </section>
  )}
export default Skills;