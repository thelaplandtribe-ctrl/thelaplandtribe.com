import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "The Lapland Tribe, c'est Sarah : une Française installée dans le Grand Nord qui raconte la vraie vie en Laponie, saison après saison.",
};

const socials = [
  {
    href: "https://instagram.com/thelaplandtribe",
    label: "Instagram",
    icon: "ti-brand-instagram",
  },
  {
    href: "https://tiktok.com/@thelaplandtribe",
    label: "TikTok",
    icon: "ti-brand-tiktok",
  },
  {
    href: "https://youtube.com/@thelaplandtribe",
    label: "YouTube",
    icon: "ti-brand-youtube",
  },
];

export default function AProposPage() {
  return (
    <>
      <header className="relative h-[70vh] min-h-[420px] sm:min-h-[520px] md:min-h-[600px] overflow-hidden">
        <img
          src="/images/hero-cabane.jpg"
          alt="Cabane en Laponie"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-night/35" aria-hidden="true" />
        <div className="relative z-10 h-full flex items-center justify-center px-4 sm:px-6">
          <div className="text-center">
            <span
              className="font-script text-gold text-xl sm:text-2xl block mb-3"
              style={{ textShadow: "0 2px 8px rgba(0,0,0,0.4)" }}
            >
              Rencontre
            </span>
            <h1
              className="font-display text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium leading-tight"
              style={{ textShadow: "0 2px 8px rgba(0,0,0,0.4)" }}
            >
              À propos
            </h1>
          </div>
        </div>
      </header>

      <section className="bg-cream text-ink py-16 sm:py-20 md:py-28">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 md:px-8">
          <span className="font-script text-forest text-xl sm:text-2xl block mb-3 text-center">
            Bienvenue
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-medium leading-tight text-center mb-10 sm:mb-14">
            Je m&apos;appelle Sarah
          </h2>

          <div className="space-y-6 sm:space-y-7 text-base sm:text-lg leading-relaxed font-light text-ink/85">
            <p>
              En juin 2024, on a pris une décision un peu folle : quitter la
              France pour s&apos;installer en Laponie suédoise. Mon mari, nos
              deux chiens, et moi. On a acheté notre première maison là-bas, au
              milieu des forêts et du silence, sans vraiment savoir ce qui nous
              attendait.
            </p>
            <p>
              Quelques mois après notre arrivée, j&apos;ai appris que
              j&apos;étais enceinte. Notre fille est née l&apos;été suivant,
              sous le soleil de minuit. Il ne se couchait pas, et moi non plus.
            </p>
            <p>
              En août 2025, on a refait nos valises pour traverser la frontière
              côté finlandais. On s&apos;est installés près de Rovaniemi, notre
              fille a rejoint la päiväkoti, et on a posé les bases de nos
              projets ici, dans ce grand nord qui est devenu vraiment chez nous.
            </p>
            <p>
              The Lapland Tribe est né de l&apos;envie de partager cette vie
              honnêtement. Pas seulement les aurores boréales et les paysages
              de carte postale, mais aussi le quotidien à 30°C en dessous de
              zéro, les hivers sans lumière, les étés en soleil permanent, les
              galères administratives, les bons plans qu&apos;on a mis du temps
              à trouver. Les quatre saisons de la Laponie ont chacune leur
              magie et leurs défis, et on essaie de tout montrer.
            </p>
            <p>
              Si tu rêves de grand nord, si tu veux t&apos;y installer, ou si
              tu veux juste voyager les yeux ouverts, tu es au bon endroit.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-ink text-cream py-16 sm:py-20 md:py-24">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 md:px-8 text-center">
          <span className="font-script text-gold text-xl sm:text-2xl block mb-3">
            Suivre l&apos;aventure
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-medium leading-tight mb-10 sm:mb-14">
            Retrouvez-nous
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center gap-3 py-8 px-5 border border-cream/15 hover:border-gold hover:bg-cream/5 transition-colors"
              >
                <i
                  className={`ti ${s.icon} text-4xl text-gold transition-transform group-hover:scale-110`}
                  aria-hidden="true"
                />
                <span className="font-display text-lg sm:text-xl">
                  {s.label}
                </span>
                <span className="text-sm text-cream/60 font-light">
                  @thelaplandtribe
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
