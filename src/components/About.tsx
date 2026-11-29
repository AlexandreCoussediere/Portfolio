function About() {
  return (
    <section
      id="about"
      className="bg-slate-900 px-8 md:px-20 py-24 text-center"
    >
      <h2 className="text-4xl font-bold mb-8 text-indigo-900">
        À propos <span className="text-cyan-400">de moi</span>
      </h2>

      <p className="max-w-3xl mx-auto text-slate-400 leading-8">Élève en Seconde au lycée Hoche, je suis passionné par l'informatique et le développement.</p>
      <p className="max-w-3xl mx-auto text-slate-400 leading-8">Je me forme en autodidacte, notamment sur <a className="text-blue-600 hover:text-blue-800 italic underline" href="https://www.codingame.com/profile/060a6f641092b7a7b869d8dc5ab4ed8c3079347">CodinGame</a>, où je développe mes compétences
         en programmation et en algorithmique. Je réalise également des projets personnels
         afin de mettre en pratique mes connaissances et découvrir de nouvelles technologies.</p>
      <p className="max-w-3xl mx-auto text-slate-400 leading-8">
        J'ai notamment participé au <b>Hacktonlycée 2026</b>, où j'ai terminé <b>185ᵉ sur 744 
        participants avec 754 points</b>. Cette expérience m'a permis de progresser en résolution 
        de problèmes, en travail d'équipe et en développement.
      </p>
    </section>
  );
}

export default About;