import Image from "next/image";

export default function Home() {
  return (
    <div
      className="font-sans min-h-screen w-full bg-center bg-no-repeat bg-cover relative"
      style={{ backgroundImage: "url('/figma-assets/hero-full.svg')" }}
    >
      {/* overlay for improved contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/30" />

      <main className="relative z-10 w-full max-w-[1200px] mx-auto px-6 sm:px-16 py-24 flex items-center">
        <section className="max-w-2xl text-center sm:text-left">
          <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight text-white">
            Join the giveaway — build community together
          </h1>
          <p className="mt-4 text-sm sm:text-base text-white/90 max-w-lg">
            Participate in our community giveaway to win exclusive rewards and
            contribute to an open collection of templates and components.
          </p>

          <div className="mt-8 flex gap-4 items-center justify-center sm:justify-start">
            <a
              href="#"
              className="inline-flex items-center justify-center bg-white text-black rounded-full px-5 py-3 text-sm font-medium hover:opacity-95"
            >
              Enter giveaway
            </a>
            <a
              href="#"
              className="inline-flex items-center justify-center border border-white/30 rounded-full px-5 py-3 text-sm font-medium text-white/95 hover:bg-white/5"
            >
              Learn more
            </a>
          </div>
        </section>
      </main>

      <footer className="relative z-10 w-full">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-16 py-6 flex items-center justify-center gap-6 text-sm text-white/90">
          <a href="#" className="hover:underline">
            Learn
          </a>
          <a href="#" className="hover:underline">
            Examples
          </a>
          <a href="#" className="hover:underline">
            Go to nextjs.org →
          </a>
        </div>
      </footer>
    </div>
  );
}
