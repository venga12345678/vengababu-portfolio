
import { useEffect, useRef, useState } from "react";
import Certifications from "../components/Certifications";
import TechnicalSkills from "../components/TechnicalSkills";
import Education from "../components/Education";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";
import SkillVisual from "../components/SkillVisual";
import {
  FiArrowUpRight,
  FiCheckCircle,
  FiMenu,
  FiX,
  FiCode,
  FiLayers,
  FiShield,
  FiZap,
} from "react-icons/fi";

import {
  FaChevronDown,
  FaReact,
  FaJava,
  FaPython,
  FaDatabase,
} from "react-icons/fa";
import Navbar from "../components/Navbar";

import {
  AboutSection,
  Counter,
  Reveal,
  Label,
  Projects,
  Testimonials,
  DetailDialog,
  Footer,
} from "../components/LandingSections";

import {
  profile,
  stats,
  statsAreSamples,
  images,
} from "../components/landingData";

import "./About.css";




// TECHNICAL SKILLS



const skills = [
  {
    icon: FaPython,
    title: "Python Development",
    description:
      "Python, SQL and backend application development",
  },
  {
    icon: FiCode,
    title: "Backend & REST APIs",
    description:
      "Django, Django REST Framework, Django ORM, CRUD, FastAPI (Basic)",
  },
  {
    icon: FiCode,
    title: "Frontend Development",
    description:
      "HTML5, CSS3, JavaScript and responsive interfaces",
  },
  {
    icon: FaDatabase,
    title: "Database Management",
    description:
      "MySQL, SQLite, PostgreSQL (Basic), Database Migrations",
  },
  {
    icon: FiLayers,
    title: "Microservices & Docker",
    description:
      "API Gateway, Microservices and Inter-service Communication",
  },
  {
    icon: FiShield,
    title: "Authentication & Integration",
    description:
      "JWT, OAuth, Role-Based Access Control and Razorpay",
  },
  {
    icon: FiCheckCircle,
    title: "API Testing",
    description:
      "Postman, API validation and integration debugging",
  },
  {
    icon: FiZap,
    title: "RAG & LLM Integration",
    description:
      "Document-based question answering and chart APIs",
  },
];



// WORK PROCESS


const processes = [
  {
    number: "01",
    title: "Discover",
    description:
      "Understanding goals, requirements, and project scope to align strategy from the start.",
  },
  {
    number: "02",
    title: "Planning",
    description:
      "Defining structure, timelines, and technical approach for a smooth development phase.",
  },
  {
    number: "03",
    title: "Design & Build",
    description:
      "Creating user-focused designs and developing scalable, high-performance solutions.",
  },
  {
    number: "04",
    title: "Testing",
    description:
      "Ensuring quality, performance, and compatibility across devices and browsers.",
  },
  {
    number: "05",
    title: "Launch & Support",
    description:
      "Deploying the project and providing ongoing support for long-term success.",
  },
];


// REPEATING SCROLL TEXT ANIMATION

function useHeadingAnimation(pageRef, reduceMotion) {
  useEffect(() => {
    const page = pageRef.current;

    if (
      !page ||
      reduceMotion ||
      !window.Element.prototype.animate
    ) {
      return;
    }

    const headings = [
      ...page.querySelectorAll("main h1, main h2, main h3"),
    ];

    const animations = new Map();
    const visible = new Set();

    let previousY = window.scrollY;
    let scrollingUp = false;
    let frame = 0;

    // STOP PREVIOUS ANIMATION

    function stopAnimation(heading) {
      animations
        .get(heading)
        ?.forEach((animation) => animation.cancel());

      animations.delete(heading);
    }

    // PLAY TEXT ANIMATION

    function playAnimation(heading) {
      stopAnimation(heading);

      const heroLines = heading.querySelectorAll(
        ".about-heading-mask > span"
      );

      const targets = heroLines.length
        ? [...heroLines]
        : [heading];

      const running = targets.map((target, index) => {

        // Opposite directions for hero heading
        // Change direction based on scrolling

        const direction = heroLines.length
          ? (index % 2 === 0 ? -1 : 1) *
            (scrollingUp ? -1 : 1)
          : scrollingUp
            ? -1
            : 1;

        return target.animate(
          [
            {
              transform: `translateY(${
                direction * (heroLines.length ? 110 : 65)
              }%)`,

              opacity: 0,

              clipPath:
                direction > 0
                  ? "inset(100% 0 0 0)"
                  : "inset(0 0 100% 0)",
            },

            {
              transform: "translateY(0)",
              opacity: 1,
              clipPath: "inset(0 0 0 0)",
            },
          ],

          {
            duration: 1000,
            delay: index * 150,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            fill: "backwards",
          }
        );
      });

      animations.set(heading, running);
    }

    // GET ORIGINAL HEADING POSITION

    function layoutTop(element) {
      let top = 0;

      for (
        let node = element;
        node;
        node = node.offsetParent
      ) {
        top += node.offsetTop;
      }

      return top;
    }

    function checkHeadings() {
      frame = 0;

      const y = window.scrollY;

      if (y !== previousY) {
        scrollingUp = y < previousY;
      }

      previousY = y;

      const top =
        y +
        (page.querySelector(".navbar")?.offsetHeight || 0);

      const bottom = y + window.innerHeight;

      headings.forEach((heading) => {
        const start = layoutTop(heading);

        const end = start + heading.offsetHeight;

        const inView =
          heading.offsetHeight > 0 &&
          start < bottom &&
          end > top;

        if (inView && !visible.has(heading)) {
          visible.add(heading);
          playAnimation(heading);
        } else if (!inView && visible.has(heading)) {
          visible.delete(heading);
          stopAnimation(heading);
        }
      });
    }

    function queueCheck() {
      if (!frame) {
        frame = window.requestAnimationFrame(
          checkHeadings
        );
      }
    }

    window.addEventListener("scroll", queueCheck, {
      passive: true,
    });

    window.addEventListener("resize", queueCheck);

    window.addEventListener("load", queueCheck);

    const resizeObserver = window.ResizeObserver
      ? new ResizeObserver(queueCheck)
      : null;

    resizeObserver?.observe(page);

    checkHeadings();

    // CLEANUP

    return () => {
      window.removeEventListener("scroll", queueCheck);
      window.removeEventListener("resize", queueCheck);
      window.removeEventListener("load", queueCheck);

      resizeObserver?.disconnect();

      if (frame) {
        window.cancelAnimationFrame(frame);
      }

      animations.forEach((running) => {
        running.forEach((animation) => {
          animation.cancel();
        });
      });
    };
  }, [pageRef, reduceMotion]);
}

// ABOUT PAGE

function About() {


  const [selected, setSelected] = useState(null);

  const reduceMotion = useReducedMotion();

  const pageRef = useRef(null);

  useHeadingAnimation(pageRef, reduceMotion);

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "instant",
    });

    document.title = "About Me | Vengababu";
  }, []);

  return (
    <div
      ref={pageRef}
      className="about-page"
      id="home"
    >

      {/* NAVIGATION BAR */}
<Navbar />

      <main className="ls-root">

        {/* ABOUT HERO SECTION */}

        <section className="about-hero">

          <div className="ls-wrap about-hero-inner">

            <div>

              <Label>About Me</Label>

              {/* ANIMATED BEHIND THE WORK TEXT */}

              <h1
                className="about-heading"
                aria-label="Behind The Work"
              >

                {["Behind", "The Work"].map((word) => (

                  <span
                    className="about-heading-mask"
                    key={word}
                  >

                    <span>{word}</span>

                  </span>

                ))}

              </h1>

            </div>

            {/* BREADCRUMB */}

            <motion.div
              className="about-breadcrumb"
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, x: 40 }
              }
              animate={{
                opacity: 1,
                x: 0,
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.9,
                delay: reduceMotion ? 0 : 0.3,
              }}
            >

              <a href="/">Home</a>

              <span>/</span>

              <span>About Me</span>

            </motion.div>

          </div>

        </section>

        {/* ABOUT THE DEVELOPER */}

        <AboutSection />

        {/* ANIMATED STATISTICS */}

        <section className="about-statistics">

          <div className="ls-wrap">

            <div className="ls-stats">

              {stats.map((stat) => (

                <Counter
                  key={stat.label}
                  {...stat}
                />

              ))}

            </div>

            {statsAreSamples && (

              <p className="ls-demo-note">
                Illustrative statistics — replace with
                verified figures.
              </p>

            )}

          </div>

        </section>

        {/* TECHNICAL EXPERTISE */}

              <TechnicalSkills />

       

        {/* WORK PROCESS */}

                <section className="about-process">

                <div className="ls-wrap about-process-panel">

                    {/* LEFT SIDE CONTENT */}

                    <Reveal from="left" className="process-intro">

                    <div className="process-label">
                        <span className="process-label-dot" />
                        Work Process
                    </div>

                    <h2 className="process-heading">
                        How Projects
                        <br />
                        Are Delivered
                        <br />
                        Efficiently
                    </h2>

                    <p className="process-description">
                        A transparent and structured workflow designed
                        to keep projects organized, collaborative,
                        and delivered on time without unnecessary complexity.
                    </p>
                    <a
                        href="/contact"
                        className="process-quote-btn"
                    >
                        Get a Free Quote
                    </a>
                    </Reveal>
                    {/* RIGHT SIDE PROCESS STEPS */}
                    <div className="process-grid">
                    {processes.map((process, index) => (
                        <Reveal
                        key={process.number}
                        delay={index * 0.12}
                        className={`process-item process-${index + 1}`}
                        >
                        <div className="process-card">
                            {/* BACKGROUND OUTLINED NUMBER */}
                            <span
                            className="process-number"
                            aria-hidden="true"
                            >
                            {process.number}
                            </span>
                            {/* PROCESS CONTENT */}
                            <div className="process-card-content">
                            <h3>{process.title}</h3>
                            <p>{process.description}</p>
                            </div>
                        </div>
                        </Reveal>
                    ))}
                    </div>
                </div>
                </section>
        <Projects onSelect={setSelected} />

        <Testimonials />
        <Education />
        <Certifications />
        <Footer />

        <DetailDialog
          item={selected}
          onClose={() => setSelected(null)}
        />

      </main>

    </div>
  );
}

export default About;
