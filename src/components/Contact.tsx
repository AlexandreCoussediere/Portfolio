
function Contact() {
    return (
        <section id="contact" className="px-8 md:px-20 py-24">
            <h2 className="text-4xl font-bold text-center mb-6 text-indigo-900">
                Me <span className="text-cyan-400">contacter</span>
            </h2>

            <p className="text-slate-400 text-center mb-12">
                Un projet en tête ? Parlons-en !
            </p>

            <div className="max-w-xl mx-auto flex flex-col items-center gap-8">

                <a
                    href="mailto:alex.coussediere@yahoo.com"
                    className="text-cyan-400 text-lg hover:text-cyan-300 transition"
                >
                    alex.coussediere@yahoo.com
                </a>

                <a
                    href="https://github.com/AlexandreCoussediere/Portfolio"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-cyan-400 text-slate-950 px-8 py-4 rounded-lg font-bold hover:bg-cyan-300 transition"
                >
                    Voir mon GitHub
                </a>

            </div>
        </section>
    );
}

export default Contact;
