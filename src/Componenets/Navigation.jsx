import React, { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';

const links = [
  ['Home', '#home'],
  ['About', '#about'],
  ['Skills', '#skills'],
  ['Experience', '#experience'],
  ['Projects', '#projects'],
  ['Contact', '#contact'],
];

const Navigation = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="modern-nav">
      <a href="#home" className="nav-brand" aria-label="Farah Khan home">
        <span>FK</span>
        <div>
          <strong>Farah Khan</strong>
          <small>Frontend Developer</small>
        </div>
      </a>

      <nav className={`nav-links ${open ? 'nav-links-open' : ''}`} aria-label="Main navigation">
        {links.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
        ))}
        <a className="nav-resume" href="/Farah_Khan_Resume.pdf" download>
          <Download size={15} /> Resume
        </a>
      </nav>

      <button className="nav-toggle" type="button" onClick={() => setOpen(!open)} aria-label="Toggle navigation" aria-expanded={open}>
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
};

export default Navigation;
