import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer style={{ textAlign: 'center', padding: '1rem 0', background: '#f1f1f1' }}>
            <p>&copy; {new Date().getFullYear()} Nattawan Boonrod. All rights reserved.</p>
            <nav>
                <a href="/about">About</a> | 
                <a href="/projects">Projects</a> | 
                <a href="/contact">Contact</a>
            </nav>
        </footer>
    );
};

export default Footer;