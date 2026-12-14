
import { useEffect, useRef, useState } from "react";

import { Link, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";

import {
  SiDjango,
  SiDocker,
  SiMysql,
  SiSqlite,
  SiPostman,
  SiRazorpay,
  SiTailwindcss,
  SiVite,
} from "react-icons/si";
import {
  FiArrowUpRight,
  FiArrowLeft,
  FiArrowRight,
  FiCheckCircle,
  FiMenu,
  FiX,
  FiCode,
} from "react-icons/fi";
import {
  FaReact,
  FaPython,
  FaJava,
  FaDatabase,
  FaJs,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
} from "react-icons/fa";

import {
  images,
  projects,
  profile,
} from "../components/landingData";
import { projectCodeVisuals } from "../components/projectVisuals";

import { Footer } from "../components/LandingSections";

import "./ProjectDetails.css";




const projectDetails = {

  // ========================================
  // PROJECT 1 - INVENTORY MANAGEMENT SYSTEM
  // ========================================

  project1: {
    client: "Client",

    solution: "Backend Microservices Development",

    timeline: "1 Week",

    industry: "Inventory & Warehouse Management",

    overview: [
      "The Inventory Management System is a distributed backend application developed using Python, Django and Django REST Framework. The system is designed to manage inventory operations, product information, warehouse activities, stock allocation and shipment workflows through independent microservices.",

      "The application consists of five REST microservices, supported by a separate API Gateway. It includes more than 40 REST API endpoints and 13 data models, providing structured communication between individual backend services.",

      "The system implements JWT authentication, role-based permissions and an account approval workflow for administrators, suppliers and users. Docker containerization supports service portability and deployment handover.",
    ],

    challenge:
      "The major challenge was coordinating authentication, product management, warehouse inventory, stock movements and shipment operations across independent backend services. Maintaining consistent business rules and secure communication between multiple services required a structured microservices architecture.",

    solutionText:
      "Developed five independent Django REST microservices for Authentication, Product, Warehouse, Stock Movement and Shipment, supported by a separate API Gateway. Implemented JWT authentication, role-based permissions, DRF serializers, internal HTTP communication and Docker containerization to support modular backend development.",

    features: [
      "Five Independent REST Microservices",

      "40+ REST API Endpoints",

      "13 Database Models",

      "Centralized API Gateway",

      "JWT Authentication",

      "Role-Based Access Control",

      "Admin, Supplier and User Roles",

      "Account Approval Workflow",

      "Product and Shopping Cart APIs",

      "Warehouse Inventory Management",

      "Stock Allocation and Movement",

      "Order and Shipment Workflows",

      "Inter-service HTTP Communication",

      "Docker Containerization",

      "REST API Testing Using Postman",
    ],

    technologies: [
      "Python",
      "Django",
      "Django REST Framework",
      "REST APIs",
      "Microservices",
      "API Gateway",
      "SQLite",
      "JWT",
      "Docker",
      "Postman",
      "Git",
      "GitHub",
    ],
  },

  // ========================================
  // PROJECT 2 - FOOD & GROCERY DELIVERY
  // ========================================

  project2: {
    client: "Client",

    solution: "Multi-role Backend Development",

    timeline: "2 Weeks",

    industry: "Food & Grocery Delivery",

    overview: [
      "The Food & Grocery Delivery Platform is a multi-role backend application developed using Python, Django, Django REST Framework and MySQL. The platform supports customer, merchant, delivery partner and administrator operations through dedicated REST API endpoints.",

      "The application manages order-processing workflows, delivery assignments, user authentication and dashboard-related operations. Each user role interacts with the platform through its corresponding backend functionalities.",

      "Razorpay payment integration supports online payment workflows, while MySQL-backed CRUD operations provide structured data management. API functionality and integration behaviour were tested using Postman.",
    ],

    challenge:
      "The primary challenge was managing multiple user roles and coordinating order processing, merchant operations, delivery assignments and payment integration. The backend needed consistent business rules and secure access to role-specific functionalities.",

    solutionText:
      "Developed role-specific REST APIs for customers, merchants, delivery partners and administrators. Implemented authentication, order-processing business rules, MySQL-backed CRUD operations and Razorpay payment integration. Used Postman to test API responses and identify integration issues.",

    features: [
      "Multi-role Backend Architecture",

      "Customer Module APIs",

      "Merchant Module APIs",

      "Delivery Partner Module APIs",

      "Administrator Module APIs",

      "User Authentication",

      "Role-Based Application Workflows",

      "Order Processing and Management",

      "Delivery Partner Assignments",

      "Dashboard-related APIs",

      "Razorpay Payment Integration",

      "MySQL Database Integration",

      "CRUD Operations",

      "API Testing Using Postman",
    ],

    technologies: [
      "Python",
      "Django",
      "Django REST Framework",
      "REST APIs",
      "MySQL",
      "SQL",
      "Razorpay",
      "Postman",
      "Git",
      "GitHub",
    ],
  },

  // ========================================
  // PROJECT 3 - RAG APIs CHART BOARD
  // ========================================

  project3: {
    client: "Client",

    solution: "RAG and LLM Backend Integration",

    timeline: "1 Week",

    industry: "Intelligent Applications & Analytics",

    overview: [
      "The RAG APIs Chart Board is an intelligent backend application that integrates Retrieval-Augmented Generation and Large Language Models to support document-based question answering.",

      "The system retrieves relevant information from document content and provides that information to the language model as contextual input. This approach helps generate responses grounded in the available document information rather than relying entirely on the language model's existing knowledge.",

      "The project also includes chart-related REST API endpoints and LLM integration features. API responses and integration behaviour were tested and debugged to support the application's backend functionality.",
    ],

    challenge:
      "The major challenge was connecting document retrieval, contextual information processing, language model integration and REST API communication. Generating responses grounded in document information required reliable interaction between retrieval and generation components.",

    solutionText:
      "Developed document-based question-answering APIs using Retrieval-Augmented Generation and LLM integration. Implemented retrieval-based context handling, contributed chart-related endpoints and tested API responses to identify and resolve integration issues.",

    features: [
      "Document-Based Question Answering",

      "Retrieval-Augmented Generation",

      "Relevant Document Content Retrieval",

      "Context-Based Response Generation",

      "Large Language Model Integration",

      "Backend REST API Development",

      "Document-Grounded Responses",

      "Chart-related API Endpoints",

      "Structured API Responses",

      "API Testing and Validation",

      "Integration Debugging",
    ],

    technologies: [
      "Python",
      "REST APIs",
      "RAG",
      "LLM Integration",
      "JSON",
      "Postman",
      "Git",
    ],
  },

  // ========================================
  // PROJECT 4 - PERSONAL DEVELOPER PORTFOLIO
  // ========================================

project4: {

  client: "Coding & Assessment Platform",

  solution: "Python Full Stack Development",

  timeline: "1 Day",

  industry: "Education & Technology",

  overview: [

    "The Online Coding and Assessment Platform is designed to provide an interactive programming environment where users can practice coding problems, participate in assessments and evaluate their programming skills.",

    "The proposed platform combines a browser-based code editor, backend REST APIs, database management and automated test case evaluation to support structured programming practice and performance monitoring.",

  ],

  challenge:
    "The primary challenge is executing user-submitted programs securely, evaluating solutions against predefined test cases and managing multiple coding submissions while maintaining application reliability and performance.",

  solutionText:
    "A modular backend architecture using Python and Django can support problem management, authentication, coding submissions and result processing through REST APIs. Isolated code execution environments can provide controlled program evaluation with appropriate resource and time limits.",

  features: [

    "User registration and authentication",

    "Programming problem management",

    "Interactive online code editor",

    "Automated test case evaluation",

    "Coding assessments and submissions",

    "Student performance tracking",

    "Submission history and results",

    "Role-based access management",

    "Secure isolated code execution",

  ],

  technologies: [

    "Python",

    "Django",

    "Django REST Framework",

    "React js",

    "Tailwind css",

    "JavaScript",

    "MySQL",

    "Docker",

    "Git",

  ],

},
};



// ========================================
// TECHNOLOGY ICONS
// ========================================


const technologyIcons = {
  Python: FaPython,

  Django: SiDjango,

  "Django REST Framework": SiDjango,

  "REST APIs": FiCode,

  Microservices: FiCode,

  "API Gateway": FiCode,

  Docker: SiDocker,

  MySQL: SiMysql,

  SQLite: SiSqlite,

  SQL: FaDatabase,

  JWT: FiCode,

  Postman: SiPostman,

  Razorpay: SiRazorpay,

  RAG: FiCode,

  "LLM Integration": FiCode,

  React: FaReact,

  JavaScript: FaJs,

  HTML5: FaHtml5,

  CSS3: FaCss3Alt,

  "Tailwind CSS": SiTailwindcss,

  "Framer Motion": FiCode,

  "React Router": FaReact,

  "React Toastify": FaReact,

  Vite: SiVite,

  Git: FaGitAlt,

  GitHub: FaGitAlt,

  JSON: FiCode,

  SVG: FiCode,
};


// ========================================
// REUSABLE ANIMATED TEXT
// ========================================

function AnimatedText({
  children,
  className = "",
  as: Tag = "div",
  delay = 0,
  direction = 1,
}) {
  return (
    <Tag
      className={`pd-reveal ${className}`}
      data-pd-reveal
      data-delay={delay}
      data-direction={direction}
    >
      <span className="pd-reveal-inner">
        {children}
      </span>
    </Tag>
  );
}

// ========================================
// SCROLL DIRECTION TEXT ANIMATION
// ========================================

function useProjectAnimations(
  pageRef,
  projectId,
  reduceMotion
) {
  useEffect(() => {
    const page = pageRef.current;

    if (
      !page ||
      reduceMotion ||
      !window.IntersectionObserver ||
      !Element.prototype.animate
    ) {
      return;
    }

    let previousScroll = window.scrollY;
    let scrollDirection = 1;

    const runningAnimations = new Map();

    // DETECT SCROLL DIRECTION

    function detectDirection() {
      const currentScroll = window.scrollY;

      if (currentScroll !== previousScroll) {
        scrollDirection =
          currentScroll > previousScroll ? 1 : -1;
      }

      previousScroll = currentScroll;
    }

    window.addEventListener(
      "scroll",
      detectDirection,
      { passive: true }
    );

    // OBSERVE TEXT ELEMENTS

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const element = entry.target;

          const text = element.querySelector(
            ".pd-reveal-inner"
          );

          if (!text) return;

          runningAnimations.get(element)?.cancel();

          if (!entry.isIntersecting) {
            runningAnimations.delete(element);
            return;
          }

          const direction =
            Number(element.dataset.direction || 1) *
            scrollDirection;

          const isHero = element.classList.contains(
            "pd-heading-line"
          );

          const distance = isHero
            ? text.offsetHeight * 1.05
            : 40;

          // PLAY TEXT REVEAL ANIMATION

          const animation = text.animate(
            [
              {
                transform: `translateY(${
                  direction * distance
                }px)`,

                opacity: isHero ? 1 : 0.45,
              },

              {
                transform: "translateY(0)",
                opacity: 1,
              },
            ],

            {
              duration: isHero ? 1200 : 950,

              delay: Number(
                element.dataset.delay || 0
              ),

              easing:
                "cubic-bezier(0.22, 1, 0.36, 1)",

              fill: "backwards",
            }
          );

          runningAnimations.set(
            element,
            animation
          );
        });
      },

      {
        threshold: 0.15,
      }
    );

    const elements = page.querySelectorAll(
      "[data-pd-reveal]"
    );

    elements.forEach((element) => {
      observer.observe(element);
    });

    // CLEANUP

    return () => {
      observer.disconnect();

      window.removeEventListener(
        "scroll",
        detectDirection
      );

      runningAnimations.forEach((animation) => {
        animation.cancel();
      });
    };
  }, [pageRef, projectId, reduceMotion]);
}

// ========================================
// CONTINUOUS TECHNOLOGY MARQUEE
// ========================================

function TechnologyStack({ technologies = [] }) {
  if (!technologies.length) return null;

  return (
    <section className="pd-stack-section">

      <div className="pd-container">

        <AnimatedText className="pd-section-label">

          <span className="pd-label-dot" />

          Technology Stack

        </AnimatedText>

      </div>

      <div className="pd-marquee">

        <div className="pd-marquee-track">

          {/* FIRST TECHNOLOGY GROUP */}

          <div className="pd-marquee-group">

            {technologies.map((technology) => {
              const Icon =
                technologyIcons[technology] || FiCode;

              return (
                <div
                  className="pd-tech-item"
                  key={technology}
                >

                  <Icon className="pd-tech-icon" />

                  <span>{technology}</span>

                </div>
              );
            })}

          </div>

          {/* DUPLICATE FOR SEAMLESS SCROLL */}

          <div
            className="pd-marquee-group"
            aria-hidden="true"
          >

            {technologies.map((technology) => {
              const Icon =
                technologyIcons[technology] || FiCode;

              return (
                <div
                  className="pd-tech-item"
                  key={`copy-${technology}`}
                >

                  <Icon className="pd-tech-icon" />

                  <span>{technology}</span>

                </div>
              );
            })}

          </div>

        </div>

      </div>

    </section>
  );
}

// ========================================
// PROJECT DETAILS PAGE
// ========================================

function ProjectDetails() {
  const { projectId } = useParams();
  const overviewCodeImage =
  projectCodeVisuals[projectId] ||
  projectCodeVisuals.project1;

  const pageRef = useRef(null);

  const reduceMotion = useReducedMotion();



  const projectIndex = projects.findIndex(
    (item) => item.image === projectId
  );

  const project = projects[projectIndex];

  const details = projectDetails[projectId];

  // PREVIOUS AND NEXT PROJECTS

  const previousProject =
    projects[
      (projectIndex - 1 + projects.length) %
        projects.length
    ];

  const nextProject =
    projects[
      (projectIndex + 1) % projects.length
    ];

  // SCROLL TO TOP WHEN PROJECT CHANGES

useEffect(() => {
  window.scrollTo({
    top: 0,
    behavior: "instant",
  });

  document.title = project
    ? `${project.title} | ${profile.name}`
    : "Project Not Found";

}, [projectId, project]);

  // INITIALIZE TEXT ANIMATIONS

  useProjectAnimations(
    pageRef,
    projectId,
    reduceMotion
  );

  // INVALID PROJECT URL

  if (!project || !details) {
    return (
      <div className="pd-not-found">

        <h1>Project Not Found</h1>

        <a href="/projects">
          Back to Portfolio
        </a>

      </div>
    );
  }

  return (
   <div
  className="project-details-page"
  data-project={projectId}
  ref={pageRef}
  id="home"
>

      {/* ========================================
          NAVIGATION BAR
      ======================================== */}

      <Navbar />

      <main key={projectId}>

        {/* ========================================
            PROJECT HERO SECTION
        ======================================== */}

        <section className="pd-hero">

          <div className="pd-container pd-hero-inner">

            <div className="pd-hero-left">

              <AnimatedText className="pd-section-label">

                <span className="pd-label-dot" />

                Case Study

              </AnimatedText>

              <h1
                className="pd-hero-heading"
                aria-label="Project Overview Details"
              >

                <AnimatedText
                  as="span"
                  className="pd-heading-line"
                  direction={-1}
                >

                  Project

                </AnimatedText>

                <AnimatedText
                  as="span"
                  className="pd-heading-line"
                  direction={1}
                  delay={150}
                >

                  Overview

                </AnimatedText>

                <AnimatedText
                  as="span"
                  className="pd-heading-line"
                  direction={-1}
                  delay={300}
                >

                  Details

                </AnimatedText>

              </h1>

            </div>

            {/* BREADCRUMB */}

            <AnimatedText
              className="pd-breadcrumb"
              delay={150}
            >

              <Link to="/">Home</Link>

              <span> / </span>

              <span>Project Details</span>

            </AnimatedText>

          </div>

        </section>

        {/* ========================================
            STICKY PROJECT IMAGE
        ======================================== */}

        <div className="pd-container pd-scroll-story">

          {/* STATIONARY BACKGROUND IMAGE */}

          <div className="pd-sticky-image">

            <img
              src={images[project.image]}
              alt={project.title}
              className="pd-sticky-photo"
            />

          </div>

          {/* ========================================
              CONTENT SCROLLING OVER THE IMAGE
          ======================================== */}

          <div className="pd-scrolling-content">

            {/* PROJECT INFORMATION - ONLY ONCE */}

            <section className="pd-project-information">

              <div className="pd-container pd-info-grid">

                <AnimatedText
                  className="pd-info-item"
                  delay={0}
                >

                  <span className="pd-info-label">
                    Client
                  </span>

                  <strong>{details.client}</strong>

                </AnimatedText>

                <AnimatedText
                  className="pd-info-item"
                  delay={100}
                >

                  <span className="pd-info-label">
                    Solution
                  </span>

                  <strong>{details.solution}</strong>

                </AnimatedText>

                <AnimatedText
                  className="pd-info-item"
                  delay={200}
                >

                  <span className="pd-info-label">
                    Timeline
                  </span>

                  <strong>{details.timeline}</strong>

                </AnimatedText>

                <AnimatedText
                  className="pd-info-item"
                  delay={300}
                >

                  <span className="pd-info-label">
                    Industry
                  </span>

                  <strong>{details.industry}</strong>

                </AnimatedText>

              </div>

            </section>

            {/* ========================================
                PROJECT OVERVIEW - ONLY ONCE
            ======================================== */}

            <section className="pd-overview-section">

              <div className="pd-container">

                <AnimatedText
                  as="h2"
                  className="pd-section-heading"
                >

                  Project Overview

                </AnimatedText>

                <AnimatedText
                  as="h3"
                  className="pd-project-name"
                  delay={100}
                >

                  {project.title}

                </AnimatedText>

                <div className="pd-overview-text">

                  {details.overview.map(
                    (paragraph, index) => (

                      <AnimatedText
                        as="p"
                        key={index}
                        delay={index * 120}
                      >

                        {paragraph}

                      </AnimatedText>

                    )
                  )}

                </div>

                {/* PROJECT IMAGE GALLERY - ONLY ONCE */}

                <div className="pd-gallery">

                  <div className="pd-gallery-image">

                    <img
                      src={images[project.image]}
                      alt={`${project.title} concept image`}
                      loading="lazy"
                    />

                  </div>

                  <div className="pd-gallery-image">

                   <img
  src={overviewCodeImage}
  alt="Project source code preview"
/>

                  </div>

                </div>

              </div>

            </section>

          </div>

        </div>

        {/* ========================================
            THE CHALLENGE & THE SOLUTION
            SOLID BLACK BACKGROUND
        ======================================== */}

        <section className="pd-challenge-section">

          <div className="pd-container">

            <AnimatedText
              as="h2"
              className="pd-section-heading"
            >

              The Challenge &amp; The Solution

            </AnimatedText>

            <div className="pd-challenge-text">

              <AnimatedText as="p">

                {details.challenge}

              </AnimatedText>

              <AnimatedText
                as="p"
                delay={120}
              >

                {details.solutionText}

              </AnimatedText>

            </div>

            {/* PROJECT FEATURES */}

            <div className="pd-feature-grid">

              {details.features.map(
                (feature, index) => (

                  <AnimatedText
                    className="pd-feature"
                    key={feature}
                    delay={index * 80}
                  >

                    <FiCheckCircle />

                    <span>{feature}</span>

                  </AnimatedText>

                )
              )}

            </div>

          </div>

        </section>

        {/* ========================================
            TECHNOLOGY STACK
            RIGHT TO LEFT ANIMATION
        ======================================== */}

        <TechnologyStack
          technologies={details.technologies}
        />

        {/* ========================================
            PREVIOUS AND NEXT PROJECT NAVIGATION
        ======================================== */}

        <section className="pd-project-navigation">

          <div className="pd-container">

            <div className="pd-navigation-inner">

              {/* PREVIOUS PROJECT */}

              <Link
                to={`/project/${previousProject.image}`}
                className="pd-project-nav"
              >

                <span className="pd-nav-circle">

                  <FiArrowLeft />

                </span>

                <div>

                  <p>Previous Project</p>

                  <AnimatedText as="h3">

                    {previousProject.title}

                  </AnimatedText>

                </div>

              </Link>

              {/* ALL PROJECTS */}

              <a
                href="/#portfolio"
                className="pd-all-projects"
              >

                All Projects

              </a>

              {/* NEXT PROJECT */}

              <Link
                to={`/project/${nextProject.image}`}
                className="pd-project-nav pd-next-project"
              >

                <div>

                  <p>Next Project</p>

                  <AnimatedText as="h3">

                    {nextProject.title}

                  </AnimatedText>

                </div>

                <span className="pd-nav-circle">

                  <FiArrowRight />

                </span>

              </Link>

            </div>


          </div>

        </section>

      </main>

      {/* ========================================
          EXISTING FOOTER
      ======================================== */}

      <div className="ls-root">

        <Footer />

      </div>

    </div>
  );
}

export default ProjectDetails;
