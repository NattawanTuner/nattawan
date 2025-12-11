import React from 'react';
import Layout from '../components/Layout';
import ProjectCard from '../components/ProjectCard';
import projectsData from '../data/projects';

const Projects = () => {
    return (
        <Layout>
            <h1>Projects</h1>
            <div className="projects-container">
                {projectsData.map((project) => (
                    <ProjectCard key={project.id} project={project} />
                ))}
            </div>
        </Layout>
    );
};

export default Projects;