
import { useState, useEffect, useRef } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  motion,
  useReducedMotion,
} from "framer-motion";
import Navbar from "../components/Navbar";

import {
  FiMail,
  FiMapPin,
  FiClock,
  FiPhone,
  FiArrowUpRight,
  FiMenu,
  FiX,
} from "react-icons/fi";

import { profile } from "../components/landingData";
import { Footer } from "../components/LandingSections";

import "./Contact.css";



// SCROLL BASED TEXT ANIMATIONS

function useContactTextAnimation(pageRef, reduceMotion) {
  useEffect(() => {
    const page = pageRef.current;

    if (
      !page ||
      reduceMotion ||
      !Element.prototype.animate
    ) {
      return;
    }

    const elements = [
      ...page.querySelectorAll(`
        .contact-animated-word,
        .contact-label,
        .contact-breadcrumb,
        .contact-card h3,
        .contact-card p,
        .contact-card a,
        .contact-form-box h2,
        .contact-field label,
        .contact-submit,
        .contact-discussion h2,
        .contact-discussion p,
        .contact-quote,
        .contact-map-heading h2,
        .contact-map-heading p,
        .ls-footer h2,
        .ls-footer h3,
        .ls-footer p:not([role="status"]),
        .ls-footer .ls-brand,
        .ls-footer-links a,
        .ls-newsletter button,
        .ls-work-text,
        .ls-copyright
      `),
    ];

    const visibleElements = new Set();
    const runningAnimations = new Map();

    let previousScroll = window.scrollY;
    let scrollingUp = false;
    let frame = 0;

    // CANCEL EXISTING ANIMATION

    function cancelAnimation(element) {
      runningAnimations.get(element)?.cancel();
      runningAnimations.delete(element);
    }

    // PLAY VERTICAL TEXT ANIMATION

    function animateText(element) {
      cancelAnimation(element);

      const isHeroWord = element.classList.contains(
        "contact-animated-word"
      );

      let direction = scrollingUp ? -1 : 1;

      // OPPOSITE DIRECTIONS FOR HERO TEXT

      if (isHeroWord) {
        const heroDirection = Number(
          element.dataset.direction || 1
        );

        direction =
          heroDirection * (scrollingUp ? -1 : 1);
      }

      const distance = isHeroWord
        ? element.offsetHeight * 1.15
        : 45;

      const animation = element.animate(
        [
          {
            translate: `0 ${direction * distance}px`,
            opacity: 0,
          },
          {
            translate: "0 0",
            opacity: 1,
          },
        ],
        {
          duration: isHeroWord ? 1200 : 950,

          delay: Number(element.dataset.delay || 0),

          easing: "cubic-bezier(0.22, 1, 0.36, 1)",

          fill: "backwards",
        }
      );

      runningAnimations.set(element, animation);
    }

    // ORIGINAL ELEMENT POSITION

    function getLayoutTop(element) {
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

    // CHECK SCROLL DIRECTION AND VIEWPORT

    function checkElements() {
      frame = 0;

      const currentScroll = window.scrollY;

      if (currentScroll !== previousScroll) {
        scrollingUp =
          currentScroll < previousScroll;
      }

      previousScroll = currentScroll;

      const navbarHeight =
        page.querySelector(".navbar")?.offsetHeight || 0;

      const viewportTop =
        currentScroll + navbarHeight;

      const viewportBottom =
        currentScroll + window.innerHeight;

      elements.forEach((element) => {
        const elementTop = getLayoutTop(element);

        const elementHeight = element.offsetHeight;

        const elementBottom =
          elementTop + elementHeight;

        const overlap =
          Math.min(elementBottom, viewportBottom) -
          Math.max(elementTop, viewportTop);

        const isVisible =
          elementHeight > 0 &&
          overlap > Math.min(12, elementHeight / 2);

        if (
          isVisible &&
          !visibleElements.has(element)
        ) {
          visibleElements.add(element);

          animateText(element);
        } else if (
          !isVisible &&
          visibleElements.has(element)
        ) {
          visibleElements.delete(element);

          cancelAnimation(element);
        }
      });
    }

    // SMOOTH SCROLL EVENT

    function handleScroll() {
      if (!frame) {
        frame = window.requestAnimationFrame(
          checkElements
        );
      }
    }

    window.addEventListener(
      "scroll",
      handleScroll,
      { passive: true }
    );

    window.addEventListener(
      "resize",
      handleScroll
    );

    window.addEventListener(
      "load",
      handleScroll
    );

    const resizeObserver = window.ResizeObserver
      ? new ResizeObserver(handleScroll)
      : null;

    resizeObserver?.observe(page);

    // INITIAL PAGE LOAD ANIMATION

    checkElements();

    // CLEANUP

    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll
      );

      window.removeEventListener(
        "resize",
        handleScroll
      );

      window.removeEventListener(
        "load",
        handleScroll
      );

      resizeObserver?.disconnect();

      if (frame) {
        window.cancelAnimationFrame(frame);
      }

      runningAnimations.forEach((animation) => {
        animation.cancel();
      });
    };
  }, [pageRef, reduceMotion]);
}

// SECTION REVEAL ANIMATION

function Reveal({
  children,
  delay = 0,
  className = "",
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={
        reduceMotion
          ? false
          : { opacity: 0, y: 45 }
      }
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.1,
      }}
      transition={{
        duration: reduceMotion ? 0 : 0.9,
        delay: reduceMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

// CONTACT PAGE

function Contact() {
  const reduceMotion = useReducedMotion();

  const pageRef = useRef(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
const [statusType, setStatusType] = useState("");

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "instant",
    });

    document.title = "Contact | Vengababu";
  }, []);

  useContactTextAnimation(pageRef, reduceMotion);

  // FORM CHANGE

  const handleChange = (e) => {
    setForm((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));

    setStatus("");
  };

  // FORM SUBMISSION


const handleSubmit = async (e) => {
  e.preventDefault();

  if (sending) return;

  setSending(true);
  setStatus("");
  setStatusType("");

  // LOADING TOAST

  const toastId = toast.loading("Sending your message...");

  try {
    const response = await fetch(
      "https://formsubmit.co/ajax/vengababukethineni123@gmail.com",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },

        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,

          _subject: "New Enquiry From Portfolio",
          _template: "table",
        }),
      }
    );

    const data = await response.json();

    const serviceMessage = String(data.message || "");

    if (/activat|confirm your email/i.test(serviceMessage)) {
      throw new Error("Contact form requires email activation.");
    }

    if (
      response.ok &&
      (data.success === true || data.success === "true")
    ) {

      // SUCCESS TOAST

      toast.update(toastId, {
        render: "Message sent successfully! Thank you for reaching out.",
        type: "success",
        isLoading: false,
        autoClose: 4000,
        closeButton: true,
        closeOnClick: true,
        pauseOnHover: true,
      });

      // CLEAR FORM

      setForm({
        name: "",
        email: "",
        message: "",
      });

    } else {
      throw new Error("Unable to send message.");
    }

  } catch (error) {

    console.error("Email submission error:", error);

    // ERROR TOAST

    toast.update(toastId, {
      render: "Failed to send message. Please try again.",
      type: "error",
      isLoading: false,
      autoClose: 4000,
      closeButton: true,
      closeOnClick: true,
    });

  } finally {
    setSending(false);
  }
};

  // CONTACT INFORMATION

  const contactCards = [
    {
      icon: FiMail,
      title: "Email Address",
      description:
        profile.email || "vengababu@gmail.com",

      href: profile.email
        ? `mailto:${profile.email}`
        : null,
    },
    {
      icon: FiPhone,
      title: "Phone Number",

      description:
        profile.phone || "+91 99999999",

      href: profile.phone
        ? `tel:${profile.phone}`
        : null,
    },
    {
      icon: FiClock,
      title: "Availability",
      description: "Monday-Saturday",
      href: null,
    },
  ];

  return (
    <div
      className="contact-page"
      ref={pageRef}
      id="home"
    >

      {/* NAVIGATION BAR */}

     <Navbar />
     <ToastContainer
  position="top-right"
  autoClose={4000}
  hideProgressBar={false}
  newestOnTop
  closeOnClick
  pauseOnFocusLoss
  draggable
  pauseOnHover
  theme="dark"
/>

      {/* CONTACT HERO SECTION */}

      <section className="contact-hero">

        {/* BACKGROUND ANIMATIONS */}

        <div className="contact-glow" />

        <div className="contact-ring ring-one" />

        <div className="contact-ring ring-two" />

        <div className="contact-ring ring-three" />

        {/* SECTION LABEL */}

        <div className="contact-label">

          <span>✳</span>

          Get In Touch

        </div>

        {/* ANIMATED HERO TITLE */}

        <div className="contact-title-wrapper">

          <h1 aria-label="Let's Start Project">

            {/* TOP TO BOTTOM ANIMATION */}

            <span className="contact-word-mask">

              <span
                className="contact-animated-word"
                data-direction="-1"
                data-delay="0"
              >

                Let's Start

              </span>

            </span>

            {" "}

            {/* BOTTOM TO TOP ANIMATION */}

            <span className="contact-word-mask">

              <span
                className="contact-animated-word contact-project-word"
                data-direction="1"
                data-delay="150"
              >

                Project

              </span>

            </span>

          </h1>

        </div>

        {/* BREADCRUMB */}

        <div className="contact-breadcrumb">

          <a href="/">Home</a>

          <span>/</span>

          <span>Contact</span>

        </div>

      </section>

      {/* CONTACT INFORMATION CARDS */}

      <section className="contact-container contact-cards">

        {contactCards.map((card, index) => (

          <Reveal
            key={card.title}
            delay={index * 0.15}
            className="contact-card"
          >

            <div className="contact-card-icon">

              <card.icon size={30} />

            </div>

            <div>

              <h3>{card.title}</h3>

              {card.href ? (

                <a href={card.href}>

                  {card.description}

                </a>

              ) : (

                <p>{card.description}</p>

              )}

            </div>

          </Reveal>

        ))}

      </section>

      {/* CONTACT FORM AND PROJECT DETAILS */}

      <section className="contact-container contact-main">

        {/* LEFT SIDE CONTACT FORM */}

        <Reveal className="contact-form-box">

          <h2>Send us a Message</h2>

          <form
            id="contact-form"
            onSubmit={handleSubmit}
          >

            {/* FULL NAME */}

            <div className="contact-field">

              <label htmlFor="contact-name">

                Full Name

              </label>

              <input
                id="contact-name"
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your full name"
                required
              />

            </div>

            {/* EMAIL ADDRESS */}

            <div className="contact-field">

              <label htmlFor="contact-email">

                Email Address

              </label>

              <input
                id="contact-email"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Your email address"
                required
              />

            </div>

            {/* MESSAGE */}

            <div className="contact-field">

              <label htmlFor="contact-message">

                Messages

              </label>

              <textarea
                id="contact-message"
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about your project..."
                rows={5}
                required
              />

            </div>

            {/* SEND MESSAGE BUTTON */}

          <button
  type="submit"
  className="contact-submit"
  disabled={sending}
>
  {sending ? "Sending Message..." : "Send Message"}

  {!sending && <FiArrowUpRight size={22} />}
</button>

          </form>

        </Reveal>

        {/* RIGHT SIDE CONTACT DETAILS */}

        <Reveal
          className="contact-discussion"
          delay={0.2}
        >

          <div className="contact-label">

            <span>✳</span>
FROM IDEAS TO INNOVATION
            

          </div>

          {/* ANIMATED DISCUSSION HEADING */}


          {/* ANIMATED DESCRIPTION */}

     <div className="contact-photo-wrapper">

  <img
    src={`${import.meta.env.BASE_URL}images/contact.png`}
    alt="Vengababu - Python Developer"
    className="contact-profile-photo"
  />

</div>

    

          <div className="contact-decoration">

            ✳

          </div>

        </Reveal>

      </section>

      {/* GOOGLE MAP SECTION */}

      <section className="contact-container contact-map">

        <Reveal>

          <div className="contact-map-heading">

            <div className="contact-label">

              <span>✳</span>

              Find Me

            </div>

            <h2>Contact Us</h2>

            <p>

              <FiMapPin />

              Nellore, Andhra Pradesh, India

            </p>

          </div>

          <div className="contact-map-frame">

            <iframe
              title="Nellore, Andhra Pradesh, India"
              src="https://maps.google.com/maps?q=Nellore%2C%20Andhra%20Pradesh%2C%20India&z=13&output=embed"
              width="100%"
              height="450"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />

          </div>

        </Reveal>

      </section>

      {/* EXISTING ANIMATED FOOTER */}

      <div className="ls-root">

        <Footer />

      </div>

    </div>
  );
}

export default Contact;
