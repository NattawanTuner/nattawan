import React from 'react';
import Layout from '../components/Layout';
import Hero from '../components/Hero';
import styles from '../styles/Home.module.css';

const Home: React.FC = () => {
    return (
        <Layout>
            <div className={styles.container}>
                <Hero />
                <section className={styles.overview}>
                    <h2>Welcome to My Portfolio</h2>
                    <p>
                        I am Mr. Nattawan Bunrowd, a passionate developer with a focus on creating
                        innovative solutions. Explore my projects and learn more about my skills and
                        experiences.
                    </p>
                </section>
            </div>
        </Layout>
    );
};

export default Home;