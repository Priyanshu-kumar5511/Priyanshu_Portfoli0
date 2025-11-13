import GithubIcon from "./../public/assets/icons/github.svg";
import LinkedInIcon from "./../public/assets/icons/linkedin.svg";
import XIcon from "./../public/assets/icons/x.svg";
import InstagramIcon from "./../public/assets/icons/instagram.svg";
import FrontendIcon from "./../public/assets/icons/frontend.svg";
import LeaderShipIcon from "./../public/assets/icons/leadership.svg";
import ProblemSolvingIcon from "./../public/assets/icons/problem-solving.svg";
import FreelancerIcon from "./../public/assets/icons/freelance.svg";
import BackendIcon from "./../public/assets/icons/backend.svg";
import FullStackIcon from "./../public/assets/icons/full-stack.svg";

const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "skills",
    title: "Skills",
  },
  {
    id: "projects",
    title: "Projects",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Full Stack Developer",
    icon: <FullStackIcon />,
  },
  {
    title: "Frontend Developer",
    icon: <FrontendIcon />,
  },
  {
    title: "Backend Developer",
    icon: <BackendIcon />,
  },
  {
    title: "Problem Solving",
    icon: <ProblemSolvingIcon />,
  },
  // {
  //   title: "Freelancer",
  //   icon: <FreelancerIcon />,
  // },
  // {
  //   title: "Leadership",
  //   icon: <LeaderShipIcon />,
  // },
];

const technologies = {
  languages: [
    {
      name: "HTML5",
      icon: "/assets/tech/html5.svg",
      link: "https://html.spec.whatwg.org/multipage/",
    },
    {
      name: "CSS3",
      icon: "/assets/tech/css3.svg",
      link: "https://www.w3.org/Style/CSS/Overview.en.html",
    },
    {
      name: "JavaScript",
      icon: "/assets/tech/javascript.svg",
      link: "https://262.ecma-international.org/",
    },
    {
      name: "TypeScript",
      icon: "/assets/tech/typescript.svg",
      link: "https://www.typescriptlang.org/",
    },
    {
      name: "C",
      icon: "/assets/tech/c.svg",
      link: "https://en.cppreference.com/w/c",
    },
    {
      name: "Java",
      icon: "/assets/tech/java.svg",
      link: "https://www.java.com/en/",
    },
    {
      name: "Python",
      icon: "/assets/tech/python.svg",
      link: "https://www.python.org/",
    },
    {
      name: "PHP",
      icon: "/assets/tech/php.png",
      link: "https://www.php.net/",
    },
  ],
  frameworks: [
    {
      name: "Next.js",
      icon: "/assets/tech/nextjs.svg",
      link: "https://nextjs.org/",
    },
    {
      name: "TailwindCSS",
      icon: "/assets/tech/tailwindcss.svg",
      link: "https://tailwindcss.com/",
    },
    {
      name: "Express.js",
      icon: "/assets/tech/expressjs.png",
      link: "https://expressjs.com/",
    },
    {
      name: "Flutter",
      icon: "/assets/tech/flutter.svg",
      link: "https://flutter.dev/",
    },
  ],
  libraries: [
    {
      name: "React",
      icon: "/assets/tech/react.svg",
      link: "https://react.dev/",
    },
    {
      name: "Three.js",
      icon: "/assets/tech/threejs.svg",
      link: "https://threejs.org/",
    },
    {
      name: "Styled-Components",
      icon: "/assets/tech/styled-components.png",
      link: "https://styled-components.com/",
    },
    {
      name: "Framer-motion",
      icon: "/assets/tech/framer.svg",
      link: "https://www.framer.com/motion/",
    },
    {
      name: "NextAuth.js",
      icon: "/assets/tech/nextauthjs.png",
      link: "https://next-auth.js.org/",
    },
    {
      name: "Prisma",
      icon: "/assets/tech/prisma.svg",
      link: "https://www.prisma.io/",
    },
  ],
  tools: [
    {
      name: "Git",
      icon: "/assets/tech/git.svg",
      link: "https://git-scm.com/",
    },
    {
      name: "Github",
      icon: "/assets/icons/github.svg",
      link: "https://github.com/",
    },
    {
      name: "Postman",
      icon: "/assets/tech/postman.svg",
      link: "https://www.postman.com/",
    },
    {
      name: "Figma",
      icon: "/assets/tech/figma.svg",
      link: "https://www.figma.com/",
    },
    {
      name: "Docker",
      icon: "/assets/tech/docker.svg",
      link: "https://www.docker.com/",
    },
  ],
  environments: [
    {
      name: "Node.js",
      icon: "/assets/tech/nodejs.svg",
      link: "https://nodejs.org/en",
    },
    {
      name: "Yarn",
      icon: "/assets/tech/yarn.svg",
      link: "https://yarnpkg.com/",
    },
  ],
  databases: [
    {
      name: "MongoDB",
      icon: "/assets/tech/mongodb.svg",
      link: "https://www.mongodb.com/",
    },
    {
      name: "Firebase",
      icon: "/assets/tech/firebase.svg",
      link: "https://firebase.google.com/",
    },
    {
      name: "MySQL",
      icon: "/assets/tech/my-sql.png",
      link: "https://www.mysql.com/",
    },
  ],
};

const experiences = [
  {
    title: "Junior Php Developer",
    company_name: "Techoriginator",
    icon: "/assets/company/TPC.png",
    iconBg: "#E6DEDD",
    date: "January 2025 - June 2025",
    points: [
      "Gained hands-on experience in full-stack web development over 6 months, focusing on both front-end and back-end technologies.",
      "Developed and maintained web applications using PHP, integrating with MySQL databases.",
      "Improved UI/UX using HTML, CSS, JavaScript, and Bootstrap to ensure responsive design across all devices.",
      "Worked on SEO optimization techniques to enhance website visibility and performance.",
      "Collaborated with the team to understand project requirements and deliver clean, efficient code.",
    ],
  },

  {
    title: "Frontend Web Developer",
    company_name: "MAKEINDAS",
    icon: "/assets/company/VMukti.png",
    iconBg: "#E6DEDD",
    date: "June 2024 - August 2022",
    points:[
      "During my three-month internship at MAKEINDAS, located within the Banaras Hindu University (BHU) campus, I had the unique opportunity to delve deep into the world of web development.",
      "This offline internship provided a hands-on experience that allowed me to apply my theoretical knowledge in real-world projects, while also expanding my skill set in a dynamic and collaborative environment.",
      "Developed high-performance, responsive web applications, resulting in an 80% improvement in page load times and a 50% increase in site speed scores.",
      "Implemented smooth animations and responsive designs, enhancing user engagement and reducing bounce rates by 30%.",
    ],
  },

  {
    title: "Web Development Intern",
    company_name: "Internshala ",
    icon: "/assets/company/TATA-Motors.png",
    iconBg: "#E6DEDD",
    date: "August 2023 - October 2023",
    points: [
    "Seeking an 8-week internship to gain hands-on experience in full-stack web development.",
    "Working on both frontend and backend projects using technologies like React.js, Node.js, and Express.js.",
    "Building responsive and user-friendly interfaces with modern frameworks and libraries.",
    "Collaborating with mentors and peers to enhance coding skills and project efficiency.",
    "Applying best practices in web development to deliver optimized and scalable solutions."
  ],
  },
];

const testimonials = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
    name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Rick does.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];

const projects = [
  {
    name: "Fake News Detection",
    description:
      "Synthetica's advanced neural network cuts through digital deception. Analyze text, URLs, and images to reveal manipulation, verify sources, and receive a multi-layered authenticity report in seconds. Step into a clearer reality.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: "/assets/projects/ChatBot.png",
    source_code_link: "https://github.com/Priyanshu-kumar5511",
    deployed_link: "https://fakenews-ruby.vercel.app/",
  },
  {
    name: "Amazon Website",
    description:
      "Creating an Amazon Clone using HTML, CSS, and JavaScript involves several steps to replicate the look and functionality of the Amazon website. Here is a brief overview of the process:",
    tags: [
      {
        name: "next.js",
        color: "blue-text-gradient",
      },
      {
        name: "styled-components",
        color: "green-text-gradient",
      },
      {
        name: "three.js",
        color: "pink-text-gradient",
      },
      {
        name: "prisma",
        color: "orange-text-gradient",
      },
      {
        name: "framer-motion",
        color: "yellow-text-gradient",
      },
    ],
    image: "/assets/projects/amazon.jpg",
    source_code_link: "https://github.com/Priyanshu-kumar5511",
    deployed_link: "https://satyamshorrf.github.io/Amazon/",
  },
  {
    name: "Sasyarekha",
    description:
      "Rooted in India’s eco-conscious heritage, Sasyarekha blends modern writing with sustainability. Our seed-embedded stationery lets your words grow into life — made in India, inspired by nature, crafted for tomorrow.",
    tags: [
      {
        name: "typescript",
        color: "blue-text-gradient",
      },
      {
        name: "3D-Models",
        color: "green-text-gradient",
      },
      {
        name: "tailwindcss",
        color: "pink-text-gradient",
      },
      {
        name: "node.js",
        color: "orange-text-gradient",
      },
      {
        name: "tanstack/react-query",
        color: "yellow-text-gradient",
      },
      {
        name: "OpenAI",
        color: "white-text-gradient",
      },
      {
        name: "Elevenlabs",
        color: "green-text-gradient",
      },
      {
        name: "react/react-fiber",
        color: "blue-text-gradient",
      },
    ],
    image: "/assets/projects/AI-Girlfriend.png",
    source_code_link:
      "https://github.com/Priyanshu-kumar5511",
    deployed_link:
      "https://sasyarekha.gt.tc/index.php/",
  },
  {
    name: "lazarev ",
    description:
      "The Lazarev website clone is a recreated version of the Lazarev digital product design agency's website, often developed for practice or showcasing frontend development skills. It features elegant design, intricate animations, and interactivity, built using technologies like HTML, CSS, and JavaScript. Some clones highlight specific offerings, such as showcasing unique cinematography equipment or simulating the agency's focus on engaging user experiences and business growth!",
    tags: [
      {
        name: "typescript",
        color: "blue-text-gradient",
      },
      {
        name: "3D-Models",
        color: "green-text-gradient",
      },
      {
        name: "tailwindcss",
        color: "pink-text-gradient",
      },
      {
        name: "node.js",
        color: "orange-text-gradient",
      },
      {
        name: "tanstack/react-query",
        color: "yellow-text-gradient",
      },
      {
        name: "OpenAI",
        color: "white-text-gradient",
      },
      {
        name: "Elevenlabs",
        color: "green-text-gradient",
      },
      {
        name: "react/react-fiber",
        color: "blue-text-gradient",
      },
    ],
    image: "/assets/projects/lazarev.png",
    source_code_link:
      "https://github.com/Priyanshu-kumar5511",
    deployed_link:
      "https://satyamshorrf.github.io/lazarev/",
  },
  {
    name: "3D Animated Website",
    description:
      "Creating a 3D animated website using HTML, CSS, and JavaScript involves combining advanced CSS properties like transform and perspective with JavaScript for interactivity. For scrolling animations, libraries like Three.js or Canvas are commonly used to achieve smooth 3D effects. Such projects can include interactive 3D models, immersive environments, or dynamic effects like rotating objects and scrolling scenes. Examples include creating 3D rooms or implementing engaging scrolling animations for websites!",
    tags: [
      {
        name: "typescript",
        color: "blue-text-gradient",
      },
      {
        name: "3D-Models",
        color: "green-text-gradient",
      },
      {
        name: "tailwindcss",
        color: "pink-text-gradient",
      },
      {
        name: "node.js",
        color: "orange-text-gradient",
      },
      {
        name: "tanstack/react-query",
        color: "yellow-text-gradient",
      },
      {
        name: "OpenAI",
        color: "white-text-gradient",
      },
      {
        name: "Elevenlabs",
        color: "green-text-gradient",
      },
      {
        name: "react/react-fiber",
        color: "blue-text-gradient",
      },
    ],
    image: "/assets/projects/3D-Animated.png",
    source_code_link:
      "https://github.com/Priyanshu-kumar5511",
    deployed_link:
      "https://3-d-animated-website-ochre.vercel.app",
  },
  {
    name: "ThreeJS Landing Page",
    description:
      
"Creating a financial website using Three.js can involve incorporating interactive 3D models to visualize data, like dynamic graphs, pie charts, or financial trends. Three.js is a JavaScript library that simplifies creating WebGL-powered 3D graphics in the browser. For example, you could develop a 3D dashboard with rotating charts or interactive models that represent market behavior, enabling users to interact with financial data in an immersive way. The library's versatility allows for lightweight yet visually stunning implementations suitable for various financial use cases!",
    tags: [
      {
        name: "typescript",
        color: "blue-text-gradient",
      },
      {
        name: "3D-Models",
        color: "green-text-gradient",
      },
      {
        name: "tailwindcss",
        color: "pink-text-gradient",
      },
      {
        name: "node.js",
        color: "orange-text-gradient",
      },
      {
        name: "tanstack/react-query",
        color: "yellow-text-gradient",
      },
      {
        name: "OpenAI",
        color: "white-text-gradient",
      },
      {
        name: "Elevenlabs",
        color: "green-text-gradient",
      },
      {
        name: "react/react-fiber",
        color: "blue-text-gradient",
      },
    ],
    image: "/assets/projects/ThreeJS.png",
    source_code_link:
      "https://github.com/Priyanshu-kumar5511",
    // deployed_link:
    //   "https://landing-page-three-js-eight,
  },
  // {
  //   name: "TPC Madhepura",
  //   description:
  //     "As a 2nd-year BCA student, you can create a Friend Circle website using HTML, CSS, and JavaScript. This project can allow users to connect with their friends and display their social media profiles. Key features can include: Profile Cards: Use HTML and CSS to design individual profile cards with each friend's name, picture, and social media icons linked to their accounts; Add Friends Feature: Implement a feature to add friends using a form and a Friends Mapping structure in JavaScript or backend logic; Responsive Design: Ensure the website works across devices using media queries and responsive layouts; Theme Customization: Allow users to customize the look of the website with light/dark themes; Interactive Features: Use JavaScript for animations, interactive menus, or showing/hiding details dynamically. This project can serve as a practical introduction to web development concepts and enhance your skills!",
  //   tags: [
  //     {
  //       name: "typescript",
  //       color: "blue-text-gradient",
  //     },
  //     {
  //       name: "3D-Models",
  //       color: "green-text-gradient",
  //     },
  //     {
  //       name: "tailwindcss",
  //       color: "pink-text-gradient",
  //     },
  //     {
  //       name: "node.js",
  //       color: "orange-text-gradient",
  //     },
  //     {
  //       name: "tanstack/react-query",
  //       color: "yellow-text-gradient",
  //     },
  //     {
  //       name: "OpenAI",
  //       color: "white-text-gradient",
  //     },
  //     {
  //       name: "Elevenlabs",
  //       color: "green-text-gradient",
  //     },
  //     {
  //       name: "react/react-fiber",
  //       color: "blue-text-gradient",
  //     },
  //   ],
  //   image: "/assets/projects/TPC-Madhepura.png",
  //   source_code_link:
  //     "https://github.com/satyamshorrf/TPC-Madhepura",
  //   deployed_link:
  //     "https://tpc-madhepura.vercel.app",
  // },
  // {
  //   name: "Responsive Construction Website",
  //   description:
  // "Responsive Construction Website Design Using HTML CSS And JavaScript - Contains animations when scrolling. - Smooth scrolling in each section. - Developed first with the Mobile First methodology, then for desktop. - Compatible with all mobile devices and with a beautiful and pleasant user interface.",
  //   tags: [
  //     {
  //       name: "typescript",
  //       color: "blue-text-gradient",
  //     },
  //     {
  //       name: "3D-Models",
  //       color: "green-text-gradient",
  //     },
  //     {
  //       name: "tailwindcss",
  //       color: "pink-text-gradient",
  //     },
  //     {
  //       name: "node.js",
  //       color: "orange-text-gradient",
  //     },
  //     {
  //       name: "tanstack/react-query",
  //       color: "yellow-text-gradient",
  //     },
  //     {
  //       name: "OpenAI",
  //       color: "white-text-gradient",
  //     },
  //     {
  //       name: "Elevenlabs",
  //       color: "green-text-gradient",
  //     },
  //     {
  //       name: "react/react-fiber",
  //       color: "blue-text-gradient",
  //     },
  //   ],
  //   image: "/assets/projects/construction.png",
  //   source_code_link:
  //     "https://github.com/satyamshorrf/Responsive-Construction-Website",
  //   deployed_link:
  //     "https://satyamshorrf.github.io/Responsive-Construction-Website/",
  // },
];

const socials = [
  {
    id: "github",
    icon: <GithubIcon />,
    link: "https://github.com/Priyanshu-kumar5511",
  },
  {
    id: "linkedin",
    icon: <LinkedInIcon />,
    link: "www.linkedin.com/in/priyanshu-kumar-maurya-31174828a",
  },
  {
    id: "x",
    icon: <XIcon />,
    link: "https://twitter.com/",
  },
  {
    id: "instagram",
    icon: <InstagramIcon />,
    link: "https://www.instagram.com/priyanshu_maurya.55?igsh=amtwaWxjeDVyYWJ6",
  },
];

const heroTexts = [
  "React/Next.js developer",
  500,
  "Full-Stack developer",
  500,
  "Frontend developer",
  500,
  "Backend developer",
  500,
  "Mechanical Engineer",
  500,
  "Automobile Engineer",
  500,
  "Quality Engineer",
  500,
];

export {
  navLinks,
  services,
  technologies,
  experiences,
  testimonials,
  projects,
  socials,
  heroTexts,
};
