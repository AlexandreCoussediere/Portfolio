function Contact() {
    return(
        <section id="contact" className="px-8 md:px-20 py-24">
          <h2 className="text-4xl font-bold text-center mb-6 text-indigo-900">
            Me <span className="text-cyan-400">contacter</span>
          </h2>

          <p className="text-slate-400 text-center mb-12">
            Un projet en tête ? Parlons-en !
          </p>

          <form className="max-w-xl mx-auto flex flex-col gap-5">
            <input
              type="text"
              placeholder="Ton nom"
              className="bg-slate-900 border border-slate-700 rounded-lg p-4 outline-none focus:border-cyan-400 text-white"
            />

            <input
              type="email"
              placeholder="Ton email"
              className="bg-slate-900 border border-slate-700 rounded-lg p-4 outline-none focus:border-cyan-400 text-white"
            />

            <textarea
              placeholder="Ton message"
              rows={5}
              className="bg-slate-900 border border-slate-700 rounded-lg p-4 outline-none focus:border-cyan-400 resize-none text-white"
            ></textarea>

            <button
              type="submit"
              className="bg-cyan-400 text-slate-950 py-4 rounded-lg font-bold hover:bg-cyan-300 transition"
            >
              Envoyer le message
            </button>
          </form>
        </section>
    )
}
export default Contact;