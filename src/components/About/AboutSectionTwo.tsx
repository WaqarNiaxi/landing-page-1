import Image from "next/image";

const AboutSectionTwo = () => {
  return (
    <section className="py-16 md:py-20 lg:py-28 bg-light dark:bg-dark">
      <div className="container">
        <div className="-mx-4 flex flex-wrap items-center">
          {/* Left Image */}
          <div className="w-full px-4 lg:w-1/2">
            <div
              className="relative mx-auto mb-12 aspect-[25/24] max-w-[500px] text-center lg:m-0"
              data-wow-delay=".15s"
            >
              <Image
  src="https://www.gammasweep.com/wp-content/uploads/elementor/thumbs/Gammasweep-banner-qumh5qo27f01d8quxqsa00i42b3yucezsvp41oxnj0.gif"
  alt="GammaSweep platform"
  width={800}         // provide a fixed width
  height={450}        // provide a fixed height
  className="drop-shadow-three dark:hidden dark:drop-shadow-none"
  priority             // optional: preloads the image for faster display
/>

              <Image
                src="https://www.gammasweep.com/wp-content/uploads/elementor/thumbs/Gammasweep-banner-qumh5qo27f01d8quxqsa00i42b3yucezsvp41oxnj0.gif"
  alt="GammaSweep platform dark"
                fill
                className="hidden drop-shadow-three dark:block dark:drop-shadow-none"
              />
            </div>
          </div>

          {/* Right Content */}
          <div className="w-full px-4 lg:w-1/2">
            <div className="max-w-[470px]">
              
              <div className="mb-9">
                <h3 className="mb-4 text-xl font-bold text-black dark:text-white sm:text-2xl lg:text-xl xl:text-2xl">
                  4-6 Week Launch
                </h3>
                <p className="text-base font-medium leading-relaxed dark:text-white text-body-color sm:text-lg sm:leading-relaxed">
                  While competitors take 6+ months, GammaSweep gets you live in just weeks, not months.
                </p>
              </div>

              <div className="mb-9">
                <h3 className="mb-4 text-xl font-bold text-black dark:text-white sm:text-2xl lg:text-xl xl:text-2xl">
                  90% Cost Savings
                </h3>
                <p className="text-base font-medium leading-relaxed dark:text-white text-body-color sm:text-lg sm:leading-relaxed">
                  A fraction of the cost compared to custom builds — save hundreds of thousands while getting a turnkey solution.
                </p>
              </div>

              <div className="mb-9">
                <h3 className="mb-4 text-xl font-bold text-black dark:text-white sm:text-2xl lg:text-xl xl:text-2xl">
                  Personal Partnership
                </h3>
                <p className="text-base font-medium leading-relaxed dark:text-white text-body-color sm:text-lg sm:leading-relaxed">
                  Direct access to our team — no faceless corporation, just real relationships to support your success.
                </p>
              </div>

              <div className="mb-9">
                <h3 className="mb-4 text-xl font-bold text-black dark:text-white sm:text-2xl lg:text-xl xl:text-2xl">
                  Full Compliance
                </h3>
                <p className="text-base font-medium leading-relaxed dark:text-white text-body-color sm:text-lg sm:leading-relaxed">
                  Navigate complex gaming regulations with our expert legal and compliance support.
                </p>
              </div>

              <div className="mb-9">
                <h3 className="mb-4 text-xl font-bold text-black dark:text-white sm:text-2xl lg:text-xl xl:text-2xl">
                  Proven Ecosystem
                </h3>
                <p className="text-base font-medium leading-relaxed dark:text-white text-body-color sm:text-lg sm:leading-relaxed">
                  Trusted partnerships with payments, fraud prevention, and CRM providers for a smooth, reliable operation.
                </p>
              </div>

              <div className="mb-1">
                <h3 className="mb-4 text-xl font-bold text-black dark:text-white sm:text-2xl lg:text-xl xl:text-2xl">
                  13+ Years Experience
                </h3>
                <p className="text-base font-medium leading-relaxed dark:text-white text-body-color sm:text-lg sm:leading-relaxed">
                  Deep industry expertise with 20+ successful deployments and counting.
                </p>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSectionTwo;
