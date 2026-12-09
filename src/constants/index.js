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
    title: "Full-Stack Web Development",
    desc: "Building end-to-end web applications with React and Next.js, integrating Firebase services, authentication, and APIs to connect the frontend with application data and functionality.",
  },
  {
    imgPath: "/images/chat.png",
    title: "Product-minded UI",
    desc: "Turning requirements into clear layouts, intuitive user flows, and accessible interactions.",
  },
  {
    imgPath: "/images/time.png",
    title: "Motion & 3D",
    desc: "Adding purposeful animation and 3D details while keeping usability and performance in mind.",
  },
  {
    imgPath: "/images/code.svg",
    title: "System Design",
    desc: "Applying core system-design principles: structuring application components, defining clear API boundaries, organizing data flows, and balancing maintainability with performance as projects grow.",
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
    name: "Node.js",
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

export { words, abilities, techStackIcons, navLinks };
