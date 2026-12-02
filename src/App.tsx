import { lazy, Suspense, useLayoutEffect, useRef } from "react";
import { Route, Routes, useLocation, useNavigationType } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";

const CaseStudy = lazy(() => import("./pages/CaseStudy"));
const NotFound = lazy(() => import("./pages/NotFound"));

function RouteFocus() {
  const { hash, key } = useLocation();
  const navigationType = useNavigationType();
  const previous = useRef<string | undefined>(undefined);

  useLayoutEffect(() => {
    const firstVisit = previous.current === undefined;
    if (previous.current === key) return;
    previous.current = key;
    const target = document.getElementById(hash.slice(1) || "main");
    if (!target) return;
    if (!firstVisit || hash) target.focus({ preventScroll: true });
    if (hash) target.scrollIntoView({ block: "start" });
    else if (!firstVisit && navigationType !== "POP") window.scrollTo(0, 0);
  }, [hash, key, navigationType]);
  return null;
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Suspense fallback={<p className="shell loading" role="status">Loading project…</p>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/work/:slug" element={<CaseStudy />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          <RouteFocus />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
