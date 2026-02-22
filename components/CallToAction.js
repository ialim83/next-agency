import React from 'react';
import styles from '../styles/Call.module.css';
import Image from 'next/image';
import web from '../public/img/google.png';

function CallToAction() {
  return (
    <div className={styles.calCon}>
      <div className={styles.cTa}>
        <div className={styles.cTd}>
          <div className="callText">
            <h1 className={styles.cTitle}>Need Website !</h1>
            <h4 className={styles.cTitle}>So, Why Late !</h4>
            <a href="#contact">
              <h4 className={styles.cTaText}>Let&apos;s get started</h4>
            </a>
          </div>
          <div className="">
            <Image src={web} width="300" height="300" alt="" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default CallToAction;
