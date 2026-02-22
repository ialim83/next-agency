import React from 'react';
import styles from '../styles/About.module.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faReact } from '@fortawesome/free-brands-svg-icons';
import AboutIcon from './AboutIcon';

function About() {
  return (
    <div className={styles.a} id="works">
      <div className={styles.aLeft}>
        <AboutIcon />
        {/* <div className={`${styles.aCard} ${styles.bg}`}></div> */}
      </div>

      <div className={styles.aRight}>
        <h1 className={styles.aTitle}>About Me</h1>
        <p className={styles.aSub}>
          I&aposm very ambitious front-end developer looking for a role in
          established IT company with the opportunity to work with the latest
          technologies on challenging and diverse projects.
        </p>
        <p className={styles.aDesc}>
          I am the master of HTML, CSS and Javascript. I know everything needed
          to make a website function, efficient. I didnt stop with the web. I
          went beyond with most popular Javascript framework called React JS. I
          even know the deployment, server and security. I will give you 100%
          web solution.
        </p>
        <p className={styles.aDesc}>
          I&aposm quietly confident, naturally curious, and perpetually working
          on improving my chops one design problem at a tim
        </p>
        <div className={styles.aAward}>
          <FontAwesomeIcon
            icon={faReact}
            className="fa-spin"
            style={{ fontSize: 120, color: '#009587', marginRight: '5' }}
          />
          <div className={styles.aAwardText}>
            <h4 className={styles.aAwardTitle}>We develop mobile app too!</h4>
            <p>
              We also build mobile app on React Native which is highly popular
              in the world. We can also turn a WordPress website into web app.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
