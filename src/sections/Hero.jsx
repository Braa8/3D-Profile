import Button from "../components/Button";
import HeroExperience from "../components/HeroModels/HeroExperience";
import { words } from "../constants";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const Hero = () => {
  useGSAP(() => {
    gsap.fromTo(
      ".hero-text h1",
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.18,
        duration: 0.9,
        ease: "power2.out",
      }
    );
  });

  return (
    <section id="hero" className="relative overflow-hidden">
      <div className="absolute top-0 left-0 z-10 pointer-events-none">
        <img src="/images/bg.png" alt="" />
      </div>

      <div className="hero-layout">
        <header className="flex flex-col justify-center md:w-full w-screen md:px-20 px-5">
          <div className="flex flex-col gap-7">
            <div className="hero-text">
              <h1>
                Building
                <span className="slide">
                  <span className="wrapper">
                    {words.map((word) => (
                      <span
                        key={word.text}
                        className="flex items-center md:gap-3 gap-1 pb-2"
                      >
                        <img
                          src={word.imgPath}
                          alt=""
                          aria-hidden="true"
                          className="xl:size-12 md:size-10 size-7 md:p-2 p-1 rounded-full bg-white-50"
                        />
                        <span>{word.text}</span>
                      </span>
                    ))}
                  </span>
                </span>
              </h1>
              <h1>for the real world.</h1>

              <p className="hidden max-w-xl text-xl leading-relaxed text-white-50 md:relative md:z-10 md:mt-3 md:block">
                I’m Braa, a web and mobile developer with 3+ years of freelance
                experience. I build full-stack web applications with React,
                Next.js, and Firebase, develop Android apps with Flutter, and
                am expanding my backend skills with Node.js, NestJS, and
                PostgreSQL.
              </p>

              <details className="group relative z-30 mt-3 w-full max-w-lg pointer-events-auto md:hidden">
                <summary className="pointer-events-auto flex w-fit cursor-pointer list-none items-center gap-2 py-2 text-sm font-medium text-blue-300 transition hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300 [&::-webkit-details-marker]:hidden">
                  <span>Read more</span>
                  <span
                    aria-hidden="true"
                    className="text-lg transition-transform duration-200 group-open:rotate-180"
                  >
                    ⌄
                  </span>
                </summary>
                <p className="pointer-events-auto mt-2 w-full max-w-lg break-words text-sm leading-7 text-white-50">
                  I’m Braa, a web and mobile developer with 3+ years of freelance
                  experience. I build full-stack web applications with React,
                  Next.js, and Firebase, develop Android apps with Flutter, and
                  am expanding my backend skills with Node.js, NestJS, and
                  PostgreSQL.
                </p>
              </details>
            </div>
            <Button />
          </div>
        </header>

        <figure>
          <div className="hero-3d-layout">
            <HeroExperience />
          </div>
        </figure>
      </div>
    </section>
  );
};

export default Hero;
