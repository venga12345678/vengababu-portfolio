import { useEffect } from "react";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

import Navbar from "../components/Navbar";

import {
  Projects,
  Footer,
  Label,
} from "../components/LandingSections";

import "./MyProjects.css";

export default function MyProjects() {

  const reduceMotion = useReducedMotion();

  useEffect(() => {

    window.scrollTo({
      top: 0,
      behavior: "instant",
    });

    document.title = "My Projects | Vengababu";

  }, []);

  const headingVariants = {
    hidden: (index) => ({
      y: index % 2 === 0 ? "110%" : "-110%",
      opacity: 0,
    }),

    visible: (index) => ({
      y: 0,
      opacity: 1,

      transition: {
        duration: reduceMotion ? 0 : 1.1,
        delay: reduceMotion ? 0 : index * 0.15,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  };

  return (

    <div className="my-projects-page">

      <Navbar />

      <main className="ls-root">

        {/* PROJECT HERO SECTION */}

        <section className="mp-hero">

          <div className="ls-wrap mp-hero-inner">

            <motion.div
              initial={reduceMotion ? false : "hidden"}
              whileInView="visible"
              viewport={{
                once: false,
                amount: 0.2,
              }}
            >

              <Label>My Portfolio</Label>

              {/* REPEATING HEADING ANIMATION */}

              <h1 className="mp-heading">

                {["My", "Projects."].map(
                  (word, index) => (

                    <span
                      className="mp-heading-mask"
                      key={word}
                    >

                      <motion.span
                        custom={index}
                        variants={headingVariants}
                      >

                        {word}

                      </motion.span>

                    </span>

                  )
                )}

              </h1>

            </motion.div>

            {/* BREADCRUMB ANIMATION */}

            <motion.div
              className="mp-breadcrumb"

              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, x: 45 }
              }

              whileInView={{
                opacity: 1,
                x: 0,
              }}

              viewport={{
                once: false,
                amount: 0.2,
              }}

              transition={{
                duration: reduceMotion ? 0 : 0.9,
                ease: [0.22, 1, 0.36, 1],
              }}
            >

              <a href="/">Home</a>

              <span>/</span>

              <span>My Projects</span>

            </motion.div>

          </div>

        </section>

        {/* PROJECT CARDS */}

        <Projects directional={true} />

        {/* FOOTER */}

        <Footer />

      </main>

    </div>

  );

}