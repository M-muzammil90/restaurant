// src/components/home/ProductSection.jsx

import SectionTitle from "./SectionTitle";
import ProductSlider from "./ProductSlider";

const ProductSection = ({
  title = "POPULAR ITEMS",
  eyebrow = "Search for Spicy Salsa Cheesy...",
  subtitle = "Most ordered right now",
  icon,
  products,
  className = "",
}) => {
  return (
    <section className={`bg-white py-10 sm:py-14 font-poppins ${className}`}>
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <SectionTitle
          title={title}
          eyebrow={eyebrow}
          subtitle={subtitle}
          image={icon}
        />
        <ProductSlider products={products} />
      </div>
    </section>
  );
};

export default ProductSection;