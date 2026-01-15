import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="top-bar">
        <div className="nav-pill">

          <nav className="nav-links">
            <a href="">Home</a>
            <a href="#about">About</a>
            <a href="#sponsors">Sponsors</a>
            <a href="#collabs">Collaborations</a>
            <a href="#rounds">Rounds</a>
            <a href="#prizepool">Prizes</a>
            <a href="#timeline">Timeline</a>
            <a href="#ps">Tracks</a>
            <a href="#aboutus">About Us</a>
            <a href="#faq">FAQ's</a>
          </nav>

          <button
            className="hamburger"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

        </div>
      </header>

      <div className={`mobile-menu ${open ? "open" : ""}`}>
        <button className="close-menu" onClick={() => setOpen(false)}>✕</button>

        <a href="#" onClick={() => setOpen(false)}>Home</a>
        <a href="#about" onClick={() => setOpen(false)}>About</a>
        <a href="#sponsors" onClick={() => setOpen(false)}>Sponsors</a>
        <a href="#prizepool" onClick={() => setOpen(false)}>Prizes</a>
        <a href="#timeline" onClick={() => setOpen(false)}>Timeline</a>
        <a href="#ps" onClick={() => setOpen(false)}>Tracks</a>
        <a href="#rounds" onClick={() => setOpen(false)}>Rounds</a>
        <a href="#aboutus" onClick={() => setOpen(false)}>About Us</a>
      </div>
    </>
  );
}
