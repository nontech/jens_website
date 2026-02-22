import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#fafafa]">
      {/* Navigation Header */}
      <header className="border-b border-gray-100 bg-white">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded bg-gray-900 text-sm font-bold text-white">
              J
            </div>
            <span className="text-lg font-semibold text-gray-900">Jens M. Halvorsen</span>
          </div>
          <div className="hidden items-center gap-8 md:flex">
            <a href="#about" className="text-sm font-medium text-gray-700 hover:text-gray-900">
              About
            </a>
            <a href="#approaches" className="text-sm font-medium text-gray-700 hover:text-gray-900">
              Approaches
            </a>
            <a href="#insights" className="text-sm font-medium text-gray-700 hover:text-gray-900">
              Insights
            </a>
            <a href="#contact" className="text-sm font-medium text-gray-700 hover:text-gray-900">
              Contact
            </a>
            <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700">
              Book Consultation
            </button>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left Content */}
          <div className="flex flex-col justify-center">
            {/* Available Tag */}
            <div className="mb-6 inline-flex items-center gap-2 self-start rounded-full bg-gray-100 px-4 py-1.5">
              <div className="h-2 w-2 rounded-full bg-blue-600"></div>
              <span className="text-xs font-medium uppercase tracking-wide text-gray-600">
                Available for New Clients
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="mb-6 text-5xl font-bold leading-tight text-gray-900 lg:text-6xl">
              Navigating Complexity with{" "}
              <span className="text-blue-600">Clarity</span> &{" "}
              <span className="text-blue-600">Care</span>
            </h1>

            {/* Description */}
            <p className="mb-8 text-lg leading-relaxed text-gray-600 lg:text-xl">
              Evidence-based psychological practice for individuals and organizations seeking
              professional growth and mental resilience in a demanding world.
            </p>

            {/* CTA Buttons */}
            <div className="mb-8 flex flex-col gap-4 sm:flex-row">
              <button className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-base font-medium text-white transition-colors hover:bg-blue-700">
                <svg
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                Schedule a Session
              </button>
              <button className="flex items-center justify-center gap-2 rounded-lg border-2 border-gray-300 bg-white px-6 py-3 text-base font-medium text-gray-900 transition-colors hover:border-gray-400 hover:bg-gray-50">
                Learn More
                <svg
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>

            
          </div>

          {/* Right Image */}
          <div className="flex items-center justify-center lg:justify-end">
            <div className="relative h-[500px] w-full max-w-md overflow-hidden rounded-3xl lg:h-[600px]">
              <Image
                src="/Jens_LinkedIn_Profile_Pic.jpeg"
                alt="Jens M. Halvorsen"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Latest Insights Section */}
      <section id="insights" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <h2 className="mb-12 text-3xl font-bold text-gray-900">Latest Insights</h2>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {/* Card 1 - Mindfulness Blog */}
          <article className="overflow-hidden rounded-xl bg-white shadow-sm transition-shadow hover:shadow-md">
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&q=80"
                alt="Person meditating by water"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
            </div>
            <div className="flex flex-col gap-3 p-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wide text-teal-600">Mindfulness</span>
                <span className="text-sm text-gray-400">Oct 18</span>
              </div>
              <h3 className="text-lg font-bold leading-snug text-gray-900">
                5 Simple Mindfulness Exercises for Busy Professionals
              </h3>
              <p className="text-sm leading-relaxed text-gray-500">
                Discover practical techniques to ground yourself throughout the day without adding extra time to your schedule.
              </p>
              <a href="#" className="mt-2 self-start text-sm font-medium text-gray-900 underline-offset-4 hover:underline">
                Read More
              </a>
            </div>
          </article>

          {/* Card 2 - Career Writeup */}
          <article className="overflow-hidden rounded-xl bg-white shadow-sm transition-shadow hover:shadow-md">
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&q=80"
                alt="Professional at desk"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
            </div>
            <div className="flex flex-col gap-3 p-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wide text-teal-600">Career</span>
                <span className="text-sm text-gray-400">Sep 29</span>
              </div>
              <h3 className="text-lg font-bold leading-snug text-gray-900">
                Imposter Syndrome: Why You Feel Like a Fraud
              </h3>
              <p className="text-sm leading-relaxed text-gray-500">
                Understanding the psychological roots of imposter feelings and evidence-based strategies to move through them.
              </p>
              <a href="#" className="mt-2 self-start text-sm font-medium text-gray-900 underline-offset-4 hover:underline">
                Read More
              </a>
            </div>
          </article>

          {/* Card 3 - Podcast */}
          <article className="overflow-hidden rounded-xl bg-white shadow-sm transition-shadow hover:shadow-md">
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=600&q=80"
                alt="Podcast recording setup"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 shadow-lg">
                  <svg className="ml-1 h-6 w-6 text-gray-900" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-3 p-6">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-teal-600">
                  <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
                  </svg>
                  Podcast
                </span>
                <span className="text-sm text-gray-400">Nov 3</span>
              </div>
              <h3 className="text-lg font-bold leading-snug text-gray-900">
                Building Resilience in Uncertain Times
              </h3>
              <p className="text-sm leading-relaxed text-gray-500">
                A conversation about adaptive coping, emotional flexibility, and finding strength when the path ahead feels unclear.
              </p>
              <a href="#" className="mt-2 self-start text-sm font-medium text-gray-900 underline-offset-4 hover:underline">
                Listen Now
              </a>
            </div>
          </article>
        </div>
      </section>

      {/* Evidence-Based Approaches / Methodologies Section */}
      <section id="approaches" className="border-t border-gray-100 bg-white py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-14 text-center">
            <h2 className="text-3xl font-bold text-gray-900">Evidence-Based Approaches</h2>
            <p className="mt-4 max-w-2xl mx-auto text-gray-600">
              Drawing from well-researched, empirically supported therapies tailored to your unique needs.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {/* CBT */}
            <div className="group rounded-xl border border-gray-100 bg-[#fafafa] p-6 transition-all hover:border-teal-200 hover:bg-white hover:shadow-md">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-teal-100 text-teal-600">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900">CBT</h3>
              <p className="text-sm text-teal-600 font-medium">Cognitive Behavioral Therapy</p>
              <p className="mt-2 text-sm leading-relaxed text-gray-500">
                Restructuring unhelpful thought patterns to improve emotional and behavioral responses.
              </p>
            </div>

            {/* ACT */}
            <div className="group rounded-xl border border-gray-100 bg-[#fafafa] p-6 transition-all hover:border-teal-200 hover:bg-white hover:shadow-md">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-teal-100 text-teal-600">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0h.5a2.5 2.5 0 002.5-2.5V3.935M12 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900">ACT</h3>
              <p className="text-sm text-teal-600 font-medium">Acceptance and Commitment Therapy</p>
              <p className="mt-2 text-sm leading-relaxed text-gray-500">
                Accepting difficult experiences while committing to values-aligned action.
              </p>
            </div>

            {/* Psychodynamic */}
            <div className="group rounded-xl border border-gray-100 bg-[#fafafa] p-6 transition-all hover:border-teal-200 hover:bg-white hover:shadow-md">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-teal-100 text-teal-600">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900">Psychodynamic Therapy</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-500">
                Understanding how unconscious patterns and past relationships shape the present.
              </p>
            </div>

            {/* Solution-Focused */}
            <div className="group rounded-xl border border-gray-100 bg-[#fafafa] p-6 transition-all hover:border-teal-200 hover:bg-white hover:shadow-md">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-teal-100 text-teal-600">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900">Solution-Focused Therapy</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-500">
                Building on strengths and solutions rather than dwelling on problems.
              </p>
            </div>

            {/* Trauma Treatment */}
            <div className="group rounded-xl border border-gray-100 bg-[#fafafa] p-6 transition-all hover:border-teal-200 hover:bg-white hover:shadow-md">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-teal-100 text-teal-600">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900">Trauma Treatment</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-500">
                Safe, structured processing of difficult memories for lasting healing.
              </p>
            </div>

            {/* Self-Compassion */}
            <div className="group rounded-xl border border-gray-100 bg-[#fafafa] p-6 transition-all hover:border-teal-200 hover:bg-white hover:shadow-md">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-teal-100 text-teal-600">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.75} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900">Self-Compassion</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-500">
                Extending the same kindness to yourself that you would offer a friend.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
