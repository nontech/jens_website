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
    </div>
  );
}
