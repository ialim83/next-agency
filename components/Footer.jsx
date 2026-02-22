import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from '../styles/Footer.module.css';
import Phone from '../public/img/phone.png';
import Email from '../public/img/email.png';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { library } from '@fortawesome/fontawesome-svg-core';
import {
  faWhatsapp,
  faLinkedinIn,
  faTwitter,
  faFacebookF,
  faInstagram,
  // faGithub,
} from '@fortawesome/free-brands-svg-icons';
// import the icons you need
import { faMugHot } from '@fortawesome/free-solid-svg-icons';

const Footer = () => {
  return (
    <div className={styles.footerCmp}>
      <div className={styles.fContact}>
        <div className={styles.fCl}>
          <div className={styles.fIcon}>
            <FontAwesomeIcon
              icon={faMugHot}
              style={{ fontSize: 60, color: '#690d0d' }}
            />
            <span className={styles.cContact}>Start work with us</span>
          </div>
          <p>Let&apos;s have coffee and talk business.</p>
          <Link href="#contact" passHref>
            <button className={styles.fButton}>Send us email</button>
          </Link>
        </div>
        <div className={styles.fCr}>
          <div className={styles.fIcon}>
            <FontAwesomeIcon
              icon={faWhatsapp}
              style={{ fontSize: 60, color: 'green' }}
            />
            <span className={styles.cContact}>Want to chat first</span>
          </div>
          <p>Chat with us via WhatsApp.</p>
          <button className={styles.fButton}>+8801860060068</button>
        </div>
      </div>
      <footer className={styles.footer}>
        <div className={styles.cInfoItem}>
          <Image
            src={Email}
            width="30"
            height="30"
            objectFit="cover"
            alt=""
            className={styles.cIcon}
          />
          <a href="#contact">
            <span className={styles.cContact}>italimbd@gmail.com</span>
          </a>
        </div>
        <div className={styles.cInfoItem}>
          <Image
            src={Phone}
            width="30"
            height="30"
            objectFit="cover"
            alt=""
            className={styles.cIcon}
          />
          <span className={styles.cContact}>+8801860060068</span>
        </div>
        <div className={styles.cInfoItem}>
          <ul>
            <li className={styles.footerIcons}>
              <a
                href="https://www.facebook.com/profile.php?id=100022439445805"
                target="_blank"
                rel="noreferrer"
              >
                <FontAwesomeIcon
                  icon={faFacebookF}
                  style={{
                    fontSize: 25,
                    padding: '7px',
                    backgroundColor: '#0D88F0',
                    color: '#fff',
                  }}
                  className={styles.faceB}
                />
              </a>
            </li>
            <li className={styles.footerIcons}>
              <a
                href="https://twitter.com/Alim47989954"
                target="_blank"
                rel="noreferrer"
              >
                <FontAwesomeIcon
                  icon={faTwitter}
                  style={{
                    fontSize: 25,
                    padding: '7px',
                    backgroundColor: '#fff',
                    color: '#1D9BF0',
                  }}
                />
              </a>
            </li>
            <li className={styles.footerIcons}>
              <a
                href="https://www.linkedin.com/in/md-alim-1822631a6/"
                target="_blank"
                rel="noreferrer"
              >
                <FontAwesomeIcon
                  icon={faLinkedinIn}
                  style={{
                    fontSize: 25,
                    padding: '7px',
                    backgroundColor: '#0077B5',
                    color: '#fff',
                  }}
                />
              </a>
            </li>
            <li className={styles.footerIcons}>
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noreferrer"
              >
                <FontAwesomeIcon
                  icon={faInstagram}
                  style={{
                    fontSize: 25,
                    fontWeight: 'bold',
                    padding: '7px',
                    backgroundColor: 'crimson',
                    color: '#fff',
                  }}
                />
              </a>
            </li>
            {/* <li className={styles.footerIcons}>
              <FontAwesomeIcon icon={faGithub} style={{ fontSize: 25 }} />
            </li> */}
          </ul>
        </div>
      </footer>

      <hr className={styles.paragraphFooter} />
      <div className={styles.paragraphFooter}>
        <p>
          Copyright &copy; {new Date().getFullYear()} All rights reserved |
          iTechBd
        </p>
      </div>
    </div>
  );
};

export default Footer;
