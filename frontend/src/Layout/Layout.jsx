import { useEffect, useRef } from "react";
import { Link, Outlet, ScrollRestoration, useLocation, useMatches } from "react-router-dom";
import Navbar from "../components/Navbar/Navbar";
import SocialLinks from "../components/SocialLinks";
import { siteDescription } from "../portfolio";
import "./layout.scss";

export default function Layout() {
  const { pathname } = useLocation();
  const { title, description = siteDescription } = useMatches().at(-1).handle;
  const main = useRef(null);
  const previousPath = useRef(pathname);

  useEffect(() => {
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    if (previousPath.current !== pathname) {
      main.current?.focus({ preventScroll: true });
      previousPath.current = pathname;
    }
  }, [pathname, title, description]);

  return (
    <div className="layout">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar key={pathname} />
      <main id="main-content" className="site-content wrap" tabIndex={-1} ref={main}>
        <Outlet />
      </main>
      <footer className="site-footer">
        <div className="wrap footer-inner">
          <Link to="/" className="footer-name">Dipesh Dura</Link>
          <SocialLinks />
        </div>
      </footer>
      <ScrollRestoration />
    </div>
  );
}
