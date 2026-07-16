import { useState, type FormEvent } from "react";
import { ScrollReveal } from "./ScrollReveal";

const hours = [
  { day: "Monday", hours: "8 AM – 5 PM" },
  { day: "Tuesday", hours: "8 AM – 5 PM" },
  { day: "Wednesday", hours: "8 AM – 5 PM" },
  { day: "Thursday", hours: "8 AM – 5 PM" },
  { day: "Friday", hours: "8 AM – 8 PM" },
  { day: "Saturday", hours: "8 AM – 2 PM" },
  { day: "Sunday", hours: "8 AM – 2 PM" },
];

export function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section className="bg-white px-6 py-24 sm:py-32" id="contact">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <p className="text-sm font-semibold uppercase tracking-widest text-amber-600">
            Get In Touch
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Contact &amp; Hours
          </h2>
          <p className="mt-4 max-w-lg text-lg leading-relaxed text-gray-500">
            Ready to bring your car in? Give us a call or stop by.
          </p>
        </ScrollReveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-5">
          {/* Left: contact info + hours */}
          <div className="lg:col-span-2">
            <ScrollReveal>
              {/* Phone */}
              <div className="mb-8">
                <p className="text-sm font-medium text-gray-400">Phone</p>
                <a
                  href="tel:+19145657229"
                  className="mt-1 block text-2xl font-bold text-gray-900 transition-colors hover:text-amber-600 sm:text-3xl"
                >
                  (914) 565-7229
                </a>
              </div>

              {/* Email */}
              <div className="mb-8">
                <p className="text-sm font-medium text-gray-400">Email</p>
                <a
                  href="mailto:ebenezerautoshop@gmail.com"
                  className="mt-1 block text-lg font-medium text-gray-900 transition-colors hover:text-amber-600"
                >
                  ebenezerautoshop@gmail.com
                </a>
              </div>

              {/* Address */}
              <div className="mb-8">
                <p className="text-sm font-medium text-gray-400">Address</p>
                <a
                  href="https://maps.google.com/?q=29+Traverse+Ave+Port+Chester+NY+10573"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block text-lg font-medium text-gray-900 transition-colors hover:text-amber-600"
                >
                  29 Traverse Ave
                  <br />
                  Port Chester, NY 10573
                </a>
              </div>

              {/* Hours */}
              <div>
                <p className="text-sm font-medium text-gray-400">
                  Business Hours
                </p>
                <div className="mt-3 overflow-hidden rounded-xl border border-gray-100">
                  <table className="w-full text-left text-sm">
                    <tbody>
                      {hours.map((row, i) => (
                        <tr
                          key={row.day}
                          className={
                            i % 2 === 0 ? "bg-gray-50/50" : "bg-white"
                          }
                        >
                          <td className="px-4 py-2.5 font-medium text-gray-700">
                            {row.day}
                          </td>
                          <td className="px-4 py-2.5 text-gray-500">
                            {row.hours}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right: form */}
          <div className="lg:col-span-3">
            <ScrollReveal delay={100}>
              <div className="rounded-2xl border border-gray-100 bg-gray-50/50 p-8 sm:p-10">
                {submitted ? (
                  <div className="flex flex-col items-center justify-center py-10 text-center">
                    <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-green-600">
                      <CheckCircleIcon className="h-7 w-7" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">
                      Thanks! We&apos;ll call you back shortly.
                    </h3>
                    <p className="mt-2 text-gray-500">
                      We typically respond within a few hours during business
                      hours.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-6 text-sm font-medium text-amber-600 transition-colors hover:text-amber-500"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <>
                    <h3 className="text-xl font-bold text-gray-900">
                      Request a Call Back
                    </h3>
                    <p className="mt-1 text-sm text-gray-500">
                      Leave your name and number — we&apos;ll call you back
                      shortly.
                    </p>
                    <form
                      onSubmit={handleSubmit}
                      className="mt-6 flex flex-col gap-4"
                    >
                      <div>
                        <label
                          htmlFor="name"
                          className="mb-1.5 block text-sm font-medium text-gray-700"
                        >
                          Name
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          required
                          placeholder="Your name"
                          className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 placeholder-gray-400 shadow-sm transition-colors focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400/20"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="phone"
                          className="mb-1.5 block text-sm font-medium text-gray-700"
                        >
                          Phone
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          required
                          placeholder="(555) 123-4567"
                          className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 placeholder-gray-400 shadow-sm transition-colors focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400/20"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="message"
                          className="mb-1.5 block text-sm font-medium text-gray-700"
                        >
                          Message{" "}
                          <span className="text-gray-400">(optional)</span>
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          rows={3}
                          placeholder="Tell us what you need..."
                          className="w-full resize-none rounded-xl border border-gray-200 bg-white px-4 py-3 text-gray-900 placeholder-gray-400 shadow-sm transition-colors focus:border-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400/20"
                        />
                      </div>
                      <button
                        type="submit"
                        className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-amber-500/25 transition-all duration-300 hover:bg-amber-400 hover:shadow-amber-500/40 active:scale-95"
                      >
                        <SendIcon className="h-5 w-5" />
                        Send Message
                      </button>
                    </form>
                  </>
                )}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function CheckCircleIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

function SendIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
    </svg>
  );
}
