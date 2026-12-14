import {
  useEffect,
  useRef,
  useState,
  useId,
} from "react";
import BrandLogo from "./BrandLogo";
import SkillVisual from "./SkillVisual";
import { dsaVisual } from "./projectVisuals";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useReducedMotion,
  useInView,
  useMotionValue,
} from "framer-motion";

import {
  FiArrowUpRight,
  FiArrowLeft,
  FiArrowRight,
  FiCode,
  FiLayers,
  FiZap,
  FiCheckCircle,
  FiX,
  FiMail,
  FiChevronRight,
} from "react-icons/fi";
import {
  FaGithub,
  FaLinkedin,

  FaInstagram
} from "react-icons/fa";
import {
  SiLeetcode,
  SiHackerrank
} from "react-icons/si";

import {
  images,
  profile,
  stats,
  statsAreSamples,
  projects,
  feedback,
  blogs,
  technologies,
} from "./landingData";

import "./landing-sections.css";

const ease = [0.22, 1, 0.36, 1];

/* ===============================
   COMMON SCROLL ANIMATION
================================ */

function Reveal({
  children,
  className = "",
  delay = 0,
  from = "up",
}) {
  const reduce = useReducedMotion();

  const hidden = {
    opacity: 0,
    x: from === "left" ? -65 : from === "right" ? 65 : 0,
    y: from === "up" ? 45 : 0,
  };

  return (
    <motion.div
      className={className}
      initial={reduce ? false : hidden}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: false, amount: 0.12 }}
      transition={{
        duration: reduce ? 0 : 0.85,
        delay: reduce ? 0 : delay,
        ease,
      }}
    >
      {children}
    </motion.div>
  );
}

/* SECTION LABEL */

function Label({ children }) {
  return (
    <div className="ls-label">
      <span>✳</span> {children}
    </div>
  );
}

/* IMAGE COMPONENT */

function Photo({ name, alt, className = "" }) {
  return (
    <img
      className={className}
      src={images[name]}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={(e) => {
        if (e.currentTarget.dataset.fallback) return;

        e.currentTarget.dataset.fallback = "1";
        e.currentTarget.src =
          `${import.meta.env.BASE_URL}images/landing/${name}.svg`;
      }}
    />
  );
}

/* ===============================
   ANIMATED NUMBER COUNTER
================================ */

function Counter({ value, suffix, label }) {
  const ref = useRef(null);

  const visible = useInView(ref, {
    amount: 0.5,
  });

  const reduce = useReducedMotion();

  const raw = useMotionValue(0);

  const spring = useSpring(raw, {
    stiffness: 55,
    damping: 19,
  });

  const [display, setDisplay] = useState(0);

  useEffect(() => {
    return spring.on("change", (v) => {
      const number = Math.max(0, Math.min(value, v));

setDisplay(
  Number.isInteger(value)
    ? Math.round(number)
    : Number(number.toFixed(1))
);
    });
  }, [spring, value]);

  useEffect(() => {
    if (reduce) {
      setDisplay(value);
      return;
    }

    raw.set(visible ? value : 0);
  }, [raw, visible, value, reduce]);

  return (
    <div ref={ref} className="ls-counter">
      <p>{label}</p>

      <div className="ls-counter-number">
        {display}
        <span>{suffix}</span>
      </div>
    </div>
  );
}

/* ===============================
   MY CORE EXPERTISE
================================ */

function Expertise() {

const list = [
  {
    icon: FiCode,
    title: "Backend & API Development",
    text: "Developing secure and scalable REST APIs using Python, Django and Django REST Framework.",
  },
  {
    icon: FiLayers,
    title: "Microservices Architecture",
    text: "Building modular backend services with API gateways, inter-service communication and Docker.",
  },
  {
    icon: FiCode,
    title: "Full Stack Development",
    text: "Developing responsive frontend interfaces integrated with backend applications and databases.",
  },
  {
    icon: FiCheckCircle,
    title: "API Testing & Integration",
    text: "Testing APIs using Postman, implementing authentication and integrating payment services.",
  },
  {
    icon: FiZap,
    title: "RAG & LLM Integration",
    text: "Developing document-based question-answering APIs and intelligent application features.",
  },
];


  return (
    <section className="ls-section" id="services">
      <div className="ls-wrap">

        <div className="ls-intro ls-split">

          <Reveal>
            <Label>My Technical Expertise</Label>
          </Reveal>

          <Reveal from="right">
            <h2>
  I can build{" "}
  <span>scalable backend systems</span>{" "}
  and full stack applications focused on
  reliability, security and performance.
</h2>
          </Reveal>

        </div>

        <div className="ls-expertise-grid">

          <div className="ls-expertise-list">

            {list.map(({ icon: Icon, title, text }, i) => (
              <Reveal
                key={title}
                delay={i * 0.12}
                from="left"
              >
                <article className="ls-expertise-card">

                  <Icon />

                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>

                </article>
              </Reveal>
            ))}

          </div>

          <Reveal
            className="ls-service-middle"
            delay={0.1}
          >
           <h3 className="ls-outline">
  Core Technical
  <br />
  Skills.
</h3>

            <div className="ls-photo-frame ls-service-photo skill-visual-frame">

  <SkillVisual type="microservices" />

</div>
          </Reveal>

          <Reveal
            className="ls-service-last"
            from="right"
            delay={0.2}
          >
           <div className="ls-photo-frame ls-service-photo skill-visual-frame">

  <SkillVisual type="api" />

</div>
          </Reveal>

        </div>

        <div className="ls-stats">

          {stats.map((stat) => (
            <Counter key={stat.label} {...stat} />
          ))}

        </div>

        {statsAreSamples && (
          <p className="ls-demo-note">
            Illustrative statistics — replace with verified figures.
          </p>
        )}

      </div>
    </section>
  );
}

/* ===============================
   SELECTED PROJECTS
================================ */


function Projects() {
  return (
    <section className="ls-section" id="portfolio">

      <div className="ls-wrap">

        {/* PROJECT SECTION HEADING */}

        <div className="ls-project-intro">

          <Reveal>

            <Label>Professional & Personal Projects</Label>

          </Reveal>

          <Reveal>

           <h2>
  Turning complex requirements into
  scalable applications.
</h2>

          </Reveal>

          <Reveal from="right">

            <p>
  Explore my experience in Python backend development,
  REST APIs, microservices, payment integration
  and intelligent application development.
</p>

          </Reveal>

        </div>

        {/* FOUR PROJECT CARDS */}

        <div className="ls-project-grid">

          {projects.map((project, i) => (

            <Reveal
              key={project.title}
              delay={(i % 2) * 0.15}
            >

              {/* OPEN PROJECT DETAILS PAGE */}

              <a
                href={`/project/${project.image}`}
                className="ls-project"
                aria-label={`View ${project.title} project details`}
              >

                {/* PROJECT IMAGE */}

                <div className="ls-photo-frame ls-project-image">

                  <Photo
                    name={project.image}
                    alt={project.title}
                  />

                  {/* CIRCULAR ARROW ICON */}

                  <span className="ls-project-arrow">

                    <FiArrowUpRight />

                  </span>

                </div>

                {/* PROJECT INFORMATION */}

                <div className="ls-project-meta">

                  <div>

                    <p>{project.category}</p>

                    <h3>{project.title}</h3>

                  </div>

                  <div className="ls-tags">

                    {project.tags.map((tag) => (

                      <span key={tag}>

                        {tag}

                      </span>

                    ))}

                  </div>

                </div>

              </a>

            </Reveal>

          ))}

        </div>

        {/* CONTACT LINK */}

        <p className="ls-project-cta">

          Have a project in mind?{" "}

          <a href="/contact">

            Let's work together

            <FiArrowUpRight />

          </a>

        </p>

      </div>

    </section>
  );
}


/* ===============================
   ABOUT THE FOUNDER
================================ */

function About() {
  return (
    <section id="about" className="ls-section">

      <div className="ls-wrap ls-about-panel">

        <div className="ls-about-head">

          <Reveal>
            <Label>About Me</Label>

     <h2>
  Turning Complex Requirements
  Into Scalable Software.
</h2>
          </Reveal>

          <Reveal from="right">
<p>
  Python Full Stack Developer with 1.5+ years of
  client-project experience in Python, Django,
  REST APIs and microservices. Experienced in
  developing secure backend systems, integrating
  frontend applications and delivering reliable
  software solutions.
</p>
          </Reveal>

        </div>

        <div className="ls-about-grid">

          <Reveal from="left">

            <div className="ls-photo-frame ls-about-photo">
              <img
  src={dsaVisual}
  alt="Data Structures and Algorithms"
  className="ls-dsa-image"
/>
            </div>

            <div className="ls-about-caption">
              <span>✳</span> Problem solving with Data Structures & Algorithms.
            </div>

          </Reveal>

          <Reveal delay={0.15}>

            <div className="ls-photo-frame ls-about-photo ls-about-portrait">
             <Photo
  name="about2"
  alt="Python developer working on a laptop"
/>
            </div>

            

          </Reveal>

          <Reveal from="right">

            <div className="ls-quote-mark">“</div>

<blockquote className="ls-quote">
  I build secure APIs, scalable microservices
  and intelligent applications that solve
  complex business requirements.
</blockquote>

            <h3>{profile.name}</h3>
            <p>{profile.role}</p>

            <a
              href="/contact"
              className="ls-btn ls-btn-outline"
            >
              Work with me <FiArrowUpRight />
            </a>

            <div className="ls-checks">

              {[
  "Python and Django backend development",
  "Secure REST APIs and microservices",
  "Full stack integration and API testing",
].map((text) => (
                <div key={text}>
                  <FiCheckCircle />
                  {text}
                </div>
              ))}

            </div>

          </Reveal>

        </div>

      </div>

    </section>
  );
}

/* ===============================
   PARALLAX PROJECT BANNER
================================ */

function ProjectBanner() {
  const ref = useRef(null);

  const reduce = useReducedMotion();

  // TRACK SECTION SCROLL POSITION

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 55%", "end start"],
  });

  // SMOOTH SCROLL MOVEMENT

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 25,
    mass: 0.5,
  });

  // SLOW BACKGROUND MOVEMENT

  const backgroundY = useTransform(
    smoothProgress,
    [0, 1],
    [0, -90]
  );

  const backgroundPosition = useTransform(
    backgroundY,
    (value) => `calc(50% + ${value}px)`
  );

  return (
    <section ref={ref} className="ls-banner">

      {/* FIXED BACKGROUND IMAGE */}

      <motion.div
        className="ls-banner-bg"
        aria-hidden="true"
        style={{
          backgroundImage: `url("${images.banner}")`,

          backgroundPositionY: reduce
            ? "50%"
            : backgroundPosition,
        }}
      />

      {/* DARK BACKGROUND OVERLAY */}

      <div className="ls-banner-shade" />

      {/* SCROLLING CONTENT */}

      <div className="ls-wrap ls-banner-content">

        {/* LEFT SIDE CODE ICON */}

        <Reveal from="left">

          <span className="ls-banner-decoration">
            &lt;/&gt;
          </span>

        </Reveal>

        {/* CENTER ANIMATED TEXT */}

{/* CENTER ANIMATED TEXT */}

<div className="ls-banner-text">

  <Reveal>
    <Label>Let's Work Together</Label>
  </Reveal>

  <motion.h2
    className="ls-banner-heading"
    initial={false}
    whileInView={{
      y: [20, 0],
    }}
    viewport={{
      once: false,
      amount: 0.1,
    }}
    transition={{
      duration: reduce ? 0 : 1,
      ease: [0.22, 1, 0.36, 1],
    }}
  >

    Ready to build your next
    <br />
    digital project?

  </motion.h2>

</div>

        {/* RIGHT SIDE BUTTON */}
        <Reveal from="right">
          <a
            className="ls-btn ls-btn-outline"
            href="/contact"
          >
            Start a Project
            <FiArrowUpRight />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

/* ===============================
   TESTIMONIAL SLIDER
================================ */

function Testimonials() {
  const experiences = [
    {
      company: "Young Minds Technology Solutions",
      role: "Python Developer",
      duration: "June 2025 – Present",
      location: "Tirupati, India",
      description:
        "Developed Django REST microservices, 40+ API endpoints, JWT authentication, warehouse workflows, Razorpay payment integration and RAG-based APIs.",
    },
    {
      company: "Palle Technologies",
      role: "Python Full Stack Developer Intern",
      duration: "August 2024 – February 2025",
      location: "Benguluru, India",
      description:
        "Developed full stack application features using Python, Django, REST APIs and MySQL, including CRUD operations, role-based authentication and responsive frontend interfaces.",
    },
  ];

  return (
    <section className="ls-section" id="testimonials">

      <div className="ls-wrap">

        <div className="ls-testimonials">

          <Reveal from="left">

            <Label>Professional Journey</Label>

            <h2>
              Experience that builds expertise.
            </h2>

          </Reveal>

          <div className="professional-experience">

            {experiences.map((item, index) => (

              <Reveal
                key={item.company}
                from="right"
                delay={index * 0.15}
              >

                <article className="experience-item">

                  <span className="experience-duration">
                    {item.duration}
                  </span>

                  <h3>{item.role}</h3>

                  <h4>{item.company}</h4>

                  <p>{item.location}</p>

                  <p>{item.description}</p>

                </article>

              </Reveal>

            ))}

          </div>

        </div>

        {/* EXISTING TECHNOLOGY SCROLLING STRIP */}

        <div
          className="ls-marquee"
          aria-label="Technology stack"
        >

          <div className="ls-marquee-track">

            {[0, 1].map((group) => (

              <div
                className="ls-marquee-group"
                key={group}
                aria-hidden={group === 1 ? true : undefined}
              >

                {technologies.map((technology) => (

                  <span key={technology}>
                    ✦ {technology}
                  </span>

                ))}

              </div>

            ))}

          </div>

        </div>

      </div>

    </section>
    
  );
}

/* ===============================
   BLOG AND INSIGHTS
================================ */

function Blog({ onSelect }) {
  return (
    <section className="ls-section" id="blog">

      <div className="ls-wrap ls-blog-panel">

        <div className="ls-blog-heading">

          <Reveal>
            <Label>Latest Insights</Label>

            <h2>Insights on web & digital growth.</h2>
          </Reveal>

       

        </div>

        <div
          className="ls-blog-grid"
          id="blog-posts"
        >

          {blogs.map((blog, i) => (
            <Reveal key={blog.title} delay={i * 0.12}>

              <button
                className="ls-blog-card"
                type="button"
                onClick={() => onSelect(blog)}
              >

                <div className="ls-photo-frame">

                  <Photo
                    name={blog.image}
                    alt={blog.category}
                  />

                </div>

                <div className="ls-blog-copy">

                  <span>{blog.category}</span>

                  <h3>{blog.title}</h3>

                  <p>{blog.description}</p>

                  <span className="ls-read">
                    Read insight <FiArrowUpRight />
                  </span>

                </div>

              </button>

            </Reveal>
          ))}

        </div>

      </div>

    </section>
  );
}


/* ========================================
   WORK TOGETHER
   LEFT TO RIGHT LIQUID ANIMATION
======================================== */

function WorkTogetherWave({ x }) {
  const ref = useRef(null);

  const visible = useInView(ref, {
    amount: 0.25,
    once: false,
  });

  const reduce = useReducedMotion();

  const uniqueId = useId();

  const clipId =
    `work-liquid-${uniqueId.replace(/[^a-zA-Z0-9_-]/g, "")}`;

  // WHITE FLOATING WATER BUBBLES

  const bubbles = Array.from(
    { length: 24 },
    (_, index) => ({
      x: 20 + index * 20,
      y: 160 + (index % 4) * 12,
      r: 4 + (index % 5) * 1.5,
    })
  );

  return (
    <div
      ref={ref}
      className={`ls-work-wave ${
        visible ? "ls-wave-active" : ""
      }`}
    >

      <svg
        viewBox="0 0 1320 230"
        className="ls-work-wave-svg"
        role="img"
        aria-label="Work Together"
      >

        {/* WORK TEXT CLIPPING MASK */}

        <defs>

          <clipPath id={clipId}>

            <text
              x="12"
              y="175"
              fontSize="190"
              textLength="500"
              lengthAdjust="spacingAndGlyphs"
            >
              Work
            </text>

          </clipPath>

        </defs>

        {/* ========================================
            WORK - LEFT TO RIGHT ANIMATION
        ======================================== */}

        <motion.g
          initial={false}

          animate={
            reduce
              ? { x: 0, opacity: 1 }
              : visible
                ? { x: 0, opacity: 1 }
                : { x: -180, opacity: 0.4 }
          }

          transition={{
            duration: reduce ? 0 : 1.4,
            ease: [0.22, 1, 0.36, 1],
          }}
        >

          {/* WATER EFFECT INSIDE WORK */}

          <g clipPath={`url(#${clipId})`}>

            {/* GREEN WATER WAVE */}

            <path
              className="ls-liquid-wave-one"

              d="
                M -520 125
                Q -390 85 -260 125
                T 0 125
                T 260 125
                T 520 125
                T 780 125
                T 1040 125
                T 1300 125
                V 260
                H -520
                Z
              "

              fill="#00e9bd"
              opacity="0.28"
            />

            {/* WHITE WATER WAVE */}

            <path
              className="ls-liquid-wave-two"

              d="
                M -520 145
                Q -390 170 -260 145
                T 0 145
                T 260 145
                T 520 145
                T 780 145
                T 1040 145
                T 1300 145
                V 260
                H -520
                Z
              "

              fill="#ffffff"
              opacity="0.2"
            />

            {/* WHITE WATER BUBBLES */}

            <g className="ls-water-bubbles">

              {bubbles.map((bubble, index) => (

                <circle
                  key={index}
                  className="ls-water-bubble"

                  cx={bubble.x}
                  cy={bubble.y}
                  r={bubble.r}

                  fill="#ffffff"

                  style={{
                    animationDelay:
                      `${-index * 0.25}s`,

                    animationDuration:
                      `${3 + (index % 4) * 0.6}s`,
                  }}
                />

              ))}

            </g>

          </g>

          {/* GREEN OUTLINE OF WORK */}

          <text
            x="12"
            y="175"
            fontSize="190"
            textLength="500"
            lengthAdjust="spacingAndGlyphs"

            fill="none"
            stroke="#00e9bd"
            strokeWidth="1.8"
            strokeLinejoin="round"
          >
            Work
          </text>

        </motion.g>

        {/* ========================================
            TOGETHER - LEFT TO RIGHT ANIMATION
        ======================================== */}

        <motion.g
          initial={false}

          animate={
            reduce
              ? { x: 0, opacity: 1 }
              : visible
                ? { x: 0, opacity: 1 }
                : { x: -180, opacity: 0.4 }
          }

          transition={{
            duration: reduce ? 0 : 1.5,

            delay: reduce
              ? 0
              : visible
                ? 0.18
                : 0,

            ease: [0.22, 1, 0.36, 1],
          }}
        >

          <text
            x="512"
            y="175"
            fontSize="190"
            textLength="795"
            lengthAdjust="spacingAndGlyphs"
            fill="#ffffff"
          >
            Together
          </text>

        </motion.g>

      </svg>

    </div>
  );
}

/* ===============================
   FOOTER
================================ */

export function Footer() {
  const [message, setMessage] = useState("");

  const [email, setEmail] = useState("");

  const ref = useRef(null);

  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  });

  const x = useTransform(
    scrollYProgress,
    [0, 1],
    [-100, 0]
  );

  return (
    <footer
      className="ls-footer"
      id="contact"
      ref={ref}
    >

      <div className="ls-wrap ls-footer-grid">

        <Reveal className="footer-brand-column">
  <a
    href="/"
    className="ls-brand"
          aria-label="Vengababu Home"
        >
          <BrandLogo />
        </a>

         <p>
  Building scalable Python applications,
  secure REST APIs and reliable digital solutions.
</p>

          <h3>Contact</h3>

          {profile.email ? (
            <a href={`mailto:${profile.email}`}>
              <FiMail /> {profile.email}
            </a>
          ) : (
            <p className="ls-demo-note">
              vengababu@gmail.com
            </p>
          )}

          {profile.phone && <p>{profile.phone}</p>}

          {profile.location && <p>{profile.location}</p>}

        </Reveal>


{/* QUICK LINKS */}

{/* QUICK LINKS */}

<Reveal
  delay={0.1}
  className="footer-links-column"
>

  <h3 className="ls-footer-heading">
    Quick Links
  </h3>

  <div className="ls-footer-heading-line" />

  <div className="ls-footer-links">

    {[
      ["Home", "/"],
      ["About", "/about"],
      ["Works", "/projects"],
      ["Project Details", `/project/${projects[0]?.image || "project1"}`],
  
      ["Contact", "/contact"],
    ].map(([label, href]) => (

      <a
        key={label}
        href={href}
        className="ls-footer-link"
      >

        <span
          className="ls-footer-link-circle"
          aria-hidden="true"
        >
          <FiChevronRight />
        </span>

        <span className="ls-footer-link-text">
          {label}
        </span>

      </a>

    ))}

  </div>

</Reveal>

        <Reveal
  delay={0.2}
  className="footer-connect-column"
>

          <h3>Let's connect</h3>

          <p>
           Contact me for more details
          </p>

          

      <div className="ls-footer-contact-action">

        <a
          href="/contact"
          className="ls-footer-contact-btn"
        >
          Contact Me

          

        </a>

      </div>

          <div className="ls-social">

            <a
              href="https://www.github.com/venga12345678/"
              aria-label="GitHub"
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub />
            </a>

              <a
                href="https://leetcode.com/u/venga143/ "
                aria-label="LeetCode"
                title="LeetCode"
                target="_blank"
                rel="noopener noreferrer"
              >
                <SiLeetcode />
              </a>

              {/* HACKERRANK */}

              <a
                href="https://www.hackerrank.com/profile/2201600150mca"
                aria-label="HackerRank"
                title="HackerRank"
                target="_blank"
                rel="noopener noreferrer"
              >
                <SiHackerrank />
              </a>

          </div>

        </Reveal>

      </div>

      {/* ANIMATED FOOTER TEXT */}

      {/* LIQUID WAVE ANIMATED FOOTER TEXT */}

<WorkTogetherWave x={x} />

      <div className="ls-wrap ls-copyright">

        © {new Date().getFullYear()} {profile.name}.
        All rights reserved.

        <a href="/">
          Back to top ↑
        </a>

      </div>

    </footer>
  );
}

/* ===============================
   PROJECT AND BLOG DETAIL POPUP
================================ */

function DetailDialog({ item, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    if (item && !ref.current.open) {
      ref.current.showModal();
    } else if (!item && ref.current?.open) {
      ref.current.close();
    }
  }, [item]);

  return (
    <dialog
      ref={ref}
      className="ls-dialog"
      aria-label={item?.title || "Details"}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === ref.current) {
          onClose();
        }
      }}
    >

      {item && (
        <div className="ls-dialog-inner">

          <button
            className="ls-dialog-close"
            aria-label="Close details"
            onClick={onClose}
          >
            <FiX />
          </button>

          <Photo
            name={item.image}
            alt={item.title}
          />

          <Label>{item.category}</Label>

          <h2>{item.title}</h2>

          <p>{item.description}</p>

          <a
            className="ls-btn ls-btn-outline"
            href="/contact"
            onClick={onClose}
          >
            Discuss a project <FiArrowUpRight />
          </a>

        </div>
      )}

    </dialog>
  );
}

/* ===============================
   MAIN LANDING SECTIONS
================================ */

export default function LandingSections() {
  const [selected, setSelected] = useState(null);

  return (
    <div className="ls-root">

      <Expertise />
   
      <Projects onSelect={setSelected} />

      <About />

      <ProjectBanner />

      <Testimonials />

      <Blog onSelect={setSelected} />

      <Footer />

      <DetailDialog
        item={selected}
        onClose={() => setSelected(null)}
      />

    </div>
  );
}

export {
  About as AboutSection,
  Counter,
  Reveal,
  Label,
  Projects,
  Testimonials,
  DetailDialog,
};
