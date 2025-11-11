import React from 'react';
import { useInView } from 'react-intersection-observer';

const Footer: React.FC = () => {
    const { ref, inView } = useInView({
        triggerOnce: true,
        threshold: 0.1,
    });

    return (
        <footer ref={ref} className={`text-center my-16 md:my-24 py-8 border-t border-gray-800 transition-all duration-1000 ease-out ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
            <p className="text-lg text-gray-300 mb-8">Thanks for stopping by! Let's create something amazing together.</p>
            <p className="font-anton text-3xl font-bold text-white uppercase">Get in Touch 📬</p>
            
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 mt-8">
                <a 
                    href="tel:+919044705565" 
                    className="inline-block bg-white text-black font-bold px-8 py-3 text-sm transition-all duration-300 ease-in-out transform hover:scale-105 hover:bg-gray-200 hover:shadow-lg hover:shadow-purple-500/50 uppercase tracking-wider w-full md:w-auto"
                >
                    Call Me 📞
                </a>
                <a 
                    href="mailto:officialthakur025@gmail.com" 
                    className="inline-block bg-white text-black font-bold px-8 py-3 text-sm transition-all duration-300 ease-in-out transform hover:scale-105 hover:bg-gray-200 hover:shadow-lg hover:shadow-purple-500/50 uppercase tracking-wider w-full md:w-auto"
                >
                    Email Me 📧
                </a>
                <a 
                    href="sms:+919044705565" 
                    className="inline-block bg-white text-black font-bold px-8 py-3 text-sm transition-all duration-300 ease-in-out transform hover:scale-105 hover:bg-gray-200 hover:shadow-lg hover:shadow-purple-500/50 uppercase tracking-wider w-full md:w-auto"
                >
                    Text Me 💬
                </a>
            </div>

            <p className="text-sm text-gray-400 mt-8">Lucknow, U.P India</p>

            <p className="mt-6">
                <a 
                    href="https://www.behance.net/Shreyanshh" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="inline-block text-white font-semibold transition-all duration-300 ease-in-out transform hover:scale-110 hover:text-gray-300 hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]"
                >
                    BEHANCE
                </a>
            </p>
        </footer>
    );
};

export default Footer;