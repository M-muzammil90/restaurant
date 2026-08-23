// src/components/home/SectionTitle.jsx

const SectionTitle = ({
  eyebrow,
  title,
  image,
  subtitle,
}) => {
  return (
    <div className="mb-6 flex flex-col items-center text-center">
      {eyebrow && (
        <span className="mb-1 text-[10px] font-black uppercase tracking-[0.35em] text-[#f2b705] sm:text-xs">
          {eyebrow}
        </span>
      )}

      <div className="relative flex items-center justify-center">
        {image && (
          <img
            src={image}
            alt=""
            className="mr-2 h-8 w-8 object-contain sm:h-10 sm:w-10"
          />
        )}

        <h2 className="font-black uppercase leading-none tracking-tight text-[#ed1c24] text-[24px] sm:text-[32px] lg:text-[40px]">
          {title}
        </h2>
      </div>

      {subtitle && (
        <p className="mt-2 max-w-xl text-xs text-gray-500 sm:text-sm">
          {subtitle}
        </p>
      )}

      <div className="mt-3 h-[3px] w-16 rounded-full bg-[#f2b705]" />
    </div>
  );
};

export default SectionTitle;