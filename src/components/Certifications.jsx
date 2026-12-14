import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { SiHackerrank } from "react-icons/si";
import { FiArrowUpRight } from "react-icons/fi";
import "./Certifications.css";

const certifications = [
  {
    number: "01",
    title: "Software Engineer",
    organization: "HackerRank",
    description:
      "Demonstrates software engineering knowledge and technical problem-solving skills.",
    link: "https://www.hackerrank.com/certificates/iframe/e7f8362fce68",
  },
  {
    number: "02",
    title: "Problem Solving",
    organization: "HackerRank",
    description:
      "Demonstrates logical thinking, analytical skills and algorithmic problem-solving abilities.",
    link: "https://www.hackerrank.com/certificates/d29dc20887df",
  },
];

export default function Certifications() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="cert-section"
      id="certifications"
    >
      <div className="cert-container">

        {/* SECTION HEADING */}

        <motion.div
          className="cert-heading"
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 30 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{
            duration: reduceMotion ? 0 : 0.7,
          }}
        >
          <div className="cert-label">
            <span>✳</span>
            Professional Certifications
          </div>

          <h2>
            Verified <span>Achievements.</span>
          </h2>

          <p>
            Industry-recognized certifications demonstrating
            my technical expertise, programming knowledge
            and problem-solving skills.
          </p>

        </motion.div>

        {/* CERTIFICATION CARDS */}

        <div className="cert-grid">

          {certifications.map((item, index) => (

            <motion.article
              className="cert-card"
              key={item.number}
              initial={
                reduceMotion
                  ? false
                  : {
                      opacity: 0,
                      x: index % 2 === 0 ? -35 : 35,
                    }
              }
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{
                once: false,
                amount: 0.2,
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.7,
                delay: reduceMotion ? 0 : index * 0.15,
              }}
            >

              {/* INVISIBLE BACKGROUND NUMBER */}

              <span
                className="cert-number"
                aria-hidden="true"
              >
                {item.number}
              </span>

              {/* HACKERRANK LOGO */}

              <div className="cert-logo">
                <SiHackerrank />
              </div>

              {/* CERTIFICATE INFORMATION */}

              <div className="cert-info">

                <span className="cert-organization">
                  {item.organization} Certification
                </span>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

              </div>

              {/* CERTIFICATE LINK */}

              <a
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="cert-link"
                aria-label={`View ${item.title} certificate`}
              >
                <span>View Certificate</span>

                <span className="cert-link-line" />

                <FiArrowUpRight
                  className="cert-arrow"
                />

              </a>

            </motion.article>

          ))}

        </div>

      </div>
    </section>
  );
}