import { lazy, Suspense } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { ThemeProvider } from "styled-components";
import { lightTheme } from "./components/Themes";
import { AnimatePresence } from "framer-motion";
import GlobalStyle from "./globalStyles";

//Components
import Main from "./components/Main";
import SoundBar from "./subComponents/SoundBar";
import RouteEffects from "./subComponents/RouteEffects";

// Inner pages are loaded on demand, so the home page stays light.
const AboutPage = lazy(() => import("./components/AboutPage"));
const ExperiencePage = lazy(() => import("./components/ExperiencePage"));
const WorkPage = lazy(() => import("./components/WorkPage"));
const CaseStudyPage = lazy(() => import("./components/CaseStudyPage"));
const MySkillsPage = lazy(() => import("./components/MySkillsPage"));
const ContactPage = lazy(() => import("./components/ContactPage"));

const skipToContent = () => {
  const el = document.getElementById("main");
  if (el) el.focus();
};

const Loading = () => (
  <div
    role="status"
    style={{
      minHeight: "100vh",
      display: "grid",
      placeItems: "center",
      background: "#0B0820",
      color: "#FCF6F4",
      fontFamily: "'Ubuntu Mono', monospace",
    }}
  >
    Loading…
  </div>
);

function App() {
  const location = useLocation();
  return (
    <>
      <GlobalStyle />
      <button type="button" className="skip-link" onClick={skipToContent}>
        Skip to content
      </button>

      <ThemeProvider theme={lightTheme}>
        <RouteEffects />
        <SoundBar />

        <main id="main" tabIndex={-1} style={{ outline: "none" }}>
          <Suspense fallback={<Loading />}>
            {/* For framer-motion animation on page change! */}
            <AnimatePresence mode="wait">
              <Routes key={location.pathname} location={location}>
                <Route path="/" element={<Main />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/experience" element={<ExperiencePage />} />
                <Route path="/work" element={<WorkPage />} />
                <Route path="/work/:slug" element={<CaseStudyPage />} />
                <Route path="/skills" element={<MySkillsPage />} />
                <Route path="/contact" element={<ContactPage />} />
                {/* Any unknown route goes back to the home page */}
                <Route path="*" element={<Main />} />
              </Routes>
            </AnimatePresence>
          </Suspense>
        </main>
      </ThemeProvider>
    </>
  );
}

export default App;
