function Hero() {
    return(
        <section
          id="home"
          className="min-h-[85vh] flex flex-col-reverse md:flex-row items-center justify-between px-8 md:px-20 py-16 gap-12"
        >
          <div className="max-w-xl text-center md:text-left">
            <p className="text-cyan-400 text-lg mb-3">
              Bonjour, je suis
            </p>

            <h2 className="text-5xl md:text-7xl font-bold mb-4">
              Prénom <span className="text-cyan-400">Nom</span>
            </h2>

            <h3 className="text-2xl text-slate-300 mb-6">
              Développeur Web & Designer
            </h3>

            <p className="text-slate-400 leading-relaxed mb-8">
              Je crée des expériences web modernes,
              intuitives et performantes. Passionné par
              le développement et le design.
            </p>

            <div className="flex flex-wrap justify-center md:justify-start gap-4">
              <a
                href="#projects"
                className="bg-cyan-400 text-slate-950 px-6 py-3 rounded-lg font-semibold hover:bg-cyan-300 transition"
              >
                Voir mes projets
              </a>

              <a
                href="#contact"
                className="border border-cyan-400 text-cyan-400 px-6 py-3 rounded-lg hover:bg-cyan-400 hover:text-slate-950 transition"
              >
                Me contacter
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-cyan-400 blur-3xl opacity-20 rounded-full"></div>
            <img
              src="https://placehold.co/400x400"
              alt="Photo de profil"
              className="relative w-64 h-64 md:w-96 md:h-96 object-cover rounded-full border-4 border-cyan-400 shadow-xl"
            />
          </div>
        </section>
    )
}
export default Hero;