const navLinks = [
  { name: "Projects", link: "#projects" },
  { name: "About", link: "#about" },
  { name: "Skills", link: "#skills" },
];

const words = [
  { text: "Web Apps", imgPath: "/images/ideas.svg" },
  { text: "Interfaces", imgPath: "/images/concepts.svg" },
  { text: "Experiences", imgPath: "/images/designs.svg" },
  { text: "Solutions", imgPath: "/images/code.svg" },
];

const abilities = [
  {
    imgPath: "/images/seo.png",
    title: "Frontend Development",
    desc: "Building responsive interfaces and reusable components with modern React-based tools.",
  },
  {
    imgPath: "/images/chat.png",
    title: "User-focused Interfaces",
    desc: "Turning product requirements into clear layouts, intuitive flows, and accessible interactions.",
  },
  {
    imgPath: "/images/time.png",
    title: "Interactive Experiences",
    desc: "Adding purposeful motion and 3D elements without losing usability or performance.",
  },
];

const techStackIcons = [
  {
    name: "React",
    modelPath: "/models/react_logo-transformed.glb",
    scale: 1,
    rotation: [0, 0, 0],
  },
  {
    name: "JavaScript",
    modelPath: "/models/node-transformed.glb",
    scale: 5,
    rotation: [0, -Math.PI / 2, 0],
  },
  {
    name: "Three.js",
    modelPath: "/models/three.js-transformed.glb",
    scale: 0.05,
    rotation: [0, 0, 0],
  },
  {
    name: "Git",
    modelPath: "/models/git-svg-transformed.glb",
    scale: 0.05,
    rotation: [0, -Math.PI / 4, 0],
  },
];

const techStackImgs = [
  { name: "React / Next.js", imgPath: "/images/logos/react.png" },
  { name: "Three.js", imgPath: "/images/logos/three.png" },
];

const logoIconsList = [];
const counterItems = [];
const expCards = [];
const expLogos = [];
const testimonials = [];
const socialImgs = [
  { name: "github", url: "https://github.com/Braa8", imgPath: "/images/logos/github.png" },
  { name: "linkedin", url: "https://www.linkedin.com/in/braa-alshoumary/", imgPath: "/images/linkedin.png" },
];

export {
  words,
  abilities,
  logoIconsList,
  counterItems,
  expCards,
  expLogos,
  testimonials,
  socialImgs,
  techStackIcons,
  techStackImgs,
  navLinks,
};
