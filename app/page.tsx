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
            <a href="#services" className="text-sm font-medium text-gray-700 hover:text-gray-900">
              Services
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
    </div>
  );
}
