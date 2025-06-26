import React from 'react';
import { FaShieldAlt, FaRocket, FaHandsHelping } from 'react-icons/fa';

const values = [
  {
    icon: <FaShieldAlt size={24} />, 
    title: 'Integrity',
    description: 'At GetWork, integrity guides every decision we make. We uphold honesty, transparency, and ethical standards in all our interactions.'
  },
  {
    icon: <FaRocket size={24} />, 
    title: 'Innovation',
    description: 'Innovation is at the heart of our approach. We leverage cutting-edge technology and creative thinking to deliver standout solutions.'
  },
  {
    icon: <FaHandsHelping size={24} />, 
    title: 'Relationships',
    description: 'We build lasting relationships founded on trust and collaboration, ensuring every partnership is a journey of mutual growth.'
  },
];

const OurValuesTimeline = () => (
  <div className="bg-white py-16 px-4">
    <div className="max-w-4xl mx-auto text-center mb-12">
      <h2 className="text-4xl font-bold">Our Values</h2>
      <p className="text-gray-600 mt-4">
        Our core values define who we are and how we work. From integrity to innovation, we are committed to building exceptional partnerships.
      </p>
    </div>

    <div className="relative max-w-3xl mx-auto">
      {/* Central line */}
      <div className="absolute left-1/2 top-0 transform -translate-x-1/2 h-full border-l-2 border-blue-200"></div>

      <div className="space-y-12">
        {values.map((value, idx) => (
          <div
            key={idx}
            className={`flex items-center w-full ${idx % 2 === 0 ? 'justify-start' : 'justify-end'}`}
          >
            <div className="w-full md:w-1/2">
              <div className="flex items-center">
                <div className="bg-blue-600 text-white p-3 rounded-full mr-4 shadow-lg">
                  {value.icon}
                </div>
                <h3 className="text-2xl font-semibold text-gray-800">{value.title}</h3>
              </div>
              <p className="mt-4 text-gray-700 pl-12">
                {value.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default OurValuesTimeline;
