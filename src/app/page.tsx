import Link from "next/link";
import Image from "next/image";

const screenshots = [
  {
    src: "/UI/home.jpg",
    alt: "EU Work Support home screen",
    title: "Explore useful guidance",
    description:
      "Start with a clean mobile dashboard that helps users find the most relevant work and visa information quickly.",
    accent: "from-sky-500/20 to-cyan-400/10",
  },
  {
    src: "/UI/search.jpg",
    alt: "EU Work Support search screen",
    title: "Search by country",
    description:
      "Help users filter and compare European destinations without feeling lost in long lists or scattered resources.",
    accent: "from-indigo-500/20 to-violet-400/10",
  },
  {
    src: "/UI/single_country.jpg",
    alt: "EU Work Support country details screen",
    title: "Read country details",
    description:
      "Show focused country guidance with practical next steps around visas, work expectations, and relocation planning.",
    accent: "from-emerald-500/20 to-teal-400/10",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-6 pb-16 pt-6 sm:px-8 lg:px-10">
        <nav className="sticky top-0 z-10 mb-10 flex items-center justify-between rounded-full border border-white/70 bg-white/85 px-5 py-4 shadow-[0_18px_50px_-30px_rgba(15,23,42,0.55)] backdrop-blur md:px-6">
          <Link href="/" className="text-sm font-semibold tracking-[0.18em] text-slate-900 uppercase">
            EU Work Support
          </Link>
          <Link
            href="/sign-up"
            className="inline-flex items-center rounded-full bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Request Access
          </Link>
        </nav>

        <section className="grid flex-1 items-center gap-16 pb-10 pt-4 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          <div className="max-w-2xl">
            <div className="mb-6 inline-flex rounded-full border border-sky-200 bg-sky-50 px-4 py-2 text-sm font-medium text-sky-700">
              Mobile-first support for work, visa, and country discovery
            </div>
            <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Explore European work opportunities with practical guidance in one app.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">
              EU Work Support is a mobile-first application that helps users explore European work, visa, and country guidance. The app keeps key details easy to browse, compare, and revisit before users make a relocation decision.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/sign-up"
                className="inline-flex items-center justify-center rounded-full bg-slate-950 px-6 py-3 text-base font-semibold text-white transition hover:bg-slate-800"
              >
                Request Access
              </Link>
              <a
                href="#screenshots"
                className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-3 text-base font-semibold text-slate-700 transition hover:border-slate-300 hover:text-slate-950"
              >
                View Screens
              </a>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
                <p className="text-sm font-semibold text-slate-950">Country guidance</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Browse country-specific pages that turn scattered information into a clearer next step.
                </p>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
                <p className="text-sm font-semibold text-slate-950">Visa support</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Keep visa and work-entry guidance in a mobile layout that feels easier to scan.
                </p>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
                <p className="text-sm font-semibold text-slate-950">Save and revisit</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Help users return to promising countries and planning details without starting over.
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-x-8 top-10 h-64 rounded-full bg-gradient-to-r from-sky-300/25 via-indigo-300/25 to-emerald-300/25 blur-3xl" />
            <div className="relative grid gap-5 sm:grid-cols-3 lg:gap-4">
              {screenshots.map((screenshot, index) => (
                <article
                  key={screenshot.src}
                  className={`relative overflow-hidden rounded-[2rem] border border-white/80 bg-white p-3 shadow-[0_24px_60px_-34px_rgba(15,23,42,0.6)] ${
                    index === 1 ? "sm:translate-y-8" : ""
                  }`}
                >
                  <div
                    className={`absolute inset-x-5 top-5 h-24 rounded-full bg-gradient-to-r ${screenshot.accent} blur-2xl`}
                  />
                  <div className="relative overflow-hidden rounded-[1.6rem] border border-slate-200 bg-slate-100">
                    <Image
                      src={screenshot.src}
                      alt={screenshot.alt}
                      width={1260}
                      height={2800}
                      priority={index === 1}
                      className="h-auto w-full"
                    />
                  </div>
                  <div className="relative px-2 pb-2 pt-4">
                    <h2 className="text-sm font-semibold text-slate-950">
                      {screenshot.title}
                    </h2>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {screenshot.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="screenshots"
          className="mt-8 rounded-[2rem] border border-slate-200 bg-white px-6 py-8 shadow-sm sm:px-8 lg:px-10"
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-500">
                Why it works
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">
                Designed for people who need clarity before making a move.
              </h2>
            </div>
            <p className="max-w-xl text-base leading-7 text-slate-600">
              The app experience stays focused on clear browsing, fast scanning, and practical information architecture so users can move from curiosity to action with less friction.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
