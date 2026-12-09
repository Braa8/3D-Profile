import { motion } from "framer-motion";

const About = () => {
  return (
    <section id="about" className="min-h-[75vh] flex items-center justify-center px-4 py-24">
      <motion.div
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.25 }}
        className="w-full max-w-4xl mx-auto text-center"
      >
        <div className="border border-blue-300/40 bg-black-100/70 p-8 md:p-14 rounded-3xl">
          <p className="hero-badge mx-auto">A little about me</p>
          <h2 className="mt-6 text-3xl sm:text-4xl md:text-5xl font-bold text-white">
            Code should feel as good as it works.
          </h2>
          <p className="mt-7 text-sm sm:text-base md:text-lg text-gray-200 leading-8 max-w-3xl mx-auto">
            I’m a computer and automation engineering graduate and a
            self-directed web developer with 3+ years of freelance experience
            building with React and Next.js. I care about the details that make
            a product useful: clear structure, responsive layouts, smooth
            interactions, and maintainable code. I enjoy taking an idea from
            its first interface to a working product, and I’m always
            strengthening my skills through hands-on projects.
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-9">
            <a
              href="/ATS-CV-English.pdf"
              download
              className="bg-blue-500 text-white rounded-xl px-6 py-3 hover:bg-blue-400 transition"
            >
              Download CV <span aria-hidden="true">↓</span>
            </a>
            <a
              href="#contact"
              className="border border-white/30 text-white rounded-xl px-6 py-3 hover:bg-white/10 transition"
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
