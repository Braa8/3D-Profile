import { motion } from "framer-motion";

const About = () => {
  return (
    <section
      id="about"
      className="flex min-h-[75vh] items-center justify-center px-4 py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.25 }}
        className="mx-auto w-full max-w-4xl text-center"
      >
        <div className="rounded-3xl border border-blue-300/30 bg-black-100/80 p-7 shadow-2xl shadow-blue-950/20 sm:p-10 md:p-14">
          <p className="hero-badge mx-auto">A little about me</p>
          <h2 className="mt-6 text-3xl font-bold text-white sm:text-4xl md:text-5xl">
            Code should feel as good as it works.
          </h2>
          <p className="mx-auto mt-7 max-w-3xl text-sm leading-8 text-gray-200 sm:text-base md:text-lg">
            I’m Braa, a frontend-focused web developer from Syria with a
            background in computer and automation engineering and 3+ years of
            freelance experience. I build responsive web applications with
            React and Next.js, and enjoy shaping thoughtful interfaces,
            interactive details, and maintainable frontends. I’m comfortable
            taking a project from its first UI concepts through implementation
            and refinement, while continuously learning through practical work.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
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
