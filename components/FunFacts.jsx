import React from 'react';
import Image from 'next/image';
import styles from '../styles/FunFacts.module.css';
import fun1 from '../public/img/fun1.png';
import fun2 from '../public/img/fun2.png';
import fun3 from '../public/img/fun3.png';
import fun4 from '../public/img/fun4.png';

const FunFacts = () => {
  return (
    <div className={styles.funFact}>
      <h1 className={styles.funTitle}>Fun Facts</h1>
      <div className={styles.funRow}>
        <div className={styles.funFlex}>
          <div className={styles.fun}>
            <Image
              src={fun1}
              width="80"
              height="80"
              objectFit="contain"
              alt="web developer"
            />
            <h5>Happy Clients</h5>
            <h2>578</h2>
          </div>
          <div className={styles.fun}>
            <Image
              src={fun2}
              width="80"
              height="80"
              objectFit="contain"
              alt="web developer"
            />
            <h5>Working Hours</h5>
            <h2>578</h2>
          </div>
          <div className={styles.fun}>
            <Image
              src={fun3}
              width="80"
              height="80"
              objectFit="contain"
              alt="web developer"
            />
            <h5>Awards Won</h5>
            <h2>15</h2>
          </div>
          <div className={styles.fun}>
            <Image
              src={fun4}
              width="80"
              height="80"
              objectFit="contain"
              alt=""
            />
            <h5>Coffee Consumed</h5>
            <h2>1,286</h2>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FunFacts;
