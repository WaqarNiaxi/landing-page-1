import SectionTitle from "../Common/SectionTitle";
import SingleFeature from "./SingleFeature";
import Feature from "./featuresData";

const Features = () => {
  return (
    <section id="features" className="py-16 md:py-20 lg:py-28 bg-light dark:bg-dark bg-accent">
      <div className="container">
        <SectionTitle
          title="Platform Features"
          paragraph="GammaSweep provides all the tools and infrastructure needed to launch and scale social sweepstakes and gaming platforms."
          center
        />

          <Feature />
      </div>
    </section>
  );
};

export default Features;
