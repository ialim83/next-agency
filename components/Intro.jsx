import React from 'react';
import styles from '../styles/Intro.module.css';
import Image from 'next/image';
import Me from '../public/img/man.png';

function Intro() {
  return (
    <div className={styles.i} id="intro">
      <div className={styles.iRight}>
        <div className={styles.imgD}>
          <Image
            src={Me}
            width="300"
            height="300"
            objectFit="contain"
            alt=""
            className={styles.iImg}
          />
        </div>
      </div>
      <div className={styles.iLeft}>
        <div className={styles.iRightWrapper}>
          <h2 className={styles.iIntro}>Hello, my name is</h2>
          <h1 className={styles.iName}>Alim Mondol</h1>
          <div className={styles.iTitle}>
            <div className={styles.iTitleWrapper}>
              <div className={styles.iTitleItem}>Web Developer</div>
              <div className={styles.iTitleItem}>UI/UX Designer</div>
              <div className={styles.iTitleItem}>Photographer</div>
              <div className={styles.iTitleItem}>Graphic Designer</div>
              <div className={styles.iTitleItem}>Content Creator</div>
            </div>
          </div>
          <p className={styles.iDesc}>
            I design and develop services for customers of all sizes,
            specializing in creating stylish , modern websites, web services and
            online stores
          </p>
          <div>
            <button className={styles.button}>See our portfolio</button>
            {/* <button className={styles.button}>Let us connect</button> */}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Intro;
