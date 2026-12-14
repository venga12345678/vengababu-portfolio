
import { useState } from "react";

import { useLocation } from "react-router-dom";
import BrandLogo from "./BrandLogo";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";

import {
  FiArrowUpRight,
  FiMenu,
  FiX,
} from "react-icons/fi";

import { FaChevronDown } from "react-icons/fa";

import {
  profile,
  projects,
} from "./landingData";

// NAVIGATION MENU

const navigation = [
  {
    name: "Home",
    href: "/",
  },
  {
    name: "About Me",
    href: "/about",
  },
  {
    name: "Portfolio",
    href: "/#portfolio",

    children: [
      {
        name: "My Projects",
        href: "/projects",
      },
      {
        name: "Project Details",
        href: `/project/${projects[0]?.image || "project1"}`,
      },
    ],
  },
  {
    name: "Pages",
    href: "/#blog",

    children: [
      {
        name: "About Me",
        href: "/about",
      },
      {
        name: "contact me",
        href: "/contact",
      },
    ],
  },
  {
    name: "Contact Me",
    href: "/contact",
  },
];

// COMMON NAVBAR COMPONENT

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const [activeDropdown, setActiveDropdown] =
    useState(null);

  const [mobileDropdown, setMobileDropdown] =
    useState(null);

  const reduceMotion = useReducedMotion();

  const { pathname, hash } = useLocation();




  // CLOSE MOBILE MENU

  const closeMenu = () => {
    setMenuOpen(false);
    setMobileDropdown(null);
    setActiveDropdown(null);
  };

const currentPath = pathname.replace(/\/+$/, "") || "/";

const isActive = (item) => {

  switch (item.name) {

    case "Home":
      return currentPath === "/" &&
        (!hash || hash === "#home");

    case "About Me":
      return currentPath === "/about";

    case "Services":
      return currentPath === "/" &&
        hash === "#services";

    case "Portfolio":
      return (
        currentPath === "/projects" ||
        currentPath.startsWith("/project/") ||
        (currentPath === "/" && hash === "#portfolio")
      );

    case "Pages":
      return currentPath === "/" &&
        ["#blog", "#testimonials"].includes(hash);

    case "Contact Us":
    case "Contact Me":
    case "Contact":
      return currentPath === "/contact";

    default:
      return false;

  }

};
  return (
    <header className="navbar portfolio-shared-navbar">

      <div className="nav-container">

        {/* WEBSITE LOGO */}

        <a
  href="/"
  className="brand"
  aria-label="Vengababu Home"
>
  <BrandLogo />
</a>

        {/* DESKTOP NAVIGATION */}

        <nav className="hidden xl:flex items-center gap-9">

          {navigation.map((item, index) => (

            <div
              key={item.name}
              className="nav-item relative"

              onMouseEnter={() =>
                setActiveDropdown(
                  item.children ? index : null
                )
              }

              onMouseLeave={() =>
                setActiveDropdown(null)
              }

              onBlur={(e) => {
                if (
                  !e.currentTarget.contains(
                    e.relatedTarget
                  )
                ) {
                  setActiveDropdown(null);
                }
              }}

              onKeyDown={(e) => {
                if (e.key === "Escape") {
                  setActiveDropdown(null);
                }
              }}
            >

              {item.children ? (

                <button
                  type="button"
                  className={`nav-link ${
                    isActive(item) ? "active-link" : ""
                  }`}

                  aria-expanded={
                    activeDropdown === index
                  }

                  onClick={() =>
                    setActiveDropdown(index)
                  }
                >

                  {item.name}

                  <FaChevronDown
                    size={10}
                    className={`navbar-dropdown-icon ${
                      activeDropdown === index
                        ? "dropdown-rotate"
                        : ""
                    }`}
                  />

                </button>

              ) : (

                <a
                  href={item.href}
                  className={`nav-link ${
                    isActive(item) ? "active-link" : ""
                  }`}
                  aria-current={
                    isActive(item) ? "page" : undefined
                  }
                >

                  {item.name}

                </a>

              )}

              {/* DESKTOP DROPDOWN */}

              <AnimatePresence>

                {item.children &&
                  activeDropdown === index && (

                    <motion.div
                      className="dropdown"

                      initial={
                        reduceMotion
                          ? false
                          : { opacity: 0, y: 12 }
                      }

                      animate={{
                        opacity: 1,
                        y: 0,
                      }}

                      exit={{
                        opacity: 0,
                        y: 12,
                      }}

                      transition={{
                        duration: reduceMotion ? 0 : 0.25,
                      }}
                    >

                      {item.children.map((child) => (

                        <a
                          key={child.name}
                          href={child.href}
                          onClick={closeMenu}
                        >

                          {child.name}

                        </a>

                      ))}

                    </motion.div>

                  )}

              </AnimatePresence>

            </div>

          ))}

        </nav>

        {/* LET'S TALK BUTTON */}

        <a
          href={
            pathname === "/contact"
              ? "#contact-form"
              : "/contact"
          }
          className="outline-btn hidden xl:inline-flex"
        >

          Let's Talk

          <FiArrowUpRight size={21} />

        </a>

        {/* MOBILE MENU ICON */}

        <button
          type="button"
          className="xl:hidden text-2xl text-[#00e9bd]"

          onClick={() => {
            setMenuOpen(!menuOpen);
            setMobileDropdown(null);
          }}

          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >

          {menuOpen ? <FiX /> : <FiMenu />}

        </button>

      </div>

      {/* ========================================
          MOBILE NAVIGATION
      ======================================== */}

      <AnimatePresence>

        {menuOpen && (

          <motion.nav
            className="mobile-menu xl:hidden"

            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: -20 }
            }

            animate={{
              opacity: 1,
              y: 0,
            }}

            exit={{
              opacity: 0,
              y: -20,
            }}

            transition={{
              duration: reduceMotion ? 0 : 0.3,
            }}
          >

            {navigation.map((item, index) => (

              <div
                key={item.name}
                className="mobile-nav-item"
              >

                {item.children ? (

                  <>

                    <button
                      type="button"
                      className={`mobile-dropdown-button ${
                        isActive(item)
                          ? "mobile-active"
                          : ""
                      }`}

                      aria-expanded={
                        mobileDropdown === index
                      }

                      onClick={() =>
                        setMobileDropdown(
                          mobileDropdown === index
                            ? null
                            : index
                        )
                      }
                    >

                      {item.name}

                      <FaChevronDown
                        size={12}
                        className={`navbar-dropdown-icon ${
                          mobileDropdown === index
                            ? "dropdown-rotate"
                            : ""
                        }`}
                      />

                    </button>

                    <AnimatePresence>

                      {mobileDropdown === index && (

                        <motion.div
                          className="mobile-dropdown"

                          initial={
                            reduceMotion
                              ? false
                              : { height: 0, opacity: 0 }
                          }

                          animate={{
                            height: "auto",
                            opacity: 1,
                          }}

                          exit={{
                            height: 0,
                            opacity: 0,
                          }}

                          transition={{
                            duration: reduceMotion
                              ? 0
                              : 0.3,
                          }}
                        >

                          {item.children.map((child) => (

                            <a
                              key={child.name}
                              href={child.href}
                              onClick={closeMenu}
                            >

                              {child.name}

                            </a>

                          ))}

                        </motion.div>

                      )}

                    </AnimatePresence>

                  </>

                ) : (

                  <a
                    href={item.href}
                    className={
                      isActive(item)
                        ? "mobile-active"
                        : ""
                    }

                    onClick={closeMenu}
                  >

                    {item.name}

                  </a>

                )}

              </div>

            ))}

            <a
              href="/contact"
              className="outline-btn"
              onClick={closeMenu}
            >

              Let's Talk

              <FiArrowUpRight />

            </a>

          </motion.nav>

        )}

      </AnimatePresence>

    </header>
  );
}

export default Navbar;
