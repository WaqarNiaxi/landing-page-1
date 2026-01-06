import { Feature } from "@/types/feature";

const SingleFeature = ({ feature }: { feature: Feature }) => {
  const { icon, title, paragraph } = feature;
  return (
    <div className="w-full">
      <div className="bg-white h-full dark:bg-gray-800 shadow-md hover:shadow-lg rounded-xl p-6 transition-all duration-300 ease-in-out">
        <div className="bg-primary/10 text-primary mb-5 flex h-14 w-14 items-center justify-center rounded-lg text-2xl">
          {icon}
        </div>
        <h3 className="mb-3 text-lg font-bold text-gray-900 dark:text-white">{title}</h3>
        <p className="text-gray-600 dark:text-gray-300 text-base leading-relaxed">{paragraph}</p>
      </div>
    </div>
  );
};

export default SingleFeature;
