import { ArrowUpRight, Github, Instagram, Mail, Sparkles } from 'lucide-react';

const projects = [
  {
    title: 'Atelier Sonore',
    description:
      'Une expérience web immersive qui transforme les mouvements de la souris en ambiance sonore cinématographique.',
    stack: ['React', 'Web Audio API', 'GSAP'],
  },
  {
    title: 'Mood Atlas',
    description:
      'Carte visuelle des émotions quotidiennes avec tracking d’humeur, visualisations colorées et insights hebdomadaires.',
    stack: ['TypeScript', 'D3.js', 'Firebase'],
  },
  {
    title: 'Nocturne Studio',
    description:
      'Landing page premium pour un studio créatif, pensée pour raconter une histoire en scrolling narratif.',
    stack: ['Vite', 'Tailwind', 'Framer Motion'],
  },
];

const skills = [
  'UI/UX Design',
  'React & TypeScript',
  'Motion Design Web',
  'Brand Storytelling',
  'No-code prototyping',
  'Direction artistique',
];

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="pointer-events-none fixed inset-0 -z-0 overflow-hidden">
        <div className="aurora aurora-purple" />
        <div className="aurora aurora-cyan" />
        <div className="grid-overlay" />
      </div>

      <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-20 px-6 pb-16 pt-10 md:px-10">
        <header className="glass-card flex flex-col gap-8 rounded-3xl p-8 md:p-12">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-fuchsia-400/40 bg-fuchsia-400/10 px-4 py-1 text-sm text-fuchsia-200">
            <Sparkles size={16} />
            Portfolio original • Créatif digital
          </div>

          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.2em] text-slate-300">Hey, moi c’est Yassine</p>
            <h1 className="max-w-3xl text-4xl font-semibold leading-tight md:text-6xl">
              Je crée des expériences web <span className="gradient-text">belles, immersives et mémorables</span>.
            </h1>
            <p className="max-w-2xl text-base text-slate-300 md:text-lg">
              Designer-développeur basé à Casablanca. Je combine storytelling, animation et interfaces élégantes pour
              transformer des idées en projets qui marquent.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href="#projets"
              className="inline-flex items-center gap-2 rounded-full bg-fuchsia-500 px-5 py-2.5 font-medium text-white transition hover:bg-fuchsia-400"
            >
              Voir mes projets <ArrowUpRight size={16} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-slate-600 px-5 py-2.5 font-medium text-slate-100 transition hover:border-slate-400"
            >
              Me contacter
            </a>
          </div>
        </header>

        <section id="projets" className="space-y-6">
          <h2 className="text-2xl font-semibold md:text-3xl">Projets sélectionnés</h2>
          <div className="grid gap-5 md:grid-cols-3">
            {projects.map((project) => (
              <article key={project.title} className="glass-card group rounded-2xl p-6 transition hover:-translate-y-1">
                <h3 className="mb-3 text-xl font-semibold">{project.title}</h3>
                <p className="mb-4 text-slate-300">{project.description}</p>
                <ul className="flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-cyan-300/40 bg-cyan-300/10 px-3 py-1 text-xs uppercase tracking-wide text-cyan-100"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-[1.2fr_1fr]">
          <div className="glass-card rounded-2xl p-6 md:p-8">
            <h2 className="mb-4 text-2xl font-semibold">Ce que je peux faire pour toi</h2>
            <p className="mb-6 text-slate-300">
              Je t’aide à créer une présence en ligne qui sort du lot : concept visuel fort, identité cohérente,
              performance technique et animations qui servent vraiment ton message.
            </p>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span key={skill} className="rounded-full bg-slate-800/80 px-3 py-1.5 text-sm text-slate-200">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <aside id="contact" className="glass-card rounded-2xl p-6 md:p-8">
            <h2 className="mb-4 text-2xl font-semibold">On construit ton portfolio ?</h2>
            <p className="mb-6 text-slate-300">Dis-moi ton univers, je te propose une direction créative unique.</p>
            <div className="space-y-3">
              <a href="mailto:hello@studio-neo.com" className="contact-link">
                <Mail size={16} /> hello@studio-neo.com
              </a>
              <a href="https://github.com" className="contact-link">
                <Github size={16} /> github.com/studioneo
              </a>
              <a href="https://instagram.com" className="contact-link">
                <Instagram size={16} /> @studio.neo
              </a>
            </div>
          </aside>
        </section>
      </main>
    </div>
  );
}

export default App;
