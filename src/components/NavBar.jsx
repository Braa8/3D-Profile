import { navLinks } from "../constants";

const NavBar = () => {
  return (
    <header className="navbar bg-black/90 backdrop-blur-md rounded-lg">
      <div className="inner gap-4">
        <a href="#hero" className="logo whitespace-nowrap" aria-label="Braa Al-Shoumary home">
          BRAA <span className="text-white/50">|</span> Al-Shoumary
        </a>

        <nav className="desktop" aria-label="Main navigation">
          <ul>
            {navLinks.map(({ link, name }) => (
              <li key={name} className="group">
                <a href={link}>
                  <span>{name}</span>
                  <span className="underline" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav className="mobile flex items-center gap-3 lg:hidden" aria-label="Mobile navigation">
          <a href="#projects" className="text-white-50 text-xs sm:text-sm">Projects</a>
          <a href="#about" className="text-white-50 text-xs sm:text-sm">About</a>
        </nav>

        <a href="#contact" className="contact-btn group shrink-0">
          <span className="inner">
            <span>Let’s talk</span>
          </span>
        </a>
      </div>
    </header>
  );
};

export default NavBar;
