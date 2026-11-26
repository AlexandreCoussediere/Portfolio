function About() {
  return (
    <section
      id="about"
      className="bg-slate-900 px-8 md:px-20 py-24 text-center"
    >
      <h2 className="text-4xl font-bold mb-8">
        À propos <span className="text-cyan-400">de moi</span>
      </h2>

      <p className="max-w-3xl mx-auto text-slate-400 leading-8">
        Passionné par le développement web et les nouvelles
        technologies, je conçois des sites modernes et
        adaptés aux besoins des utilisateurs. J'aime apprendre,
        créer et relever de nouveaux défis.
      </p>
    </section>
  );
}

export default About;