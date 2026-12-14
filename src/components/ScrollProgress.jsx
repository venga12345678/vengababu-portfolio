import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { FiArrowUp } from "react-icons/fi";

import "./ScrollProgress.css";

export default function ScrollProgress() {

  const [progress, setProgress] = useState(0);

  const { pathname } = useLocation();

  useEffect(() => {

    let frame = 0;

    const updateProgress = () => {

      const page = document.scrollingElement
        || document.documentElement;

      const scrollTop = page.scrollTop;

      const scrollHeight =
        page.scrollHeight - page.clientHeight;

      const percentage =
        scrollHeight > 0
          ? (scrollTop / scrollHeight) * 100
          : 0;

      setProgress(
        Math.min(100, Math.max(0, percentage))
      );

    };

    const handleScroll = () => {

      cancelAnimationFrame(frame);

      frame = requestAnimationFrame(updateProgress);

    };

    updateProgress();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);
    window.addEventListener("load", handleScroll);

    const observer =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(handleScroll)
        : null;

    observer?.observe(document.body);

    return () => {

      cancelAnimationFrame(frame);

      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      window.removeEventListener("load", handleScroll);

      observer?.disconnect();

    };

  }, [pathname]);

  const scrollToTop = () => {

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "instant" : "smooth",
    });

  };

  return (

    <button
      type="button"
      className="scroll-progress-btn"
      onClick={scrollToTop}
      aria-label={`Back to top. Page progress ${Math.round(progress)} percent`}
      title="Back to top"
    >

      {/* OUTER PROGRESS CIRCLE */}

      <svg
        className="scroll-progress-ring"
        viewBox="0 0 60 60"
        aria-hidden="true"
      >

        {/* BACKGROUND CIRCLE */}

        <circle
          className="scroll-progress-track"
          cx="30"
          cy="30"
          r="26"
        />

        {/* ANIMATED PROGRESS BORDER */}

        <circle
          className="scroll-progress-fill"
          cx="30"
          cy="30"
          r="26"
          pathLength="100"
          strokeDasharray="100"
          strokeDashoffset={100 - progress}
        />

      </svg>

      {/* CENTER ARROW */}

      <FiArrowUp className="scroll-progress-arrow" />

    </button>

  );

}