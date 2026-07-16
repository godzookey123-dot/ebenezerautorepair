export function Hero() {
  return (
    <section className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-[#0f0f14] px-6 py-24 text-center text-white">
      {/* Animated gradient background */}
      <div className="pointer-events-none absolute inset-0 opacity-30">
        <div
          className="absolute -top-1/2 left-1/2 h-[800px] w-[800px] -translate-x-1/2 animate-[pulse_8s_ease-in-out_infinite] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(245,158,11,0.25) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute -bottom-1/3 -left-1/4 h-[600px] w-[600px] animate-[pulse_10s_ease-in-out_infinite_1s] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(217,119,6,0.15) 0%, transparent 70%)",
          }}
        />
        <div
          className="absolute -right-1/4 top-1/4 h-[500px] w-[500px] animate-[pulse_9s_ease-in-out_infinite_2s] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(245,158,11,0.12) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Badge */}
      <div className="relative mb-8 animate-[fadeInUp_0.6s_ease-out] rounded-full border border-amber-500/30 bg-amber-500/10 px-5 py-2 text-sm font-medium tracking-wide text-amber-400 backdrop-blur-sm">
        5.0 ★★★★★ &middot; 3 Google Reviews
      </div>

      {/* Headline */}
      <h1 className="relative max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
        <span className="animate-[fadeInUp_0.6s_ease-out_0.1s_both] block">
          Honest Auto Repair.
        </span>
        <span className="animate-[fadeInUp_0.6s_ease-out_0.2s_both] block">
          Fair Pricing.
        </span>
        <span className="animate-[fadeInUp_0.6s_ease-out_0.3s_both] block text-amber-400">
          Fast Work.
        </span>
      </h1>

      {/* Subheadline */}
      <p className="relative mt-6 max-w-xl animate-[fadeInUp_0.6s_ease-out_0.4s_both] text-lg leading-relaxed text-gray-300 sm:text-xl">
        A family-run shop in Port Chester, NY — professional auto repair from a
        mechanic you can trust, without dealership prices.
      </p>

      {/* CTAs */}
      <div className="relative mt-10 flex animate-[fadeInUp_0.6s_ease-out_0.5s_both] flex-col gap-4 sm:flex-row">
        <a
          href="tel:+19145657229"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-8 py-4 text-lg font-semibold text-[#0f0f14] shadow-lg shadow-amber-500/25 transition-all duration-300 hover:bg-amber-400 hover:shadow-amber-500/40 active:scale-95"
        >
          <PhoneIcon className="h-5 w-5" />
          Call Now: (914) 565-7229
        </a>
        <a
          href="https://maps.google.com/?q=29+Traverse+Ave+Port+Chester+NY+10573"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-8 py-4 text-lg font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:border-white/30 hover:bg-white/10 active:scale-95"
        >
          <MapPinIcon className="h-5 w-5" />
          Get Directions
        </a>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 animate-bounce">
        <ChevronDownIcon className="h-6 w-6 text-amber-400/60" />
      </div>
    </section>
  );
}

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
      />
    </svg>
  );
}

function MapPinIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
      />
    </svg>
  );
}

function ChevronDownIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M19 9l-7 7-7-7"
      />
    </svg>
  );
}
