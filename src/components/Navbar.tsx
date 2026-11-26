function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 md:px-20 py-6 bg-slate-900/80">
          <h1 className="text-2xl font-bold text-cyan-400">
            Mon Portfolio
          </h1>

          <ul className="hidden md:flex gap-8 text-slate-300">
            <li><a href="#home" className="hover:text-cyan-400">Accueil</a></li>
            <li><a href="#about" className="hover:text-cyan-400">À propos</a></li>
            <li><a href="#skills" className="hover:text-cyan-400">Compétences</a></li>
            <li><a href="#projects" className="hover:text-cyan-400">Projets</a></li>
            <li><a href="#contact" className="hover:text-cyan-400">Contact</a></li>
          </ul>

          <a
            href="#contact"
            className="hidden md:block bg-cyan-400 text-slate-950 px-5 py-2 rounded-lg font-semibold hover:bg-cyan-300 transition"
          >
            Me contacter
          </a>
    </nav>
  )}
  export default Navbar;