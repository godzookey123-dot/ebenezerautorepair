import { ScrollReveal } from "./ScrollReveal";

export function About() {
  return (
    <section className="bg-white px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          {/* Left: text */}
          <ScrollReveal>
            <p className="text-sm font-semibold uppercase tracking-widest text-amber-600">
              About Us
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Meet Mr. Augusto
            </h2>
            <p className="mt-5 max-w-lg leading-relaxed text-gray-500">
              Ebenezer Auto Repair is a family-run shop rooted in the Port
              Chester community. Led by Mr. Augusto — a skilled, honest
              professional with years of hands-on experience — we treat every
              vehicle like it&apos;s our own.
            </p>
            <p className="mt-4 max-w-lg leading-relaxed text-gray-500">
              We&apos;re bilingual (English &amp; Spanish) and proud to serve
              neighbors across Westchester County. You get dealership-quality
              workmanship — diagnostics, brakes, engine repair, and more —
              without the dealership price tag. No upselling. No surprises. Just
              honest work.
            </p>

            {/* Trust points */}
            <div className="mt-8 flex flex-wrap gap-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-4 py-2 text-sm font-medium text-gray-600">
                <CheckIcon className="h-4 w-4 text-amber-500" />
                Family-Owned
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-4 py-2 text-sm font-medium text-gray-600">
                <CheckIcon className="h-4 w-4 text-amber-500" />
                Bilingual
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-4 py-2 text-sm font-medium text-gray-600">
                <CheckIcon className="h-4 w-4 text-amber-500" />
                Fair Pricing
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-4 py-2 text-sm font-medium text-gray-600">
                <CheckIcon className="h-4 w-4 text-amber-500" />
                Skilled &amp; Certified
              </span>
            </div>
          </ScrollReveal>

          {/* Right: location card */}
          <ScrollReveal delay={150}>
            <div className="overflow-hidden rounded-2xl border border-gray-100 bg-gray-50/50 shadow-lg shadow-gray-200/50">
              <div className="bg-amber-500 p-6 text-white">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20">
                    <MapPinIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white/80">
                      Visit Us
                    </p>
                    <p className="font-semibold">29 Traverse Ave</p>
                    <p className="text-sm text-white/90">
                      Port Chester, NY 10573
                    </p>
                  </div>
                </div>
              </div>
              <div className="p-6">
                <p className="leading-relaxed text-gray-500">
                  Conveniently located in the heart of Port Chester. We&apos;re
                  easy to reach from Rye, Harrison, and Greenwich. Plenty of
                  parking — just pull in.
                </p>
                <a
                  href="https://maps.google.com/?q=29+Traverse+Ave+Port+Chester+NY+10573"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-amber-600 transition-colors hover:text-amber-500"
                >
                  Open in Google Maps
                  <ArrowRightIcon className="h-4 w-4" />
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}

function MapPinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}

function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
    </svg>
  );
}
