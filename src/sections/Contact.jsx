import { useState } from "react";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";

const CONTACT_EMAIL = "braaalshoumary5@gmail.com";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const subject = encodeURIComponent(
      `Portfolio contact from ${formData.name.trim()}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`
    );

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="px-5 py-20 md:px-10">
      <div className="mx-auto grid w-full max-w-6xl gap-10 rounded-3xl border border-white/10 bg-gradient-to-br from-sky-950 via-black-100 to-black p-6 shadow-2xl shadow-sky-950/20 sm:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:p-14">
        <div className="flex flex-col justify-center">
          <p className="hero-badge">Have a project in mind?</p>
          <h2 className="mt-6 text-3xl font-bold text-white sm:text-4xl md:text-5xl">
            Let’s build something useful.
          </h2>
          <p className="mt-5 max-w-lg leading-8 text-white-50">
            Have a role, a project, or an idea you’d like to discuss? Send me a
            message. I’m open to remote opportunities and freelance
            collaborations.
          </p>

          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="mt-8 inline-flex w-fit items-center gap-3 text-white transition hover:text-sky-300"
          >
            <FaEnvelope aria-hidden="true" />
            <span>{CONTACT_EMAIL}</span>
          </a>

          <div className="mt-8 flex items-center gap-3">
            <a
              href="https://github.com/Braa8"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="flex size-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-xl text-white transition hover:-translate-y-1 hover:bg-white/10"
            >
              <FaGithub aria-hidden="true" />
            </a>
            <a
              href="https://www.linkedin.com/in/braa-alshoumary/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="flex size-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-xl text-white transition hover:-translate-y-1 hover:bg-white/10"
            >
              <FaLinkedin aria-hidden="true" />
            </a>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div>
            <label htmlFor="contact-name">Your name</label>
            <input
              id="contact-name"
              type="text"
              name="name"
              autoComplete="name"
              placeholder="Your name"
              value={formData.name}
              onChange={handleChange}
              required
              maxLength={100}
            />
          </div>

          <div>
            <label htmlFor="contact-email">Email address</label>
            <input
              id="contact-email"
              type="email"
              name="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              required
              maxLength={254}
            />
          </div>

          <div>
            <label htmlFor="contact-message">How can I help?</label>
            <textarea
              id="contact-message"
              name="message"
              placeholder="Tell me a little about your project or opportunity..."
              value={formData.message}
              onChange={handleChange}
              required
              rows={5}
              maxLength={4000}
            />
          </div>

          <button
            type="submit"
            className="mt-1 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-4 font-semibold text-black transition hover:bg-sky-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-300"
          >
            Open email draft <FaEnvelope aria-hidden="true" />
          </button>
          <p className="text-xs leading-5 text-white/50">
            This opens your default email application with the message
            pre-filled. Nothing is sent automatically.
          </p>
        </form>
      </div>

      <footer className="mx-auto mt-8 flex max-w-6xl flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-center text-sm text-white/45 sm:flex-row sm:text-left">
        <p>© {new Date().getFullYear()} Braa Al-Shoumary. All rights reserved.</p>
        <a href="#hero" className="transition hover:text-white">
          Back to top ↑
        </a>
      </footer>
    </section>
  );
};

export default Contact;
