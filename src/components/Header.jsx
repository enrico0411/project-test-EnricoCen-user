
import { useEffect, useState } from "react";
import logo from "../assets/logo.png"; 

export default function Header() {
  const [hidden, setHidden] = useState(false);
  const [lastScroll, setLastScroll] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;
      setHidden(currentScroll > lastScroll);
      setLastScroll(currentScroll);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScroll]);

  return (
    <header className={`header ${hidden ? "hidden" : ""}`}>
      <nav className="nav-container">
        <div className="logo">
          <img src={logo} alt="Suitmedia Logo" />
        </div>

        <ul className="menu">
          <li>Work</li>
          <li>About</li>
          <li>Services</li>
          <li className="active">Ideas</li>
          <li>Careers</li>
          <li>Contact</li>
        </ul>
      </nav>
    </header>
  );
}