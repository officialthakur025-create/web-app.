import React from 'react';
import { useInView } from 'react-intersection-observer';

interface JourneyItemProps {
    date: string;
    title: string;
    company: string;
    description?: string;
}

const journeyData: JourneyItemProps[] = [
    {
        date: '2023 – PRESENT',
        title: 'Architectural Intern 🏗️',
        company: 'ARCS Construction, Deoria',
        description: 'Creating detailed 2D/3D designs for residential and commercial projects using AutoCAD and SketchUp.'
    },
    {
        date: '2023 – PRESENT',
        title: 'Freelance Graphic Designer 🖌️',
        company: 'Self-Employed',
        description: 'Designing logos, social media ads, and digital illustrations for clients using Adobe, Canva, and Figma.'
    },
    {
        date: '2023',
        title: 'Diploma, Architectural Assistantship 🎓',
        company: 'Maharana Pratap Polytechnic, Gorakhpur',
    },
    {
        date: '2020',
        title: 'Higher Secondary 📚',
        company: 'Nav Jeevan Mission School, Deoria',
    }
];

const JourneyItem: React.FC<JourneyItemProps> = ({ date, title, company, description }) => (
    <div>
        <span className="text-sm font-semibold text-gray-400">{date}</span>
        <h3 className="text-2xl font-bold text-white mt-1">{title}</h3>
        <p className="text-md font-medium text-gray-300">{company}</p>
        {description && <p className="text-sm mt-2 text-gray-400">{description}</p>}
    </div>
);


const Journey: React.FC = () => {
    const { ref, inView } = useInView({
        triggerOnce: true,
        threshold: 0.1,
    });

    return (
        <section ref={ref} id="journey" className="my-16 md:my-24">
            <h2 className={`font-anton text-4xl md:text-5xl font-bold text-center text-white mb-12 uppercase transition-all duration-700 ease-out ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
                My Journey 🚀
            </h2>
            <div className={`grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10 max-w-4xl mx-auto transition-all duration-700 ease-out delay-200 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
                {journeyData.map((item, index) => (
                    <JourneyItem key={index} {...item} />
                ))}
            </div>
        </section>
    );
};

export default Journey;