import { Testimonial } from "@/types/testimonial"; // Using the same type

const SingleTestimonial = ({ testimonial }: { testimonial: Testimonial }) => {
  const { name, content } = testimonial; // Only relevant fields

  return (
    <div className="w-full">
      <div className="shadow-two hover:shadow-one dark:bg-white dark:text-black dark:shadow-three dark:hover:shadow-gray-dark rounded-xs bg-white p-8 duration-300 lg:px-5 xl:px-8">
       

        <h3 className="text-dark mb-3 text-lg font-semibold lg:text-base xl:text-lg dark:text-black">
          {name}
        </h3>
        <p className="text-body-color text-base leading-relaxed dark:text-black">
          {content}
        </p>
      </div>
    </div>
  );
};

export default SingleTestimonial;
