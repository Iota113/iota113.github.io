import React from 'react';
import { motion } from 'motion/react';
import { useSeason } from '../context/SeasonContext';
import { ProjectCard } from '../components/ProjectCard';
import { projects } from '../data/projects';

export const Projects: React.FC = () => {
    const { season } = useSeason();


    return (
        <div className="mx-auto max-w-[1300px] px-[5%] py-16 transition-colors duration-700">
            <header className="mb-12 md:mb-16 text-natural-text">
                <h1 className="text-4xl md:text-6xl font-light tracking-tighter leading-none mb-8">
                    Projects
                </h1>
                <p className="max-w-2xl text-natural-muted text-lg serif-italic leading-relaxed">
                    Whacky stuff I am satisfied enough to share.
                </p>
            </header>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((project, index) => (
                    <ProjectCard
                        key={project.id}
                        project={project}
                        index={index}
                    />
                ))}
            </div>
        </div>
    );
};