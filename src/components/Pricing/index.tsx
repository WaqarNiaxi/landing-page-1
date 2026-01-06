"use client";
import SectionTitle from "../Common/SectionTitle";
import OfferList from "./OfferList";
import PricingBox from "./PricingBox";
import { FaRocket, FaPuzzlePiece, FaGavel } from "react-icons/fa";
import { AiOutlineTeam } from "react-icons/ai";

const featureData = [
  {
    id: 1,
    title: "Ready-To-Launch Sweepstakes Solution",
    icon: <FaRocket size={28} className="text-primary" />,
    points: [
      "Complete turnkey platform ready in 4-6 weeks",
      "All compliance and integrations included",
      "Pre-built casino games",
      "Payment processing",
      "KYC/AML compliance",
      "AMOE compliance",
    ],
    action: "Launch Now",
  },
  {
    id: 2,
    title: "On-Demand Customizations",
    icon: <FaPuzzlePiece size={28} className="text-primary" />,
    points: [
      "Custom branding",
      "Unique game mechanics",
      "API integrations",
      "White-label solutions",
    ],
    action: "Customize",
  },
  {
    id: 3,
    title: "Legal Support & Compliance",
    icon: <FaGavel size={28} className="text-primary" />,
    points: [
      "Regulatory guidance",
      "License assistance",
      "Ongoing compliance",
      "Risk management",
    ],
    action: "Get Protected",
  },
  {
    id: 4,
    title: "Ongoing Support & Maintenance",
    icon: <AiOutlineTeam size={28} className="text-primary" />,
    points: [
      "24/7 monitoring",
      "Regular updates",
      "Performance optimization",
      "Technical support",
    ],
    action: "Get Support",
  },
];

const Features = () => {
  return (
    <section id="features" className="relative z-10 py-16 md:py-20 lg:py-28">
      <div className="container">
        <SectionTitle
          title="UNLOCK EXTRAORDINARY ADVANTAGES WITH GAMMASWEEP"
          paragraph="Everything you need to launch and scale your social sweepstakes casino, from initial setup to ongoing growth and compliance."
          center
          width="700px"
        />

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {featureData.map((feature) => (
            <PricingBox
              key={feature.id}
              packageName={feature.title}
              price="" // no price needed
              duration=""
              subtitle=""
            >
              <div className="h-[100%] flex flex-col justify-between">
              <div>
              <div className="flex items-center justify-center mb-4 rounded-full bg-primary/10 w-14 h-14 text-center">
                {feature.icon}
              </div>
              <div className="mb-5">
                {feature.points.map((point, idx) => (
                  <OfferList key={idx} text={point} status="active" />
                ))}
              </div>
              </div>
              <button className="bg-accent hover:bg-green-400 mt-2 w-full rounded-md py-2 text-white font-semibold transition-all duration-300">
                {feature.action}
              </button>
              </div>
            </PricingBox>
          ))}
        </div>
      </div>

      {/* Decorative SVG background */}
      <div className="absolute bottom-0 left-0 z-[-1]">
        <svg
          width="239"
          height="601"
          viewBox="0 0 239 601"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            opacity="0.3"
            x="-184.451"
            y="600.973"
            width="196"
            height="541.607"
            rx="2"
            transform="rotate(-128.7 -184.451 600.973)"
            fill="url(#paint0_linear_93:235)"
          />
          <rect
            opacity="0.3"
            x="-188.201"
            y="385.272"
            width="59.7544"
            height="541.607"
            rx="2"
            transform="rotate(-128.7 -188.201 385.272)"
            fill="url(#paint1_linear_93:235)"
          />
          <defs>
            <linearGradient
              id="paint0_linear_93:235"
              x1="-90.1184"
              y1="420.414"
              x2="-90.1184"
              y2="1131.65"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#4A6CF7" />
              <stop offset="1" stopColor="#4A6CF7" stopOpacity="0" />
            </linearGradient>
            <linearGradient
              id="paint1_linear_93:235"
              x1="-159.441"
              y1="204.714"
              x2="-159.441"
              y2="915.952"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#4A6CF7" />
              <stop offset="1" stopColor="#4A6CF7" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </section>
  );
};

export default Features;
