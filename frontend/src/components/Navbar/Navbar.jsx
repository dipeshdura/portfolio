import { useRef, useState } from "react";
import { IoClose, IoMenu } from "react-icons/io5";
import { Link, NavLink } from "react-router-dom";
import "./navbar.scss";

const navigation = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const menuButton = useRef(null);

  function closeOnEscape(event) {
    if (event.key === "Escape" && isOpen) {
      setIsOpen(false);
      menuButton.current?.focus();
    }
  }

  return (
    <header className="site-header">
      <nav className="wrap navigation" aria-label="Main navigation" onKeyDown={closeOnEscape}>
        <Link to="/" className="wordmark" onClick={() => setIsOpen(false)}>Dipesh Dura<span aria-hidden="true">.</span></Link>
        <button
          type="button"
          className="menu-toggle"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="main-navigation"
          onClick={() => setIsOpen((open) => !open)}
          ref={menuButton}
        >
          {isOpen ? <IoClose aria-hidden="true" /> : <IoMenu aria-hidden="true" />}
        </button>
        <ul id="main-navigation" className={isOpen ? "nav-links is-open" : "nav-links"}>
          {navigation.map(({ to, label }) => (
            <li key={to}><NavLink to={to} end onClick={() => setIsOpen(false)}>{label}</NavLink></li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
