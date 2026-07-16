import { ScrollReveal } from "./ScrollReveal";

const reviews = [
  {
    text: "Great pricing and quick work!",
    author: "Jackie",
    date: "9 months ago",
    rating: 5,
  },
  {
    text: "I highly recommend Mr. Augusto! He's a great person and a true professional.",
    author: "Angello Rodriguez",
    date: "a year ago",
    rating: 5,
    note: "Lo recomiendo mucho, el Sr. Augusto es una gran persona y un gran profesional.",
  },
  {
    text: "Excellent service, very honest and fairly priced. I bring all my cars here now.",
    author: "Juan Tovar",
    date: "a year ago",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section className="bg-[#0f0f14] px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <div className="flex flex-col items-center text-center">
            <div className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-sm font-medium text-amber-400">
              <Stars count={5} />
              <span>5.0 &middot; 3 Google Reviews</span>
            </div>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              What Our Customers Say
            </h2>
            <p className="mt-3 max-w-md text-lg text-gray-400">
              Real reviews from real people in Port Chester.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review, i) => (
            <ScrollReveal key={review.author} delay={i * 100}>
              <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-7 backdrop-blur-sm transition-all duration-300 hover:border-white/20 hover:bg-white/[0.06]">
                <div className="mb-4">
                  <Stars count={review.rating} />
                </div>
                <p className="flex-1 text-lg leading-relaxed text-gray-200">
                  &ldquo;{review.text}&rdquo;
                </p>
                {review.note && (
                  <p className="mt-2 text-sm italic leading-relaxed text-gray-500">
                    &ldquo;{review.note}&rdquo;
                  </p>
                )}
                <div className="mt-5 border-t border-white/5 pt-4">
                  <p className="font-semibold text-white">{review.author}</p>
                  <p className="text-sm text-gray-500">{review.date}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stars({ count }: { count: number }) {
  return (
    <span className="inline-flex gap-0.5 text-amber-400">
      {Array.from({ length: count }, (_, i) => (
        <svg key={i} className="h-5 w-5 fill-current" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </span>
  );
}
