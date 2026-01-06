import SectionTitle from "../Common/SectionTitle";
import SingleTestimonial from "./SingleTestimonial"; 

// Updated feature data for GammaSweep

export type Feature = {
  id: number;
  name: string;
  designation: string;
  content: string;
};

const testimonialData: Feature[] = [
  {
    id: 1,
    name: "Player Management Tools",
    designation: "",
    content:
      "Complete player lifecycle management with advanced segmentation and engagement tools.",
  },
  {
    id: 2,
    name: "Casino Management Tools",
    designation: "",
    content:
      "Comprehensive casino operations dashboard with real-time monitoring and control.",
  },
  {
    id: 3,
    name: "Customer Relationship Management Tools",
    designation: "",
    content:
      "Advanced CRM integration for player retention and lifetime value optimization.",
  },
  {
    id: 4,
    name: "Content Management Systems",
    designation: "",
    content:
      "Easy-to-use CMS for managing games, promotions, and player communications.",
  },
  {
    id: 5,
    name: "Bonus Management Tools",
    designation: "",
    content:
      "Flexible bonus and promotion engine with automated campaign management.",
  },
  {
    id: 6,
    name: "Admin Dashboard",
    designation: "",
    content:
      "Powerful analytics dashboard with real-time KPIs and business intelligence.",
  },
  {
    id: 7,
    name: "Reports & Analytics",
    designation: "",
    content:
      "Comprehensive reporting suite with custom dashboards and data visualization.",
  },
  {
    id: 8,
    name: "Anti-fraud Systems",
    designation: "",
    content:
      "Advanced fraud detection and prevention with machine learning algorithms.",
  },
  {
    id: 9,
    name: "Coin Subscription Packages",
    designation: "",
    content:
      "Flexible monetization options with subscription and package management.",
  },
  {
    id: 10,
    name: "Alternate Mode of Entry",
    designation: "",
    content:
      "AMOE compliance tools ensuring legal operation across all jurisdictions.",
  },
];

const Testimonials = () => {
  return (
    <section className="dark:bg-bg-color-dark bg-gray-light relative z-10 py-16 md:py-20 lg:py-28">
      <div className="container">
        <SectionTitle
          title="Game-Changing Features, Power-Packed Performance"
          paragraph="Every tool you need to run a successful social sweepstakes casino, built into one comprehensive platform."
          center
        />

        <div className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {testimonialData.map((feature) => (
            <SingleTestimonial key={feature.id} testimonial={feature} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
