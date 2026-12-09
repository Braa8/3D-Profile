import { abilities } from "../constants";

const Card = () => {
  return (
    <section id="more" className="w-full px-5 py-12 md:px-20">
      <div className="mx-auto mb-10 max-w-3xl text-center">
        <p className="hero-badge mx-auto">What I focus on</p>
        <h2 className="mt-5 text-3xl font-bold text-white sm:text-4xl">
          From interface to experience.
        </h2>
        <p className="mt-4 leading-7 text-white-50">
          I combine frontend engineering, practical product thinking, and
          interactive details to create web experiences that are clear and
          enjoyable to use.
        </p>
      </div>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {abilities.map(({ imgPath, title, desc }) => (
          <article
            key={title}
            className="card-border flex flex-col gap-4 rounded-2xl p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-300/40 sm:p-8"
          >
            <div className="flex size-14 items-center justify-center rounded-2xl bg-white/5 p-3">
              <img src={imgPath} alt="" aria-hidden="true" loading="lazy" />
            </div>
            <h3 className="mt-2 text-xl font-semibold text-white">{title}</h3>
            <p className="text-sm leading-7 text-white-50">{desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Card;
