import React from 'react';
import { FaDatabase, FaUsers, FaGlobe, FaSmile, FaBolt, FaChartLine } from 'react-icons/fa';

const stats = [
    { icon: <FaDatabase size={32} />, value: '1.9M+', label: 'Talent Database' },
    { icon: <FaChartLine size={32} />, value: '30k+', label: 'Successful Placements' },
    { icon: <FaGlobe size={32} />, value: '50+', label: 'Nationwide Talent Network (Cities)' },
    { icon: <FaSmile size={32} />, value: '100%', label: 'Client Satisfaction' },
    { icon: <FaBolt size={32} />, value: '100%', label: 'Recruitment Efficiency' },
    { icon: <FaUsers size={32} />, value: '12', label: 'Industry Expertise' },
];

const testimonials = [
    {
        quote: 'Their tailored approach and deep industry insight resulted in a seamless hiring experience for us.',
        name: 'Hemlatha',
        title: 'Executive HR, Red FM',
        avatarUrl: 'https://i.pravatar.cc/100?img=1',
    },
    {
        quote: 'Working with GetWork was a game-changer for us. Their commitment to finding the right fit spoke for itself.',
        name: 'Prasad',
        title: 'Assistant Manager - HR, ABM',
        avatarUrl: 'https://i.pravatar.cc/100?img=2',
    },
    {
        quote: "GetWork's innovative tools made our hiring process efficient and effective. Their dedication stands out.",
        name: 'Nikita',
        title: 'Marketing Strategist, High Life',
        avatarUrl: 'https://i.pravatar.cc/100?img=3',
    },
    {
        quote: 'Exceptional service and attention to detail set GetWork apart. A truly trusted partner.',
        name: 'Rohit',
        title: 'Operations Lead, TechSolutions',
        avatarUrl: 'https://i.pravatar.cc/100?img=4',
    },
];

const ReasonsAndTestimonials = () => (
    <div className="bg-gray-50 font-Gilroy">
        {/* Reasons Section */}
        <section className="px-6 py-16">
            <div className="max-w-7xl mx-auto text-center">
                <h2 className="text-3xl font-bold text-gray-900">Reasons to choose GetWork</h2>
                <p className="mt-4 text-gray-700">
                    Harness AI-driven recruitment, benefit from expert-tailored solutions, and experience unwavering client trust.
                    Our proven record of top-tier talent and customised staffing solutions will elevate your success.
                </p>
                <button className="mt-8 inline-block bg-primary hover:bg-blue-800 text-white font-medium py-3 px-6 rounded-lg shadow-md transition-transform transform hover:-translate-y-1">
                    Contact Sales to Book a Demo
                </button>

                <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {stats.map((stat, idx) => (
                        <div key={idx} className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center text-center hover:shadow-2xl transition-shadow">
                            <div className="text-primary mb-4">{stat.icon}</div>
                            <p className="text-3xl font-extrabold text-gray-900">{stat.value}</p>
                            <p className="mt-2 text-gray-600">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* Testimonials Section */}
        <section className="px-6 py-16 bg-white">
            <div className="max-w-7xl mx-auto text-center">
                <p className="text-xl text-primary uppercase tracking-wider">Testimonials</p>
                <h2 className="mt-2 text-3xl font-bold text-gray-900">What our clients say about GetWork services</h2>
                <p className="mt-4 text-gray-700 max-w-2xl mx-auto">
                    Real feedback from satisfied clients highlights our commitment to excellence, efficiency, and partnership.
                </p>

                <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {testimonials.map((t, idx) => (
                        <div key={idx} className="bg-gray-50 rounded-xl p-6 shadow-inner hover:shadow-lg transition-shadow">
                            <div className="flex items-center mb-4">
                                <img src={t.avatarUrl} alt={t.name} className="w-12 h-12 rounded-full mr-3" />
                                <div className="text-left">
                                    <p className="font-semibold text-gray-900">{t.name}</p>
                                    <p className="text-sm text-gray-600">{t.title}</p>
                                </div>
                            </div>
                            <p className="text-gray-700 italic">“{t.quote}”</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    </div>
);

export default ReasonsAndTestimonials;