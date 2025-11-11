import React from 'react';
import { useInView } from 'react-intersection-observer';

interface ServiceItemProps {
    title: string;
    icon: string;
    description: string;
}

const servicesData: ServiceItemProps[] = [
    {
        title: 'Branding & Logo Design',
        icon: '🏷️',
        description: 'Delivering professional logos and brand identities that stand out.'
    },
    {
        title: 'Digital & Ad Design',
        icon: '📱',
        description: 'Creating engaging social media ads and vibrant digital illustrations.'
    },
    {
        title: '2D/3D Visualization',
        icon: '🧊',
        description: 'Combining architectural knowledge with design skills for technical visuals.'
    }
];

const ServiceItem: React.FC<ServiceItemProps> = ({ title, icon, description }) => (
    <div>
        <h3 className="font-anton text-3xl font-bold text-white">
            {title} {icon}
        </h3>
        <p className="text-sm mt-2 text-gray-400">{description}</p>
    </div>
);

const Services: React.FC = () => {
    const { ref, inView } = useInView({
        triggerOnce: true,
        threshold: 0.1,
    });

    return (
        <section ref={ref} id="services" className="my-16 md:my-24">
            <h2 className={`font-anton text-4xl md:text-5xl font-bold text-center text-white mb-12 uppercase transition-all duration-700 ease-out ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
                Core Services 🛠️
            </h2>
            <div className={`grid grid-cols-1 md:grid-cols-3 gap-8 text-center max-w-5xl mx-auto transition-all duration-700 ease-out delay-200 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
                {servicesData.map((service, index) => (
                    <ServiceItem key={index} {...service} />
                ))}
            </div>
        </section>
    );
};

export default Services;