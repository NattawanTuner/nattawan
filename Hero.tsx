import React from 'react';
import styles from '../styles/Home.module.css';

const Hero: React.FC = () => {
    return (
        <div className={styles.hero}>
            <h1>Welcome to My Portfolio</h1>
            <p>I'm Nattawan Boonrod, a passionate developer.</p>
            <a href="#projects" className={styles.ctaButton}>View My Projects</a>
        </div>
    );
};

export default Hero;