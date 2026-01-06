import Link from "next/link";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative z-10 overflow-hidden bg-background pb-16 pt-[120px] dark:bg-dark md:pb-[120px] md:pt-[150px] xl:pb-[160px] xl:pt-[180px] 2xl:pb-[200px] 2xl:pt-[210px]"
    >
      <div className="container ">
        <div className="-mx-4 flex flex-wrap">
          <div className="w-full px-4">
            <div className="mx-auto max-w-[800px] text-center">
              {/* Hero Headline */}
              <h1 className="mb-5 text-3xl font-bold leading-tight text-foreground dark:text-white sm:text-4xl sm:leading-tight md:text-5xl md:leading-tight">
                Launch Your Social Sweepstakes Casino in 4-6 Weeks
              </h1>

              {/* Hero Subheadline */}
              <p className="mb-12 text-base leading-relaxed text-body-color dark:text-accent sm:text-lg md:text-xl">
                GammaSweep is a turnkey B2B platform that provides everything
                you need to launch a compliant, revenue-ready social casino—
                complete with games, payments, compliance, and ongoing support.
              </p>

              {/* Hero CTAs */}
              <div className="flex flex-col items-center justify-center space-y-4 sm:flex-row sm:space-x-4 sm:space-y-0">
                <Link
                  href="#book-demo"
                  className="rounded-xs bg-primary px-8 py-4 text-base font-semibold text-white duration-300 ease-in-out hover:bg-primary/80"
                >
                  Book Free Demo
                </Link>
                <Link
                  href="#watch-demo"
                  className="rounded-xs bg-accent px-8 py-4 text-base font-semibold text-foreground duration-300 ease-in-out hover:bg-accent/80"
                >
                  Watch Demo Video
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Optional Background SVGs */}
      <div className="absolute right-0 top-0 z-[-1] opacity-30 lg:opacity-100">
        {/* Keep your decorative SVGs here if needed */}
      </div>
    </section>
  );
};

export default Hero;
