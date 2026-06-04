import Image from "next/image";

const navItems = ["Services", "Membership", "Reservation", "Contact"];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#fffdf8] text-[#1f1b18]">
      <header className="sticky top-0 z-30 border-b border-[#e8dfd3] bg-white">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center px-5 sm:px-8 lg:px-10">
          <a href="#top" aria-label="Eatzi Gourmet home">
            <Image
              src="/images/eatzi-logo.png"
              alt="Eatzi Gourmet"
              width={128}
              height={36}
              priority
              className="h-9 w-auto"
            />
          </a>

          <nav
            className="ml-auto hidden items-center gap-8 font-nav text-[15px] font-semibold uppercase text-[#322a25] md:flex"
            aria-label="Main navigation"
          >
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="transition-colors hover:text-[#8b2f21]"
              >
                {item}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <section
        id="top"
        className="relative isolate h-[calc(100svh-4rem)] min-h-[480px] overflow-hidden"
      >
        <Image
          src="/images/hero-section.png"
          alt="Grilled steak plated with salad and sliced tomato"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[50%_36%]"
        />

        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,253,248,0.08)_0%,rgba(16,12,9,0.02)_42%,rgba(16,12,9,0.8)_100%)]" />

        <div className="relative z-10 mx-auto flex h-full w-full max-w-6xl items-end justify-center px-5 pb-[clamp(1rem,3.5vh,2.75rem)] text-center sm:px-8 lg:px-10">
          <div className="max-w-3xl text-white">
            <h1 className="font-display text-[clamp(3.6rem,7vw,7.25rem)] font-semibold leading-[0.82]">
              Eatzi Gourmet
            </h1>
            <p className="mt-3 font-display text-[clamp(2.4rem,4.8vw,4.9rem)] font-semibold leading-none">
              Steakhouse &amp; Bistro
            </p>
            <div
              className="mx-auto mt-9 flex w-fit items-center gap-2"
              aria-hidden="true"
            >
              <span className="h-1 w-20 bg-[#c7e8a4] sm:w-24" />
              <span className="h-1 w-16 bg-[#ffbd83] sm:w-20" />
              <span className="h-1 w-16 bg-[#ffbd83] sm:w-20" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
