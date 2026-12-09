const ScrollButton = () => {
  return (
    <div className="ps-4">
      <a
        href="#projects"
        className="cta-button inline-flex px-6 py-3 bg-white rounded-2xl shadow-lg hover:bg-white-50 transition duration-300 text-sm sm:text-base md:text-lg text-black"
      >
        <span className="cta-wrapper flex flex-row items-center justify-center gap-3">
          Explore my work
          <img
            className="size-5"
            src="/images/arrow-down.svg"
            alt=""
            aria-hidden="true"
          />
        </span>
      </a>
    </div>
  );
};

export default ScrollButton;
