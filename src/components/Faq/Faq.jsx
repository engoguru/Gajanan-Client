import React, { useState } from 'react';

const faqs = [
    { question: "Seamless Onboarding Excellence", answer: "Detailed explanation about Seamless Onboarding Excellence." },
    { question: "Industry Wise Expert Recruitment Team", answer: "Information on Industry Wise Expert Recruitment Team." },
    { question: "AI Driven Screening", answer: "Insights about AI Driven Screening." },
    { question: "Customised Client Alignment", answer: "Explanation about Customised Client Alignment." },
];

const FAQSection = () => {
    const [activeIndex, setActiveIndex] = useState(null);

    const toggleFAQ = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <div className="bg-blue-50 font-Gilroy py-12 px-4">
            <div className="max-w-7xl mx-auto text-center">
                <h2 className="text-4xl font-bold text-primary mb-4">Our Process</h2>
                <p className="text-gray-600 mb-8">
                    Embark on a journey of precision and excellence: From industry-tailored talent discovery to customized client alignment and a seamless onboarding experience, our three-circle process ensures a tailored, end-to-end recruitment solution.
                </p>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div key={index} className="border-b border-gray-300 py-2">
                            <button
                                className="w-full flex justify-between items-center text-left text-lg font-semibold py-2"
                                onClick={() => toggleFAQ(index)}
                            >
                                <span className='text-primary'>{faq.question}</span>
                                <span>{activeIndex === index ? '▲' : '▼'}</span>
                            </button>
                            {activeIndex === index && (
                                <div className="mt-2 text-gray-700">
                                    {faq.answer}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default FAQSection;
