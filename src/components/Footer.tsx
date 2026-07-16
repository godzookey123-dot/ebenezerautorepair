export function Footer() {
  return (
    <footer className="bg-[#0f0f14] px-6 py-14 sm:py-16">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center text-center">
          <p className="text-lg font-bold tracking-tight text-white">
            Ebenezer Auto Repair
          </p>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-gray-400">
            Honest, skilled auto repair — family-run in Port Chester, NY.
          </p>
          <a
            href="tel:+19145657229"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-semibold text-[#0f0f14] shadow-lg shadow-amber-500/25 transition-all duration-300 hover:bg-amber-400 hover:shadow-amber-500/40 active:scale-95"
          >
            <PhoneIcon className="h-4 w-4" />
            (914) 565-7229
          </a>
          <div className="mt-10 border-t border-white/10 pt-8">
            <p className="text-sm text-gray-600">
              &copy; 2026 Ebenezer Auto Repair. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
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
