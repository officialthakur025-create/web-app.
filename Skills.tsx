import React from 'react';
import DonutChart from './DonutChart';
import BarChart from './BarChart';
import { useInView } from 'react-intersection-observer';

const Skills: React.FC = () => {
    const { ref, inView } = useInView({
        triggerOnce: true,
        threshold: 0.1,
    });
    
    const chartContainerStyle = `relative w-full max-w-[600px] mx-auto h-[300px] max-h-[400px] md:h-[350px]`;

    return (
        <section ref={ref} id="skills" className="my-16 md:my-24">
            <h2 className={`font-anton text-4xl md:text-5xl font-bold text-center text-white mb-12 uppercase transition-all duration-700 ease-out ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
                My Skill Universe 🌌
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-8">
                <div className={`p-6 transition-all duration-700 ease-out ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
                    <h3 className="font-anton text-2xl font-bold text-white mb-1 uppercase">Core Skill Focus ✨</h3>
                    <p className="text-sm text-gray-400 mb-4">A breakdown of my primary specializations.</p>
                    <div className={chartContainerStyle}>
                        <DonutChart />
                    </div>
                </div>
                <div className={`p-6 transition-all duration-700 ease-out delay-200 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
                    <h3 className="font-anton text-2xl font-bold text-white mb-1 uppercase">Software Proficiency 💻</h3>
                    <p className="text-sm text-gray-400 mb-4">Confidence level across key design software.</p>
                    <div className={chartContainerStyle}>
                        <BarChart />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Skills;