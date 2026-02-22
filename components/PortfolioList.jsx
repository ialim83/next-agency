import React from 'react';
import Image from 'next/image';
import styles from '../styles/PortfolioList.module.css';

function PortfolioList({ img, link }) {
  return (
    <div className={styles.p}>
      <div className={styles.pBrowser}>
        <div className={styles.pCircle}></div>
        <div className={styles.pCircle}></div>
        <div className={styles.pCircle}></div>
      </div>
      <a href={link} target="_blank" rel="noreferrer">
        <Image
          src={img}
          width="340"
          height="800"
          objectFit="responsive"
          alt=""
          className={styles.pImg}
        />
      </a>
    </div>
  );
}

export default PortfolioList;
