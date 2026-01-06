"use client";

import SectionTitle from "../Common/SectionTitle";
import SingleFeature from "./SingleFeature";
import { FaRocket, FaPuzzlePiece, FaGavel, FaTools, FaChartLine, FaServer } from "react-icons/fa";

export const featuresData = [
  {
    id: 1,
    icon: <FaRocket size={28} className="text-primary" />,
    title: "Ready-to-Launch",
    paragraph:
      "Launch your compliant social sweepstakes casino in 4-6 weeks with a full turnkey platform, including payments, compliance, and support.",
  },
  {
    id: 2,
    icon: <FaGavel size={28} className="text-primary" />,
    title: "Compliance & Security",
    paragraph:
      "Navigate complex gaming regulations with AMOE, KYC/AML compliance, and expert legal guidance to protect your business.",
  },
  {
    id: 3,
    icon: <FaTools size={28} className="text-primary" />,
    title: "Fast Deployment",
    paragraph:
      "Get your platform live in weeks, not months. Reduce development costs by 90% and accelerate ROI with ready-to-use templates and games.",
  },
  {
    id: 4,
    icon: <FaPuzzlePiece size={28} className="text-primary" />,
    title: "Full Customization",
    paragraph:
      "Tailor the platform to your brand with custom branding, unique game mechanics, API integrations, and white-label solutions.",
  },
  {
    id: 5,
    icon: <FaChartLine size={28} className="text-primary" />,
    title: "Analytics & Insights",
    paragraph:
      "Get real-time reporting on user engagement, revenue, and marketing campaigns to optimize growth and ROI.",
  },
  {
    id: 6,
    icon: <FaServer size={28} className="text-primary" />,
    title: "Scalable & Reliable",
    paragraph:
      "Built for B2B SaaS growth, handle thousands of concurrent players with high uptime and optimized performance.",
  },
];

const Features = () => {
  return (
    <section id="features" className="py-16 md:py-20 lg:py-28 bg-gray-50 dark:bg-gray-900">
      <div className="container">
        <SectionTitle
          title="Platform Features"
          paragraph="GammaSweep provides all the tools and infrastructure needed to launch and scale social sweepstakes and gaming platforms."
          center
          width="720px"
        />

        <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {featuresData.map((feature) => (
            <SingleFeature key={feature.id} feature={feature} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
