import { ScrollReveal } from "./ScrollReveal";

const services = [
  {
    title: "Diagnostics & Check Engine",
    description:
      "Fast, accurate computer diagnostics to pinpoint issues and get you back on the road.",
    icon: DiagnosticsIcon,
  },
  {
    title: "Brake Repair & Replacement",
    description:
      "Complete brake service — pads, rotors, calipers, and fluid. Your safety is our priority.",
    icon: BrakeIcon,
  },
  {
    title: "Engine Work & Tune-Ups",
    description:
      "From minor tune-ups to major engine repairs, we handle it all with precision.",
    icon: EngineIcon,
  },
  {
    title: "Routine Maintenance",
    description:
      "Oil changes, filters, fluids, belts — keep your car running like new with regular care.",
    icon: MaintenanceIcon,
  },
  {
    title: "A/C Service & Repair",
    description:
      "Stay cool. We diagnose and repair air conditioning systems for any make or model.",
    icon: ACIcon,
  },
  {
    title: "Transmission Service",
    description:
      "Fluid flushes, repairs, and diagnostics to keep your transmission shifting smoothly.",
    icon: TransmissionIcon,
  },
];

export function Services() {
  return (
    <section className="bg-white px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <p className="text-sm font-semibold uppercase tracking-widest text-amber-600">
            What We Do
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Complete Auto Care
          </h2>
          <p className="mt-4 max-w-lg text-lg leading-relaxed text-gray-500">
            Skilled workmanship across all makes and models. No job too big or
            too small.
          </p>
        </ScrollReveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((svc, i) => (
            <ScrollReveal key={svc.title} delay={i * 80}>
              <div className="group rounded-2xl border border-gray-100 bg-gray-50/50 p-8 transition-all duration-300 hover:border-amber-200 hover:bg-amber-50/30 hover:shadow-lg hover:shadow-amber-500/5">
                <div className="mb-5 inline-flex rounded-xl bg-amber-100 p-3 text-amber-600 transition-colors duration-300 group-hover:bg-amber-500 group-hover:text-white">
                  <svc.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">
                  {svc.title}
                </h3>
                <p className="mt-2 leading-relaxed text-gray-500">
                  {svc.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={200}>
          <p className="mt-10 text-center text-gray-400">
            Don&apos;t see your issue?{" "}
            <a
              href="tel:+19145657229"
              className="font-medium text-amber-600 underline underline-offset-2 transition-colors hover:text-amber-500"
            >
              Call us
            </a>{" "}
            — we&apos;ll give you an honest assessment.
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}

/* ---- Service Icons (inline SVG) ---- */

function DiagnosticsIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
    </svg>
  );
}

function BrakeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 2a10 10 0 100 20 10 10 0 000-20zm0 4a6 6 0 100 12 6 6 0 000-12z" />
      <circle cx="12" cy="12" r="2" fill="currentColor" />
    </svg>
  );
}

function EngineIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
    </svg>
  );
}

function MaintenanceIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}

function ACIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z" />
    </svg>
  );
}

function TransmissionIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01" />
    </svg>
  );
}
