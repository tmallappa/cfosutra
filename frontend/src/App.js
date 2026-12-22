import { useEffect } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Lenis from "lenis";
import { Toaster } from "sonner";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import WhatsAppFloat from "./components/WhatsAppFloat";
import Home from "./pages/Home";
import Pricing from "./pages/Pricing";
import ServicePage from "./pages/ServicePage";
import BlogPage from "./pages/BlogPage";
import EsopTool from "./pages/EsopTool";
import CashflowTool from "./pages/CashflowTool";
import HealthCheck from "./pages/HealthCheck";
import LandingPage from "./pages/LandingPage";
import * as content from "./data/content";
import { ARTICLE_BODIES } from "./data/articles";
import { createSite, ORIGIN } from "./data/site-pages";

const { pages } = createSite(content, ARTICLE_BODIES);
function PageMetadata() {
  const { pathname } = useLocation();
  useEffect(() => {
    const page = pages.find(p => p.path === (pathname.replace(/\/$/, "") || "/"));
    if (!page) return;
    document.title = page.title;
    const setMeta = (key, name, value) => {
      let el = document.head.querySelector(`meta[${key}="${name}"]`);
      if (!el) { el = document.createElement("meta"); el.setAttribute(key,name); document.head.appendChild(el); }
      el.content = value;
    };
    setMeta("name","description",page.description);
    setMeta("name","robots",page.index?"index,follow":"noindex,follow");
    setMeta("property","og:title",page.title);
    setMeta("property","og:description",page.description);
    setMeta("property","og:url",ORIGIN+page.path);
    let canonical = document.getElementById("site-canonical");
    if (!canonical) { canonical = document.createElement("link"); canonical.id="site-canonical"; canonical.rel="canonical"; document.head.appendChild(canonical); }
    canonical.href=ORIGIN+page.path;
    let schema = document.getElementById("site-schema");
    if (!schema) { schema=document.createElement("script"); schema.id="site-schema"; schema.type="application/ld+json"; document.head.appendChild(schema); }
    schema.textContent=JSON.stringify(page.schema);
  }, [pathname]);
  return null;
}

function ScrollManager() {
  const location = useLocation();
  useEffect(() => {
    if (location.hash) {
      const el = document.querySelector(location.hash);
      if (el) {
        setTimeout(() => {
          window.__lenis ? window.__lenis.scrollTo(el, { offset: -80 }) : el.scrollIntoView({ behavior: "smooth" });
        }, 100);
        return;
      }
    }
    window.__lenis ? window.__lenis.scrollTo(0, { immediate: true }) : window.scrollTo(0, 0);
  }, [location.pathname, location.hash]);
  return null;
}

function MarketingLayout({ children }) {
  return (
    <>
      <Nav />
      {children}
      <Footer />
      <WhatsAppFloat />
    </>
  );
}

function App() {
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    window.__lenis = lenis;
    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      window.__lenis = null;
    };
  }, []);


  return (
    <div className="App">
      <BrowserRouter>
        <ScrollManager />
        <PageMetadata />
        <Routes>
          <Route path="/" element={<MarketingLayout><Home /></MarketingLayout>} />
          <Route path="/pricing" element={<MarketingLayout><Pricing /></MarketingLayout>} />
          <Route path="/services/:slug" element={<MarketingLayout><ServicePage /></MarketingLayout>} />
          <Route path="/insights/:slug" element={<MarketingLayout><BlogPage /></MarketingLayout>} />
          <Route path="/resources/esop-toolkit" element={<MarketingLayout><EsopTool /></MarketingLayout>} />
          <Route path="/resources/cashflow-forecast" element={<MarketingLayout><CashflowTool /></MarketingLayout>} />
          <Route path="/resources/health-check" element={<MarketingLayout><HealthCheck /></MarketingLayout>} />
          <Route path="/lp/:variant" element={<MarketingLayout><LandingPage /></MarketingLayout>} />
        </Routes>
        <Toaster position="bottom-right" toastOptions={{ style: { background: "#0d2b1f", color: "#f7f6f2", border: "1px solid rgba(247,246,242,0.15)" } }} />
      </BrowserRouter>
    </div>
  );
}

export default App;
