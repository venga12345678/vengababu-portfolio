
import React from "react";
import { motion, useReducedMotion } from "framer-motion";

import {
  FaGraduationCap,
  FaUniversity,
  FaBookOpen,
  FaSchool,
} from "react-icons/fa";

import { FiArrowUpRight } from "react-icons/fi";

import "./Education.css";

// ==========================================
// EDUCATIONAL BACKGROUND DATA
// ==========================================

const education = [
  {
    number: "01",
    year: "2024",
    degree: "Master of Computer Applications (MCA)",
    university: "K L University",
    score: "CGPA: 8.84",
    icon: FaGraduationCap,
    link: "https://www.kluniversity.in/",
  },

  {
    number: "02",
    year: "2022",
    degree: "Bachelor of Science (B.Sc.)",
    university: "S V University",
    score: "CGPA: 7.40",
    icon: FaUniversity,
    link: "https://sgsac.edu.in/",
  },

  {
    number: "03",
    year: "Intermediate",
    degree: "Intermediate (12th)",
    university: "Sri Chaitanya Junior College",
    score: "Score: 9.23",
    icon: FaBookOpen,
    link: "https://www.google.com/maps/place/Sri+Chaitanya+Junior+College/@14.916359,79.9968911,17z/data=!3m1!4b1!4m6!3m5!1s0x3a4b7bf072aade25:0xbdf1c38efd186bf5!8m2!3d14.916359!4d79.9968911!16s%2Fg%2F11bw5stvvm",
  },

  {
    number: "04",
    year: "SSC",
    degree: "Secondary School (10th)",
    university: "AP Model School, Thimmareddypalem",
    score: "Score: 7.8",
    icon: FaSchool,
    link: "https://www.google.com/maps/place/AP+MODEL+SCHOOL+THIMMAREDDYPALEM/@15.1018575,79.725993,17z/data=!3m1!4b1!4m6!3m5!1s0x3a4b41f0ffffffff:0x7b6797390663c2b7!8m2!3d15.1018575!4d79.725993!16s%2Fg%2F11g9dm8r13",
  },
];

// ==========================================
// EDUCATION COMPONENT
// ==========================================

export default function Education() {

  const reduceMotion = useReducedMotion();

  return (

    <section className="edu-section" id="education">

      <div className="edu-container">

        <div className="edu-grid">

          {/* =================================
              LEFT SIDE - HEADING AND CAP
          ================================= */}

          <motion.div
            className="edu-left"
            initial={
              reduceMotion
                ? false
                : { opacity: 0, x: -40 }
            }
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{
              duration: reduceMotion ? 0 : 0.8,
            }}
          >

            <div className="edu-heading">

              <div className="edu-label">
                <span>✳</span>
                Educational Background
              </div>

              <h2>
                Academic
                <br />
                <span>Foundation.</span>
              </h2>

              <p>
                A strong academic foundation in computer
                applications, programming, problem solving
                and software development.
              </p>

            </div>

            {/* SINGLE GRADUATION CAP */}

            <div className="edu-illustration">

              <svg
                viewBox="0 0 320 260"
                className="edu-graduation-icon"
                fill="none"
                aria-hidden="true"
              >

                <circle
                  cx="160"
                  cy="120"
                  r="105"
                  fill="#00e9bd"
                  opacity="0.035"
                />

                <circle
                  cx="160"
                  cy="120"
                  r="90"
                  stroke="#00e9bd"
                  strokeDasharray="4 7"
                  opacity="0.3"
                />

                <g
                  stroke="#00e9bd"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                >

                  <path d="M30 95L160 35L290 95L160 155Z" />

                  <path d="M78 118V174Q160 225 242 174V118" />

                  <path d="M290 95V188" />

                  <circle cx="290" cy="195" r="7" />

                  <path d="M78 230H242" />

                </g>

              </svg>

              <span className="edu-illustration-text">
                LEARN · DEVELOP · GROW
              </span>

            </div>

          </motion.div>

          {/* =================================
              RIGHT SIDE - ZIGZAG EDUCATION
          ================================= */}

          <div className="edu-timeline">

            {education.map((item, index) => {

              const Icon = item.icon;

              const isEven = index % 2 === 0;

              return (

                <motion.article

                  key={item.number}

                  className={`edu-row ${
                    isEven
                      ? "edu-row-right"
                      : "edu-row-left"
                  }`}

                  initial={
                    reduceMotion
                      ? false
                      : {
                          opacity: 0,
                          x: isEven ? -35 : 35,
                        }
                  }

                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}

                  viewport={{
                    once: false,
                    amount: 0.15,
                  }}

                  transition={{
                    duration: reduceMotion ? 0 : 0.7,
                    delay: reduceMotion ? 0 : index * 0.08,
                  }}

                >

                  {/* EDUCATION INFORMATION */}

                  <div className="edu-item">

                    {/* INVISIBLE BACKGROUND NUMBER */}

                    <span
                      className="edu-number"
                      aria-hidden="true"
                    >
                      {item.number}
                    </span>

                    {/* EDUCATION YEAR */}

                    <span className="edu-year">
                      {item.year}
                    </span>

                    {/* DEGREE TITLE */}

                    <h3>{item.degree}</h3>

                    {/* UNIVERSITY AND CGPA */}

                    <div className="edu-meta">

                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="edu-university"
                      >
                        {item.university}
                      </a>

                      <span className="edu-cgpa">
                        {item.score}
                      </span>

                    </div>

                  </div>

                  {/* =================================
                      CONNECTING LINE AND SMALL LOGO
                  ================================= */}

                  <div className="edu-navigation">

                    <span
                      className="edu-connector"
                      aria-hidden="true"
                    />

                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="edu-institution-link"
                      aria-label={`Visit ${item.university}`}
                      title={`Visit ${item.university}`}
                    >

                      {/* EDUCATIONAL LOGO */}

                      <Icon className="edu-small-logo" />

                      {/* TINY NAVIGATION ARROW */}

                      <FiArrowUpRight
                        className="edu-small-arrow"
                      />

                    </a>

                  </div>

                </motion.article>

              );

            })}

          </div>

        </div>

      </div>

    </section>

  );

}
