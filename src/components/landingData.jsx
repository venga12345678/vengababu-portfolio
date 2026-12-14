
import { projectVisuals } from "./projectVisuals";
const photo = (id) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=82`;

export const images = {
  service1: `${import.meta.env.BASE_URL}images/microservices.webp`,
service2: `${import.meta.env.BASE_URL}images/api.webp`,

project1: projectVisuals.project1,

project2: projectVisuals.project2,

project3: projectVisuals.project3,

project4: projectVisuals.project4,

  about1: photo("photo-1515879218367-8466d910aaa4"),
  about2: `${import.meta.env.BASE_URL}images/Screenshot%202026-12-10%20185821.png`,

 banner: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1920&q=90",

  blog1: photo("photo-1556761175-b413da4baf72"),
  blog2: photo("photo-1524758631624-e2822e304c36"),
  blog3: photo("photo-1519389950473-47ba0277781c"),
};

export const profile = {
  name: "Vengababu",
  role: "Python Full Stack Developer",
  email: "vengababukethineni123@gmail.com",
  phone: "+91 6304429648",
  location: "Nellore, India",
  availability: "Open to relocate",

  github: "https://github.com/venga12345678",

  linkedin:
    "https://www.linkedin.com/in/vengababu-kethineni-8173b431b/",

  hackerrank:
    "https://www.hackerrank.com/profile/2201600150mca",

  leetcode:
    "https://leetcode.com/u/venga143/",
};
export const stats = [
  {
    value: 1.5,
    suffix: "+",
    label: "Years of Client-Project Experience",
  },
  {
    value: 5,
    suffix: "",
    label: "REST Microservices Developed",
  },
  {
    value: 40,
    suffix: "+",
    label: "REST API Endpoints",
  },
  {
    value: 13,
    suffix: "",
    label: "Database Models Developed",
  },
];

export const statsAreSamples = false;


export const projects = [
  {
    title: "Inventory Management System",

    category: "Backend Microservices",

    tags: [
      "Python",
      "Django",
      "Microservices",
    ],

    image: "project1",

    description:
      "A distributed inventory management system built using five Django REST microservices, an API Gateway, 40+ REST API endpoints, JWT authentication and Docker containerization.",
  },

  {
    title: "Food & Grocery Delivery Platform",

    category: "Multi-role Backend",

    tags: [
      "Django",
      "MySQL",
      "Razorpay",
    ],

    image: "project2",

    description:
      "A multi-role food and grocery delivery platform supporting customer, merchant, delivery partner and administrator workflows with secure authentication, order management and Razorpay payment integration.",
  },

  {
    title: "RAG APIs Chart Board",

    category: "AI-integrated Backend",

    tags: [
      "Python",
      "RAG",
      "LLM",
    ],

    image: "project3",

    description:
      "A backend application integrating Retrieval-Augmented Generation and Large Language Models for document-based question answering, intelligent responses and chart-related REST APIs.",
  },

  {
  title: "Online Coding & Assessment Platform",

  category: "Full Stack Development",

  image: "project4",

  tags: [
    "Python",
    "Django",
    "REST APIs",
    "MySQL",
    "Docker",
  ],
  description:
    "An online coding platform designed for programming practice, coding assessments, automated test case evaluation and student performance tracking.",
},
];


export const feedback = [
  {
    name: "Sample feedback 01",
    role: "Project communication",
    quote:
      "Clear communication and careful attention to the interface can make a development project easier to manage.",
  },
  {
    name: "Sample feedback 02",
    role: "Website performance",
    quote:
      "A fast and well-organized website helps visitors find information and complete tasks with confidence.",
  },
  {
    name: "Sample feedback 03",
    role: "Development process",
    quote:
      "A collaborative approach, regular updates and thoughtful testing help create a better digital product.",
  },
];

export const blogs = [
  {
    title: "Growing a Business with Web Technology",
    category: "Business Growth",
    image: "blog1",
    description:
      "Start with a clear customer problem, then build a small, measurable digital experience. Improve it through feedback, analytics and accessible design.",
  },
  {
    title: "Finding the Balance Between Design and Usability",
    category: "Product Design",
    image: "blog2",
    description:
      "Use clear visual hierarchy, consistent navigation and readable typography. Validate your interface with practical user tasks.",
  },
  {
    title: "Modern Frontend Practices for Developers",
    category: "Web Development",
    image: "blog3",
    description:
      "Build reusable components, keep bundles small, use semantic HTML and test across devices. Measure performance rather than guessing.",
  },
];


export const technologies = [
  "Python",
  "Django",
  "Django REST Framework",
  "REST APIs",
  "Microservices",
  "Docker",
  "MySQL",
  "SQLite",
  "SQL",
  "HTML5",
  "CSS3",
  "JavaScript",
  "JWT",
  "Postman",
  "Razorpay",
  "RAG",
  "LLM Integration",
  "Git",
  "GitHub",
];
