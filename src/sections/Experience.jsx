import TitleHeader from "../components/TitleHeader";
import GlowCard from "../components/GlowCard";

const Experience = () => {
  return (
    <section id="projects" className="w-full md:mt-32 mt-20 section-padding xl:px-0">
      <div className="w-full h-full md:px-20 px-5">
        <TitleHeader
          title="Selected Projects"
          sub="A selection of things I’ve built"
        />
        <p className="max-w-2xl mx-auto mt-6 text-center text-white-50 leading-relaxed">
          A mix of web applications, interactive experiments, and interface
          projects. Open any project to explore the live result.
        </p>
        <div className="mt-14">
          <GlowCard />
        </div>
      </div>
    </section>
  );
};

export default Experience;
