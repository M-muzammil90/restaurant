// src/components/home/CategorySlider.jsx

import CategoryCard from "./CategoryCard";

const CategorySlider = ({ categories = [] }) => {
  return (
    <section className="border-b border-gray-100 bg-white py-5 sm:py-7">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">

        <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 scrollbar-hide sm:justify-center sm:gap-5">
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default CategorySlider;