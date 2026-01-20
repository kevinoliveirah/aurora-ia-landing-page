const technologies = [
  {
    name: "Next.js",
    description: "Framework React para produção",
    logo: (
      <svg viewBox="0 0 180 180" fill="none" className="w-10 h-10">
        <mask
          id="mask0"
          style={{ maskType: "alpha" }}
          maskUnits="userSpaceOnUse"
          x="0"
          y="0"
          width="180"
          height="180"
        >
          <circle cx="90" cy="90" r="90" fill="currentColor" />
        </mask>
        <g mask="url(#mask0)">
          <circle cx="90" cy="90" r="90" fill="currentColor" />
          <path
            d="M149.508 157.52L69.142 54H54V125.97H66.1136V69.3836L139.999 164.845C143.333 162.614 146.509 160.165 149.508 157.52Z"
            fill="url(#paint0)"
          />
          <rect
            x="115"
            y="54"
            width="12"
            height="72"
            fill="url(#paint1)"
          />
        </g>
        <defs>
          <linearGradient
            id="paint0"
            x1="109"
            y1="116.5"
            x2="144.5"
            y2="160.5"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="var(--background)" />
            <stop offset="1" stopColor="var(--background)" stopOpacity="0" />
          </linearGradient>
          <linearGradient
            id="paint1"
            x1="121"
            y1="54"
            x2="120.799"
            y2="106.875"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="var(--background)" />
            <stop offset="1" stopColor="var(--background)" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    ),
  },
  {
    name: "TypeScript",
    description: "JavaScript com tipagem estática",
    logo: (
      <svg viewBox="0 0 128 128" className="w-10 h-10">
        <path fill="#3178c6" d="M2 63.91v62.5h125v-125H2zm100.73-5a15.56 15.56 0 017.82 4.5 20.58 20.58 0 013 4c0 .16-5.4 3.81-8.69 5.85-.12.08-.6-.44-1.13-1.23a7.09 7.09 0 00-5.87-3.53c-3.79-.26-6.23 1.73-6.21 5a4.58 4.58 0 00.54 2.34c.83 1.73 2.38 2.76 7.24 4.86 8.95 3.85 12.78 6.39 15.16 10 2.66 4 3.25 10.46 1.45 15.24-2 5.2-6.9 8.73-13.83 9.9a38.32 38.32 0 01-9.52-.1A23 23 0 0180 109.19c-1.15-1.27-3.39-4.58-3.25-4.82a9.34 9.34 0 011.15-.73L82.5 101l3.59-2.08.75 1.11a16.78 16.78 0 004.74 4.54c4 2.1 9.46 1.81 12.16-.62a5.43 5.43 0 00.69-6.92c-1-1.39-3-2.56-8.59-5-6.45-2.78-9.23-4.5-11.77-7.24a16.48 16.48 0 01-3.43-6.25 25 25 0 01-.22-8c1.33-6.23 6-10.58 12.82-11.87a31.66 31.66 0 019.49.26zm-29.34 5.24v5.12H57.16v46.23H45.65V69.26H29.38v-5a49.19 49.19 0 01.14-5.16c.06-.08 10-.12 22-.1h21.81z"/>
      </svg>
    ),
  },
  {
    name: "Prisma",
    description: "ORM moderno para Node.js",
    logo: (
      <svg viewBox="0 0 159 194" className="w-10 h-10">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M2.39 116.257c-4.3-8.296-2.212-18.312 5.123-24.576L95.088 4.534c6.95-5.936 16.665-5.312 22.92 1.472l49.848 54.095c6.126 6.651 5.948 17.27-.392 23.7L83.2 167.633c-3.56 3.616-8.27 5.544-13.122 5.544a14.3 14.3 0 01-3.68-.486L24.79 162.03c-8.052-2.122-14.28-8.618-15.817-16.79z"
          fill="currentColor"
        />
        <path
          d="M96.19 16.772a6.5 6.5 0 00-9.49 1.202l-49.35 56.95a6.5 6.5 0 001.008 8.942l73.52 59.26a6.5 6.5 0 0010.44-4.04l10.24-107.74a6.5 6.5 0 00-7.97-7.14l-28.4 7.57z"
          fill="var(--background)"
        />
      </svg>
    ),
  },
  {
    name: "PostgreSQL",
    description: "Banco de dados relacional",
    logo: (
      <svg viewBox="0 0 128 128" className="w-10 h-10">
        <path d="M93.809 92.112c.785-6.533.55-7.492 5.416-6.433l1.235.108c3.742.17 8.637-.602 11.513-1.938 6.191-2.873 9.861-7.668 3.758-6.409-13.924 2.873-14.881-1.842-14.881-1.842 14.703-21.815 20.849-49.508 15.543-56.287-14.47-18.489-39.517-9.746-39.936-9.52l-.134.025c-2.751-.571-5.83-.912-9.289-.968-6.301-.104-11.082 1.652-14.709 4.402 0 0-44.683-18.409-42.604 23.151.442 8.841 12.672 66.898 27.26 49.362 5.332-6.412 10.484-11.834 10.484-11.834 2.558 1.699 5.622 2.567 8.834 2.255l.249-.212c-.078.796-.044 1.575.099 2.497-3.757 4.199-2.653 4.936-10.166 6.482-7.602 1.566-3.136 4.355-.221 5.084 3.535.884 11.712 2.136 17.238-5.598l-.22.882c1.474 1.18 1.375 8.477 1.583 13.69.208 5.214.558 10.079 1.621 12.948 1.063 2.868 2.317 10.256 12.191 8.14 8.252-1.764 14.561-4.309 15.136-27.985" fill="#336791"/>
        <path d="M66.509 129.502c-.978-4.131.064-8.463-.191-12.667-.263-4.398-.522-7.371-1.009-10.015-.487-2.646-1.143-4.724-3.086-5.898l-1.078-.556c-.896-.35-1.881-.573-2.947-.678-2.334-.226-5.146.104-8.502.895 0 0-16.116 3.592-17.218-10.754-.983-12.845 6.303-51.903 1.009-60.685l-.099-.145c-1.056-1.71-2.531-3.196-4.42-4.318l-.105-.058c-5.847-3.474-15.676-3.056-27.033 2.685L.571 28.31c1.151-24.656 27.142-21.142 34.291-17.858l.144.087c3.337-2.527 7.57-4.058 13.116-4.116 2.982-.033 5.756.25 8.356.847l.151-.051c3.774-1.63 7.77-2.563 11.796-2.563 4.063 0 7.97.94 11.74 2.63l.119.04c3.036-.689 6.232-1.14 9.609-1.14 5.56 0 10.423 1.195 14.436 3.437l.099.059c5.807 3.383 9.646 8.797 11.543 15.86l.099.344c1.759 6.768 1.518 14.598-.649 23.148 0 0 1.075 4.007.178 9.583-.896 5.573-3.087 8.86-3.087 8.86l.095.124c3.377 4.591 5.158 10.086 5.158 10.086l.048.148c2.149 7.088.65 12.035-2.14 15.658l-.038.048-1.075 1.3c-2.149 2.558-5.058 4.595-8.576 5.955l-.12.041c-4.149 1.521-8.726 2.05-13.24 1.691-2.334-.182-4.6-.562-6.717-1.16l-.085.052c-.894 6.58-.77 13.125-1.33 19.56-.522 6.003-1.267 10.775-2.649 14.323-1.38 3.548-3.244 6.103-5.942 7.692-2.7 1.59-6.05 2.388-10.05 2.388-1.91 0-3.907-.194-5.96-.592l-.124-.024c-4.578-.908-7.875-2.59-10.07-4.841" fill="none" stroke="#336791" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    name: "AWS",
    description: "Infraestrutura em nuvem",
    logo: (
      <svg viewBox="0 0 128 128" className="w-10 h-10">
        <path fill="#F7A80D" d="M38.089 77.466l-11.4 4.896 10.559 4.514 12.241-4.514-11.4-4.896zm-17.138 6.12l-.382 22.034 16.679 7.345V90.089l-16.297-6.503zm34.276 0l-15.073 5.739V110.9l15.073-6.121V83.586zm17.979-68.551L61.73 19.931l10.635 4.515 12.241-4.515-11.4-4.896zm-28.615 6.12l-.382 22.034 16.679 7.345V27.658l-16.297-6.503zm34.275 0l-15.149 5.739v21.575l15.149-6.121V21.155z"/>
        <path fill="#F7A80D" d="M73.206 77.466l-11.399 4.896 10.558 4.514 12.241-4.514-11.4-4.896zm-17.137 6.12l-.383 22.034 16.679 7.345V90.089l-16.296-6.503zm34.275 0L75.27 89.325V110.9l15.074-6.121V83.586z"/>
        <path fill="#F7A80D" d="M38.089 44.695l-11.4 4.897 10.559 4.514 12.241-4.514-11.4-4.897zm-17.138 6.12l-.382 22.034 16.679 7.344V57.318l-16.297-6.503zm34.276 0l-15.073 5.738V78.13l15.073-6.122V50.815z"/>
      </svg>
    ),
  },
  {
    name: "Gemini AI",
    description: "IA generativa do Google",
    logo: (
      <svg viewBox="0 0 28 28" className="w-10 h-10">
        <path
          d="M14 28C14 26.0633 13.6267 24.2433 12.88 22.54C12.1567 20.8367 11.165 19.355 9.905 18.095C8.645 16.835 7.16333 15.8433 5.46 15.12C3.75667 14.3733 1.93667 14 0 14C1.93667 14 3.75667 13.6383 5.46 12.915C7.16333 12.1683 8.645 11.165 9.905 9.905C11.165 8.645 12.1567 7.16333 12.88 5.46C13.6267 3.75667 14 1.93667 14 0C14 1.93667 14.3617 3.75667 15.085 5.46C15.8317 7.16333 16.835 8.645 18.095 9.905C19.355 11.165 20.8367 12.1683 22.54 12.915C24.2433 13.6383 26.0633 14 28 14C26.0633 14 24.2433 14.3733 22.54 15.12C20.8367 15.8433 19.355 16.835 18.095 18.095C16.835 19.355 15.8317 20.8367 15.085 22.54C14.3617 24.2433 14 26.0633 14 28Z"
          fill="url(#gemini-gradient)"
        />
        <defs>
          <linearGradient
            id="gemini-gradient"
            x1="0"
            y1="14"
            x2="28"
            y2="14"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#4285F4" />
            <stop offset="0.5" stopColor="#9B72CB" />
            <stop offset="1" stopColor="#D96570" />
          </linearGradient>
        </defs>
      </svg>
    ),
  },
];

export function Technologies() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-accent text-sm font-medium mb-3 uppercase tracking-wider">
            Tecnologias
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-balance">
            Stack moderna e profissional
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            As mesmas tecnologias utilizadas pelas maiores empresas de tecnologia do mundo.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {technologies.map((tech, index) => (
            <div
              key={index}
              className="p-6 rounded-xl bg-card border border-border hover:border-accent/50 transition-all hover:shadow-lg hover:shadow-accent/5 flex flex-col items-center text-center group"
            >
              <div className="mb-4 group-hover:scale-110 transition-transform">
                {tech.logo}
              </div>
              <h3 className="font-semibold mb-1">{tech.name}</h3>
              <p className="text-xs text-muted-foreground">{tech.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
