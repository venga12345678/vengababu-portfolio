
import { StrictMode } from "react";
import ScrollProgress from "./components/ScrollProgress";
import { createRoot } from "react-dom/client";

import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import "./index.css";

import App from "./App.jsx";

import About from "./pages/About.jsx";

import Contact from "./pages/Contact.jsx";
import MyProjects from "./components/MyProjects.jsx";

import ProjectDetails from "./pages/ProjectDetails.jsx";

createRoot(document.getElementById("root")).render(

  <StrictMode>

    <BrowserRouter>

      <Routes>

        {/* HOME PAGE */}

        <Route
          path="/"
          element={<App />}
        />

        {/* ABOUT PAGE */}

        <Route
          path="/about"
          element={<About />}
        />
        <Route
  path="/projects"
  element={<MyProjects />}
/>

        {/* CONTACT PAGE */}

        <Route
          path="/contact"
          element={<Contact />}
        />

        {/* DYNAMIC PROJECT DETAILS PAGE */}

        <Route
          path="/project/:projectId"
          element={<ProjectDetails />}
        />

      </Routes>
        <ScrollProgress />

    </BrowserRouter>

  </StrictMode>

);
