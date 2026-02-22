import Image from "next/image";
import { NewsletterForm } from "./components/NewsletterForm";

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
            <a href="#treatment-areas" className="text-sm font-medium text-gray-700 hover:text-gray-900">
              Treatment Areas
            </a>
            <a href="#approaches" className="text-sm font-medium text-gray-700 hover:text-gray-900">
              Approaches
            </a>
            <a href="#insights" className="text-sm font-medium text-gray-700 hover:text-gray-900">
              Insights
            </a>
            <a href="#collaborators" className="text-sm font-medium text-gray-700 hover:text-gray-900">
              Collaborators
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

      {/* Quote Section */}
      <section className="bg-[#0A192F] py-12 lg:py-16" aria-label="Quote from Jens Marius Halvorsen">
        <div className="mx-auto max-w-3xl px-6 text-center lg:px-8">
          <span className="mx-auto mb-4 block text-6xl font-serif leading-none text-[#61DAFB] lg:text-7xl" aria-hidden>
            &ldquo;
          </span>
          <blockquote>
            <p className="text-xl font-bold leading-relaxed text-white sm:text-2xl lg:text-3xl">
              &ldquo;We don&apos;t just solve problems. We build the architecture for resilience, allowing you to navigate life&apos;s inevitable complexities with grace.&rdquo;
            </p>
          </blockquote>
          <div className="mt-6 flex items-center justify-center gap-4">
            <span className="h-px w-12 flex-shrink-0 bg-[#61DAFB]" aria-hidden />
            <cite className="text-base font-medium not-italic text-[#61DAFB] sm:text-lg">Jens Marius Halvorsen</cite>
            <span className="h-px w-12 flex-shrink-0 bg-[#61DAFB]" aria-hidden />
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

      {/* Treatment Areas Section */}
      <section id="treatment-areas" className="border-t border-gray-100 bg-white py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Treatment Areas</h2>
            <p className="mt-4 max-w-2xl mx-auto text-gray-600">
              Specialized support for the challenges that affect your daily life and well-being.
            </p>
          </div>
          <div className="space-y-8">
            {/* Depression */}
            <article className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-md transition-all duration-300 hover:shadow-xl lg:flex-row">
              <div className="relative h-64 w-full shrink-0 lg:h-auto lg:w-5/12">
                <Image
                  src="https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?w=800&q=85"
                  alt="Hope and healing"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-teal-900/20 to-transparent lg:from-transparent" aria-hidden />
              </div>
              <div className="flex flex-1 flex-col justify-center bg-gradient-to-br from-teal-800 to-teal-900 p-8 lg:p-10">
                <h3 className="text-2xl font-bold text-white lg:text-3xl">Depression</h3>
                <p className="mt-4 text-base leading-relaxed text-teal-50/95 lg:text-lg">
                  Do you find that your days feel heavy and joyless? Severe depression can make it difficult to function both at work and at home, and life can feel meaningless. We offer hope through new treatment methods that can give you back the joy of life.
                </p>
              </div>
            </article>

            {/* Anxiety - reversed layout */}
            <article className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-md transition-all duration-300 hover:shadow-xl lg:flex-row-reverse">
              <div className="relative h-64 w-full shrink-0 lg:h-auto lg:w-5/12">
                <Image
                  src="https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=800&q=85"
                  alt="Calm and peace"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
                <div className="absolute inset-0 bg-gradient-to-l from-teal-900/20 to-transparent lg:from-transparent" aria-hidden />
              </div>
              <div className="flex flex-1 flex-col justify-center bg-gradient-to-br from-teal-800 to-teal-900 p-8 lg:p-10">
                <h3 className="text-2xl font-bold text-white lg:text-3xl">Anxiety</h3>
                <p className="mt-4 text-base leading-relaxed text-teal-50/95 lg:text-lg">
                  Are you suffering from persistent anxiety, fear, or panic attacks? Anxiety disorders can prevent you from living life to the fullest. Our treatments can reduce your anxiety levels and give you back your peace and freedom.
                </p>
              </div>
            </article>

            {/* Trauma */}
            <article className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-md transition-all duration-300 hover:shadow-xl lg:flex-row">
              <div className="relative h-64 w-full shrink-0 lg:h-auto lg:w-5/12">
                <Image
                  src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&q=85"
                  alt="Healing and growth"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-teal-900/20 to-transparent lg:from-transparent" aria-hidden />
              </div>
              <div className="flex flex-1 flex-col justify-center bg-gradient-to-br from-teal-800 to-teal-900 p-8 lg:p-10">
                <h3 className="text-2xl font-bold text-white lg:text-3xl">Trauma</h3>
                <p className="mt-4 text-base leading-relaxed text-teal-50/95 lg:text-lg">
                  Have you experienced something traumatic that still affects you? PTSD can cause intrusive memories and constant alertness. We can help you reduce your symptoms and take back control of your life.
                </p>
              </div>
            </article>
          </div>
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

      {/* Collaborators Section */}
      <section id="collaborators" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900">Collaborators</h2>
          <p className="mt-4 max-w-2xl text-gray-600">
            Practitioners I trust and recommend for areas outside my specialization.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {/* Collaborator 1 */}
          <article className="flex flex-col overflow-hidden rounded-xl bg-white shadow-sm transition-shadow hover:shadow-md">
            <div className="relative aspect-square w-full overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&q=80"
                alt="Dr. Sarah Chen"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
            </div>
            <div className="flex flex-col gap-3 p-6">
              <h3 className="text-lg font-bold text-gray-900">Dr. Sarah Chen</h3>
              <p className="text-sm font-medium text-teal-600">Psychiatrist</p>
              <p className="text-sm leading-relaxed text-gray-500">
                Medication evaluation and psychiatric care.
              </p>
              <div className="mt-2 flex flex-col gap-2 border-t border-gray-100 pt-4">
                <a href="mailto:sarah.chen@mindcare.no" className="flex items-center gap-2 text-sm text-gray-600 hover:text-blue-600">
                  <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  sarah.chen@mindcare.no
                </a>
                <a href="tel:+4712345678" className="flex items-center gap-2 text-sm text-gray-600 hover:text-blue-600">
                  <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  +47 123 45 678
                </a>
                <a href="https://mindcare.no" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-gray-600 hover:text-blue-600">
                  <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                  </svg>
                  mindcare.no
                </a>
              </div>
            </div>
          </article>

          {/* Collaborator 2 */}
          <article className="flex flex-col overflow-hidden rounded-xl bg-white shadow-sm transition-shadow hover:shadow-md">
            <div className="relative aspect-square w-full overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&q=80"
                alt="Erik Johansen"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
            </div>
            <div className="flex flex-col gap-3 p-6">
              <h3 className="text-lg font-bold text-gray-900">Erik Johansen</h3>
              <p className="text-sm font-medium text-teal-600">Couples Therapist</p>
              <p className="text-sm leading-relaxed text-gray-500">
                Relationship and couples counseling.
              </p>
              <div className="mt-2 flex flex-col gap-2 border-t border-gray-100 pt-4">
                <a href="mailto:erik@relationsterapi.no" className="flex items-center gap-2 text-sm text-gray-600 hover:text-blue-600">
                  <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  erik@relationsterapi.no
                </a>
                <a href="tel:+4722345678" className="flex items-center gap-2 text-sm text-gray-600 hover:text-blue-600">
                  <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  +47 223 45 678
                </a>
                <a href="https://relationsterapi.no" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-gray-600 hover:text-blue-600">
                  <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                  </svg>
                  relationsterapi.no
                </a>
              </div>
            </div>
          </article>

          {/* Collaborator 3 */}
          <article className="flex flex-col overflow-hidden rounded-xl bg-white shadow-sm transition-shadow hover:shadow-md">
            <div className="relative aspect-square w-full overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&q=80"
                alt="Maria Lindqvist"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
            </div>
            <div className="flex flex-col gap-3 p-6">
              <h3 className="text-lg font-bold text-gray-900">Maria Lindqvist</h3>
              <p className="text-sm font-medium text-teal-600">Child &amp; Adolescent Psychologist</p>
              <p className="text-sm leading-relaxed text-gray-500">
                Specialized therapy for children and teens.
              </p>
              <div className="mt-2 flex flex-col gap-2 border-t border-gray-100 pt-4">
                <a href="mailto:maria@barnepsykolog.no" className="flex items-center gap-2 text-sm text-gray-600 hover:text-blue-600">
                  <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  maria@barnepsykolog.no
                </a>
                <a href="tel:+4733456789" className="flex items-center gap-2 text-sm text-gray-600 hover:text-blue-600">
                  <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  +47 334 56 789
                </a>
                <a href="https://barnepsykolog.no" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-gray-600 hover:text-blue-600">
                  <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                  </svg>
                  barnepsykolog.no
                </a>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Contact us Section */}
      <section id="contact" className="border-t border-gray-100 bg-[#fafafa] py-20">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Contact us
          </h2>
          <p className="mt-4 text-base leading-relaxed text-gray-600 sm:text-lg">
            If you are struggling with severe depression, anxiety or trauma and would like to explore
            treatment options, please discuss your situation and treatment options with me. I offer
            a confidential, free, non-binding initial conversation to see if we&apos;re a good fit.
          </p>
          <h3 className="mt-12 text-xl font-bold uppercase tracking-wide text-gray-900">
            Book an appointment
          </h3>
          <p className="mt-2 text-sm text-gray-600">
            Select the type of consultation you would like to book.
          </p>
          <div className="mt-8 flex justify-center">
            <article className="w-full max-w-sm overflow-hidden rounded-xl bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
              <div className="mb-4 flex justify-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-teal-100 text-teal-600">
                  <svg
                    className="h-7 w-7"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.75}
                      d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
              </div>
              <h4 className="text-lg font-semibold text-gray-900">Video consultation</h4>
              <button className="mt-6 w-full rounded-lg bg-teal-50 px-4 py-2.5 text-sm font-medium text-teal-600 transition-colors hover:bg-teal-100">
                Order
              </button>
            </article>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0A192F] text-white">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
            {/* Branding */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded bg-blue-500 text-white">
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                    />
                  </svg>
                </div>
                <span className="text-xl font-bold">Jens M. Halvorsen</span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-white/90">
                Dedicated to providing high-end psychological care with a focus on sustainable
                mental health and professional excellence.
              </p>
              <div className="mt-6 flex gap-4">
                <a href="#" className="text-white/80 transition-colors hover:text-white" aria-label="Website">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                  </svg>
                </a>
                <a href="#" className="text-white/80 transition-colors hover:text-white" aria-label="Share">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Practice */}
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                Practice
              </h4>
              <ul className="mt-4 space-y-3">
                <li>
                  <a href="#about" className="text-sm text-white/90 hover:text-white transition-colors">
                    About Jens
                  </a>
                </li>
                <li>
                  <a href="#approaches" className="text-sm text-white/90 hover:text-white transition-colors">
                    Clinical Approach
                  </a>
                </li>
                <li>
                  <a href="#treatment-areas" className="text-sm text-white/90 hover:text-white transition-colors">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#insights" className="text-sm text-white/90 hover:text-white transition-colors">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                Contact
              </h4>
              <ul className="mt-4 space-y-4">
                <li className="flex gap-3">
                  <svg className="mt-0.5 h-5 w-5 shrink-0 text-white/80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span className="text-sm text-white/90">
                    Akersgata 45<br />
                    0158 Oslo, Norway
                  </span>
                </li>
                <li className="flex gap-3">
                  <svg className="mt-0.5 h-5 w-5 shrink-0 text-white/80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <a href="mailto:jens@halvorsen.psych" className="text-sm text-white/90 hover:text-white transition-colors">
                    jens@halvorsen.psych
                  </a>
                </li>
                <li className="flex gap-3">
                  <svg className="mt-0.5 h-5 w-5 shrink-0 text-white/80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <a href="tel:+4722334455" className="text-sm text-white/90 hover:text-white transition-colors">
                    +47 22 33 44 55
                  </a>
                </li>
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                Stay Informed
              </h4>
              <p className="mt-4 text-sm text-white/90">
                Insights on psychology and performance delivered to your inbox.
              </p>
              <NewsletterForm />
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-16 border-t border-white/10 pt-8">
            <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
              <p className="text-sm text-white/70">
                © 2024 Jens Marius Halvorsen Psychology. All rights reserved.
              </p>
              <div className="flex gap-6">
                <a href="#" className="text-sm text-white/70 hover:text-white transition-colors">
                  Privacy Policy
                </a>
                <a href="#" className="text-sm text-white/70 hover:text-white transition-colors">
                  Terms of Service
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
