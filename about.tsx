import React from 'react';
import Layout from '../components/Layout';

const About: React.FC = () => {
    return (
        <Layout>
            <div className="about-container">
                <h1>About Nattawan Bunrowd</h1>
                <p>
                    Nattawan Bunrowd is a passionate software developer with a strong background in web development and a keen interest in creating user-friendly applications. With experience in various programming languages and frameworks, Nattawan is dedicated to delivering high-quality code and innovative solutions.
                </p>
                <h2>Skills</h2>
                <ul>
                    <li>JavaScript / TypeScript</li>
                    <li>React / Next.js</li>
                    <li>Node.js</li>
                    <li>HTML / CSS</li>
                    <li>Responsive Design</li>
                </ul>
                <h2>Experience</h2>
                <p>
                    Nattawan has worked on multiple projects, ranging from small personal websites to large-scale applications. His ability to adapt and learn new technologies quickly has allowed him to contribute effectively to various teams and projects.
                </p>
            </div>
        </Layout>
    );
};

export default About;