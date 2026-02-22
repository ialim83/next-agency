import React from 'react';
import styles from '../styles/Menu.module.scss';
// import styles from '../styles/Navbar.module.scss';

export default function Menu({ menuOpen, setMenuOpen }) {
  return (
    <div className={`${styles.menu} ` + (menuOpen && `${styles.active}`)}>
      <ul>
        <li onClick={() => setMenuOpen(false)}>
          <a href="#intro">Home</a>
        </li>
        <li onClick={() => setMenuOpen(false)}>
          <a href="#portfolio">Portfolio</a>
        </li>
        <li onClick={() => setMenuOpen(false)}>
          <a href="#works">Works</a>
        </li>
        <li onClick={() => setMenuOpen(false)}>
          <a href="#testimonial">Testimonial</a>
        </li>
        <li onClick={() => setMenuOpen(false)}>
          <a href="#contact">Contact</a>
        </li>
      </ul>
    </div>
  );
}
