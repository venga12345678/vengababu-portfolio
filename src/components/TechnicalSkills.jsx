import React, { useEffect, useRef, useState } from "react";
import {
  SiJira,
  SiSwagger,
  SiJenkins,
  SiPycharm,
  SiRedis,
  SiCelery,
} from "react-icons/si";
import { FaAws } from "react-icons/fa";
import {
  motion,
  useReducedMotion,
  useInView,
} from "framer-motion";

import {
  FiCode,
  FiShield,
  FiChevronLeft,
  FiChevronRight,
  FiTerminal,
  FiPause,
  FiPlay,
} from "react-icons/fi";

import {
  FaPython,
  FaDocker,
  FaDatabase,
  FaCode,
  FaServer,
  FaNetworkWired,
  FaExchangeAlt,
  FaLaptopCode,
  FaKey,
  FaShieldAlt,
  FaUserShield,
  FaCreditCard,
  FaBrain,
  FaRobot,
  FaChartBar,
  FaBolt,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaSitemap,
  FaPaperPlane,
  FaFileCode,
} from "react-icons/fa";

import "./TechnicalSkills.css";

// ==========================================
// TECHNOLOGY ICONS AND FALLBACK PICTURES
// ==========================================

const pictures = {
  python: {
    logo: "python/python-original.svg",
    icon: FaPython,
    color: "#3776ab",
  },

  django: {
    logo: "django/django-plain.svg",
    icon: FaServer,
    color: "#44b78b",
    light: true,
  },

  sql: {
    type: "database",
    icon: FaDatabase,
    color: "#65b5e8",
  },

  api: {
    type: "api",
    icon: FaNetworkWired,
    color: "#00e9bd",
  },

  docker: {
    logo: "docker/docker-original.svg",
    icon: FaDocker,
    color: "#2496ed",
  },

  javascript: {
    logo: "javascript/javascript-original.svg",
    icon: FaJsSquare,
    color: "#f7df1e",
  },

  drf: {
    logo: "djangorest/djangorest-original.svg",
    icon: FaNetworkWired,
    color: "#44b78b",
  },

  orm: {
    icon: FaDatabase,
    color: "#61c5e8",
  },

 

  json: {
    logo: "json/json-original.svg",
    icon: FaFileCode,
    color: "#f7d354",
  },

  fastapi: {
    logo: "fastapi/fastapi-original.svg",
    icon: FaBolt,
    color: "#009688",
  },

  html: {
    logo: "html5/html5-original.svg",
    icon: FaHtml5,
    color: "#e34f26",
  },

  css: {
    logo: "css3/css3-original.svg",
    icon: FaCss3Alt,
    color: "#1572b6",
  },

  responsive: {
    icon: FaLaptopCode,
    color: "#65b5e8",
  },

  integration: {
    icon: FaExchangeAlt,
    color: "#00d5ae",
  },

  mysql: {
    logo: "mysql/mysql-original.svg",
    icon: FaDatabase,
    color: "#00758f",
    light: true,
  },

  sqlite: {
    logo: "sqlite/sqlite-original.svg",
    icon: FaDatabase,
    color: "#44a7d7",
    light: true,
  },

  migrations: {
    type: "migration",
    icon: FaDatabase,
    color: "#66b5ed",
  },

  postgresql: {
    logo: "postgresql/postgresql-original.svg",
    icon: FaDatabase,
    color: "#6998c4",
  },

  microservices: {
    type: "network",
    icon: FaSitemap,
    color: "#00e9bd",
  },

  gateway: {
    type: "api",
    icon: FaNetworkWired,
    color: "#76b7ed",
  },

  communication: {
    icon: FaExchangeAlt,
    color: "#65b5e8",
  },

  jwt: {
    icon: FaKey,
    color: "#efbc54",
  },

  oauth: {
    icon: FaShieldAlt,
    color: "#579ce8",
  },

  rbac: {
    icon: FaUserShield,
    color: "#00c9a7",
  },

  razorpay: {
    logo: "razorpay/razorpay-original.svg",
    icon: FaCreditCard,
    color: "#528af2",
  },

  rag: {
    icon: FaBrain,
    color: "#ae8bff",
  },

  llm: {
    icon: FaRobot,
    color: "#53d2bb",
  },

  chart: {
    type: "chart",
    icon: FaChartBar,
    color: "#00e9bd",
  },

  git: {
    logo: "git/git-original.svg",
    icon: FaGitAlt,
    color: "#f05032",
  },

  github: {
    logo: "github/github-original.svg",
    icon: FaGithub,
    color: "#ffffff",
    light: true,
  },

  postman: {
    logo: "postman/postman-original.svg",
    icon: FaPaperPlane,
    color: "#ff6c37",
  },

  vscode: {
    logo: "vscode/vscode-original.svg",
    icon: FaCode,
    color: "#007acc",
  },
  jira: {
  logo: "jira/jira-original.svg",
  icon: SiJira,
  color: "#2684FF",
},

swagger: {
  logo: "swagger/swagger-original.svg",
  icon: SiSwagger,
  color: "#85EA2D",
},
jenkins: {
  logo: "jenkins/jenkins-original.svg",
  icon: SiJenkins,
  color: "#D24939",
},
pycharm: {
  logo: "pycharm/pycharm-original.svg",
  icon: SiPycharm,
  color: "#21D789",
},
aws: {
  logo: "https://skillicons.dev/icons?i=aws&theme=dark",
  icon: FaAws,
  color: "#FF9900",
  light: false,
},
redis: {
  logo: "redis/redis-original.svg",
  icon: SiRedis,
  color: "#DC382D",
},

celery: {
  icon: SiCelery,
  color: "#A9CC54",
},
};

// ==========================================
// EIGHT CAROUSEL SLIDES
// ==========================================

const skillGroups = [
  {
    title: "Core Technologies",

    skills: [
      ["Python", "python"],
      ["Django", "django"],
      ["SQL", "sql"],
       ["Jenkins", "jenkins"],
      ["Docker", "docker"],
      ["JavaScript", "javascript"],
    ],
  },

  {
    title: "Backend & APIs",

    skills: [
      ["Django", "django"],
      ["Django REST Framework", "drf"],
      ["RESTful APIs", "api"],
      ["Django ORM", "orm"],
      ["JSON", "json"],
      ["FastAPI", "fastapi"],
    ],
  },

  {
    title: "Frontend Development",

    skills: [
      ["HTML", "html"],
      ["CSS", "css"],
      ["JavaScript", "javascript"],
      ["Responsive Pages", "responsive"],
     
    ],
  },

  {
    title: "Database Management",

    skills: [
      ["MySQL", "mysql"],
      ["SQLite", "sqlite"],
      ["Database Migrations", "migrations"],
      ["PostgreSQL", "postgresql"],
    ],
  },

  {
    title: "Architecture & Containers",

    skills: [
      ["Microservices", "microservices"],
      ["API Gateway", "gateway"],
      ["Inter-service Communication", "communication"],
       ["AWS (Advanced)", "aws"],
        ["Redis", "redis"],
    ["Celery", "celery"],
    
    ],
  },

  {
    title: "Security & Integrations",

    skills: [
      ["JWT", "jwt"],
      ["OAuth", "oauth"],
      ["Role-Based Access Control", "rbac"],
      ["Razorpay", "razorpay"],
    ],
  },

  {
    title: "AI & Data",

    skills: [
      ["RAG (Retrieval-Augmented Generation)", "rag"],
      ["LLM API Integration", "llm"],
      ["Chart APIs", "chart"],
    ],
  },

{
  title: "Developer Tools",

  skills: [
    ["Git", "git"],
    ["GitHub", "github"],
    ["Postman", "postman"],
    ["VS Code", "vscode"],
        ["PyCharm", "pycharm"],
    ["Jira", "jira"],
    ["Swagger", "swagger"],
  ],
},
];

// ==========================================
// CUSTOM COLOURED SVG ILLUSTRATIONS
// ==========================================

function CustomPicture({ picture }) {
  const Icon = picture.icon;

  // DATABASE PICTURE

  if (picture.type === "database") {
    return (
      <svg viewBox="0 0 64 64">
        <path
          d="M10 14V49C10 62 54 62 54 49V14"
          fill="#266b9e"
          stroke="#84c5f0"
          strokeWidth="2"
        />

        <ellipse
          cx="32"
          cy="14"
          rx="22"
          ry="10"
          fill="#65b5e8"
        />

        <path
          d="M10 27C10 40 54 40 54 27
             M10 39C10 52 54 52 54 39"
          stroke="#a6dbfb"
          fill="none"
          strokeWidth="2"
        />
      </svg>
    );
  }

  // REST API PICTURE

  if (picture.type === "api") {
    return (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        stroke={picture.color}
        strokeWidth="3"
      >
        <rect
          x="20"
          y="20"
          width="24"
          height="24"
          rx="5"
          fill="#17473b"
        />

        <path d="M32 20V8M32 44V56M20 32H8M44 32H56" />

        <circle cx="32" cy="6" r="4" />
        <circle cx="32" cy="58" r="4" />
        <circle cx="6" cy="32" r="4" />
        <circle cx="58" cy="32" r="4" />

        <path d="M27 27L23 32L27 37M37 27L41 32L37 37" />
      </svg>
    );
  }

  // MICROSERVICES PICTURE

  if (picture.type === "network") {
    return (
      <svg viewBox="0 0 64 64">
        <path
          d="M32 17V31H12V46
             M32 31V46
             M32 31H52V46"
          stroke="#00e9bd"
          strokeWidth="3"
          fill="none"
        />

        <rect
          x="21"
          y="3"
          width="22"
          height="15"
          rx="4"
          fill="#00bfa5"
        />

        <rect
          x="3"
          y="44"
          width="18"
          height="15"
          rx="3"
          fill="#00bfa5"
        />

        <rect
          x="23"
          y="44"
          width="18"
          height="15"
          rx="3"
          fill="#5f9dda"
        />

        <rect
          x="43"
          y="44"
          width="18"
          height="15"
          rx="3"
          fill="#00bfa5"
        />
      </svg>
    );
  }

  // DATABASE MIGRATIONS PICTURE

  if (picture.type === "migration") {
    return (
      <svg viewBox="0 0 64 64">

        <path
          d="M5 12V34Q17 44 29 34V12"
          fill="#368abf"
        />

        <ellipse
          cx="17"
          cy="12"
          rx="12"
          ry="7"
          fill="#81c6ed"
        />

        <path
          d="M5 23Q17 33 29 23"
          fill="none"
          stroke="#a6dbfb"
          strokeWidth="2"
        />

        <path
          d="M29 26H50L42 18M50 26L42 34"
          stroke="#00e9bd"
          strokeWidth="3"
          fill="none"
        />

        <path
          d="M36 43V55Q48 65 60 55V43"
          fill="#009b83"
        />

        <ellipse
          cx="48"
          cy="43"
          rx="12"
          ry="7"
          fill="#65e2c9"
        />

      </svg>
    );
  }

  // CHART API PICTURE

  if (picture.type === "chart") {
    return (
      <svg viewBox="0 0 64 64">

        <path
          d="M5 5V58H60"
          stroke="#aaaaaa"
          strokeWidth="2"
          fill="none"
        />

        <rect
          x="12"
          y="33"
          width="11"
          height="20"
          rx="2"
          fill="#4d95d7"
        />

        <rect
          x="27"
          y="18"
          width="11"
          height="35"
          rx="2"
          fill="#00c9a7"
        />

        <rect
          x="42"
          y="7"
          width="11"
          height="46"
          rx="2"
          fill="#efbe58"
        />

      </svg>
    );
  }

  // OTHER COLOURED GRAPHICAL ICONS

  return (
    <Icon
      style={{
        color: picture.color,
      }}
    />
  );
}

// ==========================================
// TECHNOLOGY LOGO COMPONENT
// ==========================================

function TechnologyPicture({ type }) {

  const picture = pictures[type];

  const [loaded, setLoaded] = useState(false);

  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`tks-picture ${
        picture.light && loaded && !failed
          ? "tks-picture-light"
          : ""
      }`}
      aria-hidden="true"
    >

      {/* DISPLAY FALLBACK WHILE LOADING */}

      {(!picture.logo || !loaded || failed) && (
        <CustomPicture picture={picture} />
      )}

      {/* DISPLAY ORIGINAL TECHNOLOGY LOGO */}

      {picture.logo && !failed && (
        <img
        src={
  picture.logo.startsWith("https://")
    ? picture.logo
    : `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${picture.logo}`
}
          alt=""
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={
            loaded
              ? "tks-brand-logo"
              : "tks-brand-logo tks-logo-hidden"
          }
          draggable={false}
        />
      )}

    </div>
  );
}

// ==========================================
// MAIN TECHNICAL SKILLS COMPONENT
// ==========================================

export default function TechnicalSkills() {

  const [currentSlide, setCurrentSlide] = useState(0);

  const [paused, setPaused] = useState(false);

  const reduceMotion = useReducedMotion();

  const carouselRef = useRef(null);

  const isVisible = useInView(carouselRef, {
    amount: 0.3,
  });

  const totalSlides = skillGroups.length;

  const activeGroup = skillGroups[currentSlide];

  const autoRunning =
    isVisible && !paused && !reduceMotion;

  // ========================================
  // AUTOMATIC SLIDE EVERY 10 SECONDS
  // ========================================

  useEffect(() => {

    if (!autoRunning) return;

    const timer = setTimeout(() => {

      setCurrentSlide(
        (previous) => (previous + 1) % totalSlides
      );

    }, 10000);

    return () => clearTimeout(timer);

  }, [currentSlide, autoRunning, totalSlides]);

  // NEXT SLIDE

  const nextSlide = () => {

    setCurrentSlide(
      (previous) => (previous + 1) % totalSlides
    );

  };

  // PREVIOUS SLIDE

  const previousSlide = () => {

    setCurrentSlide(
      (previous) =>
        (previous - 1 + totalSlides) % totalSlides
    );

  };

  const formatNumber = (number) =>
    String(number).padStart(2, "0");

  return (

    <section
      className="tks-section"
      id="technical-skills"
    >

      <div className="tks-container">

        <div className="tks-layout">

          {/* =================================
              LEFT SIDE CONTENT
          ================================= */}

          <motion.div
            className="tks-left"
            initial={
              reduceMotion
                ? false
                : { opacity: 0, x: -40 }
            }
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{
              duration: reduceMotion ? 0 : 0.8,
            }}
          >

            <div className="tks-label">
              <span>✳</span>
              Technical Expertise
            </div>

            <h2 className="tks-heading">
              Technical Skills
              <br />
              Powering Scalable
              <br />
              Applications<span>.</span>
            </h2>

            <p className="tks-description">

              I specialize in Python-based backend
              development, secure REST APIs,
              microservices architecture and
              database-driven applications.

            </p>

            <p className="tks-description">

              My experience includes frontend-backend
              integration, Docker containerization,
              payment integration, API testing and
              RAG-based application development.

            </p>

            {/* EXISTING LEFT SIDE CARDS */}

            <div className="tks-feature-group">

              {/* PYTHON FULL STACK */}

              <div className="tks-feature">

                <FiCode
                  className="tks-feature-icon"
                />

                <div>

                  <h3>Python Full Stack</h3>

                  <p>
                    Developing reliable web applications
                    using Python, Django, REST APIs and
                    database integration.
                  </p>

                </div>

              </div>

              {/* API TESTING - RETAINED */}

              <div className="tks-feature">

                <FiShield
                  className="tks-feature-icon"
                />

                <div>

                  <h3>API Testing</h3>

                  <p>
                    Validating REST API functionality,
                    authentication and application
                    integrations using Postman.
                  </p>

                </div>

              </div>

            </div>

          </motion.div>

          {/* =================================
              RIGHT SIDE TECHNOLOGY CAROUSEL
          ================================= */}

          <motion.div
            ref={carouselRef}
            className="tks-right"
            initial={
              reduceMotion
                ? false
                : { opacity: 0, x: 40 }
            }
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{
              duration: reduceMotion ? 0 : 0.8,
            }}
          >

            <div className="tks-panel">

              {/* CAROUSEL HEADER */}

              <div className="tks-panel-header">

                <FiTerminal />

                <span>
                  PRIMARY TECHNOLOGY STACK
                </span>

                <span className="tks-status-dot" />

              </div>

              {/* CLICKABLE SLIDE CONTENT */}

              <div
                className="tks-panel-body"
                onClick={nextSlide}
                role="button"
                tabIndex={0}
                aria-label="Go to next technology category"
                onKeyDown={(event) => {

                  if (
                    event.key === "Enter" ||
                    event.key === " "
                  ) {

                    event.preventDefault();

                    nextSlide();

                  }

                }}
              >

                {/* CATEGORY HEADING */}

                <div className="tks-slide-heading">

                  <h3>{activeGroup.title}</h3>

                  <span
                    className="tks-slide-number"
                    aria-hidden="true"
                  >
                    {formatNumber(currentSlide + 1)}
                  </span>

                </div>

                {/* TECHNOLOGY LOGOS */}

                <motion.div
                  key={currentSlide}
                  className="tks-skill-grid"
                  initial={
                    reduceMotion
                      ? false
                      : { opacity: 0, x: 25 }
                  }
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.45,
                  }}
                >

                  {activeGroup.skills.map(
                    ([name, type]) => (

                      <div
                        className="tks-skill"
                        key={name}
                      >

                        <TechnologyPicture
                          type={type}
                        />

                        <span className="tks-skill-name">
                          {name}
                        </span>

                      </div>

                    )
                  )}

                </motion.div>

              </div>

              {/* TEN SECOND PROGRESS BAR */}

              <div className="tks-progress">

                {autoRunning && (

                  <div
                    key={currentSlide}
                    className="tks-progress-fill"
                  />

                )}

              </div>

              {/* CAROUSEL CONTROLS */}

              <div className="tks-panel-footer">

                {/* SLIDE COUNTER */}

                <span className="tks-counter">

                  {formatNumber(currentSlide + 1)}

                  {" / "}

                  {formatNumber(totalSlides)}

                </span>

                {/* SLIDE INDICATORS */}

                <div className="tks-dots">

                  {skillGroups.map((group, index) => (

                    <button
                      key={group.title}
                      type="button"
                      className={`tks-dot ${
                        currentSlide === index
                          ? "active"
                          : ""
                      }`}
                      onClick={() =>
                        setCurrentSlide(index)
                      }
                      aria-label={`Show ${group.title}`}
                      aria-pressed={
                        currentSlide === index
                      }
                      title={group.title}
                    />

                  ))}

                </div>

                {/* PREVIOUS, PAUSE AND NEXT */}

                <div className="tks-navigation">

                  <button
                    type="button"
                    className="tks-nav-button"
                    onClick={previousSlide}
                    aria-label="Previous slide"
                    title="Previous slide"
                  >
                    <FiChevronLeft />
                  </button>


                  <button
                    type="button"
                    className="tks-nav-button"
                    onClick={nextSlide}
                    aria-label="Next slide"
                    title="Next slide"
                  >
                    <FiChevronRight />
                  </button>

                </div>

              </div>

            </div>

            {/* BOTTOM INFORMATION */}

          

          </motion.div>

        </div>

      </div>

    </section>

  );
}