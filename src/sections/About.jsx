import { motion } from "framer-motion";

const About = () => {
  return (
    <section
      id="about"
      className="flex min-h-[65vh] items-center justify-center px-4 py-20 sm:py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.25 }}
        className="mx-auto w-full max-w-4xl text-center"
      >
        <div className="rounded-3xl border border-blue-300/30 bg-black-100/80 p-6 shadow-2xl shadow-blue-950/20 sm:p-10 md:p-14">
          <p className="hero-badge mx-auto">A little about me</p>
          <h2 className="mt-6 text-3xl font-bold text-white sm:text-4xl md:text-5xl">
            Building complete products, from web to mobile.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-gray-200 sm:text-base">
            I build full-stack web applications and Android apps, with a focus
            on practical solutions and maintainable code.
          </p>

          <details className="group mx-auto mt-4 max-w-2xl text-left">
            <summary className="flex cursor-pointer list-none items-center justify-center gap-2 rounded-lg py-2 text-sm font-medium text-blue-300 transition hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300 [&::-webkit-details-marker]:hidden">
              <span>Read more about me</span>
              <span
                aria-hidden="true"
                className="text-lg transition-transform duration-200 group-open:rotate-180"
              >
                ⌄
              </span>
            </summary>
            <p className="mt-3 text-center text-sm leading-7 text-gray-300 sm:text-base">
              I’m Braa, a web and mobile developer with 3+ years of freelance
              experience. I’ve built full-stack web projects with React,
              Next.js, and Firebase, and develop Android applications with
              Flutter. I’m also expanding my backend skills with Node.js,
              NestJS, and PostgreSQL at a junior level.
            </p>
          </details>

          <div className="mt-7 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="/ATS-CV-English.pdf"
              download
              className="rounded-xl bg-blue-500 px-6 py-3 text-white transition hover:bg-blue-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-300"
            >
              Download CV <span aria-hidden="true">↓</span>
            </a>
            <a
              href="#contact"
              className="rounded-xl border border-white/30 px-6 py-3 text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Get in touch
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;
