
import { useEffect, useRef, useState } from "react";

import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
  AnimatePresence,
} from "framer-motion";

import {
  FaGithub,
  FaDribbble,
  FaLinkedin,
  FaChevronDown,
    FaInstagram,
  FaBars,
  FaTimes,
} from "react-icons/fa";

import Navbar from "./components/Navbar";
import { SiLeetcode, SiHackerrank } from "react-icons/si";
import { FiArrowUpRight } from "react-icons/fi";

import LandingSections from "./components/LandingSections";

const navigation = [
  { name: "Home", href: "#home" },
  { name: "About Me", href: "/about" },
  {
   
  },
  {
    name: "Portfolio",
    href: "#portfolio",
    children: [
      { name: "My Projects", href: "#portfolio" },
    ],
  },
  {
    name: "Pages",
    href: "/about",
    children: [
      { name: "About Me", href: "/about" },
      { name: "Testimonials", href: "#testimonials" },
      { name: "contact me", href: "/contact" },
    ],
  },
  { name: "Contact Us", href: "/contact" },
];

const ease = [0.22, 1, 0.36, 1];

const headingAnimation = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.15,
    },
  },
};

const wordAnimation = {
  hidden: (direction) => ({
    opacity: 0,
    y: direction * 120,
  }),
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1.25,
      ease,
    },
  },
};

function App() {
  const heroRef = useRef(null);
  const previousScroll = useRef(0);

  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [innovationVisible, setInnovationVisible] = useState(true);

  const reduceMotion = useReducedMotion();

  // SCROLL ANIMATION

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start 76px", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 75,
    damping: 25,
    mass: 0.5,
  });

  // BUILD TEXT MOVEMENT

  const buildX = useTransform(
    smoothProgress, [0, 1], [0, -250]
  );

  const buildY = useTransform(
    smoothProgress, [0, 1], [0, -80]
  );

  // DIGITAL TEXT MOVEMENT

  const digitalX = useTransform(
    smoothProgress, [0, 1], [0, 220]
  );

  const digitalY = useTransform(
    smoothProgress, [0, 1], [0, -20]
  );

  // FUTURES TEXT MOVEMENT

  const futuresX = useTransform(
    smoothProgress, [0, 1], [0, -270]
  );

  const futuresY = useTransform(
    smoothProgress, [0, 1], [0, 120]
  );

  // BACKGROUND IMAGE ANIMATION

  const portraitScale = useTransform(
    smoothProgress, [0, 1], [1, 1.2]
  );

  const portraitY = useTransform(
    smoothProgress, [0, 1], [0, 100]
  );

  const portraitOpacity = useTransform(
    smoothProgress, [0, 0.5, 1], [0.95, 0.8, 0]
  );

  const textOpacity = useTransform(
    smoothProgress, [0, 0.5, 1], [1, 1, 0]
  );

  // RIGHT SIDE CONTENT SCROLL ANIMATION

  useEffect(() => {
    previousScroll.current = window.scrollY;

    const handleScroll = () => {
      const currentScroll = window.scrollY;

      if (currentScroll <= 30) {
        setInnovationVisible(true);
        previousScroll.current = currentScroll;
        return;
      }

      const difference =
        currentScroll - previousScroll.current;

      if (Math.abs(difference) < 5) return;

      if (difference > 0) {
        setInnovationVisible(false);
      } else {
        setInnovationVisible(true);
      }

      previousScroll.current = currentScroll;
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const words = [
    {
      text: "Build",
      direction: 1,
      x: buildX,
      y: buildY,
    },
    {
      text: "Scalable",
      direction: -1,
      x: digitalX,
      y: digitalY,
      outlined: true,
    },
    {
      text: "Futures",
      direction: 1,
      x: futuresX,
      y: futuresY,
    },
  ];

  return (
    <div className="min-h-screen bg-[#111111] text-white">

      {/* NAVIGATION BAR */}

      {/* COMMON NAVIGATION BAR */}

<Navbar />

      {/* HERO SECTION */}

      <section
        id="home"
        ref={heroRef}
        className="hero"
      >

        {/* ANIMATED BACKGROUND PORTRAIT */}

        <motion.div
          className="hero-portrait"
          style={{
            backgroundImage: `url("${import.meta.env.BASE_URL}images/hero-boy.png")`,
            scale: reduceMotion ? 1 : portraitScale,
            y: reduceMotion ? 0 : portraitY,
            opacity: reduceMotion ? 0.95 : portraitOpacity,
          }}
        />

        <div className="hero-overlay" />

        <div className="hero-container">

          <div className="hero-content">

            {/* ANIMATED HEADING */}

            <motion.div
              className="hero-heading"
              style={{
                opacity: reduceMotion ? 1 : textOpacity,
              }}
            >

              <motion.h1
                aria-label="Build Scalable Solutions"
                variants={headingAnimation}
                initial={reduceMotion ? false : "hidden"}
                animate="visible"
              >

                {words.map((word) => (
                  <motion.span
                    key={word.text}
                    className="hero-word"
                    style={{
                      x: reduceMotion ? 0 : word.x,
                      y: reduceMotion ? 0 : word.y,
                    }}
                  >

                    <motion.span
                      className={`hero-word ${
                        word.outlined ? "outlined-text" : ""
                      }`}
                      variants={wordAnimation}
                      custom={word.direction}
                    >
                      {word.text}
                    </motion.span>

                  </motion.span>
                ))}

              </motion.h1>

            </motion.div>

            {/* INNOVATION SECTION */}

            <motion.div
              className="innovation-content"
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, x: 180 }
              }
              animate={{
                opacity:
                  reduceMotion || innovationVisible ? 1 : 0,
                x:
                  reduceMotion || innovationVisible ? 0 : 250,
              }}
              transition={{
                duration: reduceMotion
                  ? 0
                  : innovationVisible
                    ? 1.25
                    : 0.65,
                ease,
              }}
              style={{
                pointerEvents:
                  reduceMotion || innovationVisible
                    ? "auto"
                    : "none",
              }}
              inert={!reduceMotion && !innovationVisible}
            >

              <h2>
  Design. Develop.
  <br />
  Deliver.
</h2>

             <p>
  I can develop scalable full stack applications,
  secure REST APIs and microservices using
  Python, Django and modern web technologies.
</p>

              <div className="hero-buttons">

  <a href="/contact" className="solid-btn">
    Hire Me
  </a>

  <a href="#portfolio" className="outline-btn">
    View Projects
  </a>

</div>

            </motion.div>

          </div>

          {/* PROFILE NAME */}

          <motion.div
            className="profile-name"
            initial={
              reduceMotion ? false : { opacity: 0, y: 30 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.8,
              delay: reduceMotion ? 0 : 0.8,
              ease,
            }}
          >
            <span className="profile-dot" />

            Vengababu – Python Developer

          </motion.div>

          {/* HERO BOTTOM CONTENT */}

          <motion.div
            className="hero-bottom"
            initial={
              reduceMotion ? false : { opacity: 0, y: 40 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.9,
              delay: reduceMotion ? 0 : 1,
              ease,
            }}
          >

            <div className="hero-description">
  Developing secure APIs, scalable microservices
  <br className="hidden md:block" />
  and intelligent full stack applications.
</div>

            <div className="social-links">

              <a
                href="https://github.com/venga12345678"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span><FaGithub /></span>
                Github
              </a>

              <a
                href="https://www.hackerrank.com/profile/2201600150mca "
                target="_blank"
                rel="noopener noreferrer"
              >
                <span><SiHackerrank /></span>
                HackerRank
              </a>

              <a
                href="https://www.leetcode.com/u/venga143/ "
                target="_blank"
                rel="noopener noreferrer"
              >
                <span><SiLeetcode /></span>
                Leetcode
              </a>

            </div>

          </motion.div>

        </div>

      </section>

      <LandingSections />

    </div>
  );
}

export default App;
