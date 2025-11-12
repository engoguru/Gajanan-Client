import React from 'react';

const industries = [
    { title: 'Telecommunication', imageUrl: 'https://anjaneyauniversity.ac.in/uploads/51ba570fe68fc088e0a942bdf8700cdce7eb8b1d/1678529179et2.jpeg' },
    { title: 'Banking & Finance', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsWhKXo6Eu2nOCpW07bZm7Og3ji942gYZDSA&s' },
    { title: 'Healthcare', imageUrl: 'https://images.news18.com/ibnlive/uploads/2022/01/hospital-16412674244x3.jpg' },
    { title: 'Tech Hiring', imageUrl: 'https://hiretechtalent.com/wp-content/themes/hiretechtalent/src/assets/images/talent/banner-image.svg' },
    { title: 'Energy & Utilities', imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQuseZn6qsk0dl5gGVFXd9P50G976ODeAUc1w&s' },
    { title: 'Education', imageUrl: 'https://habitatbroward.org/wp-content/uploads/2020/01/10-Benefits-Showing-Why-Education-Is-Important-to-Our-Society.jpg' },
];

const IndustriesGrid = () => {
    return (
        <div className="py-12 px-4">
            <div className="max-w-7xl mx-auto font-Gilroy text-center">
                <h2 className="text-3xl text-primary font-bold mb-2">Industries</h2>
                <p className="text-gray-600 mb-10">
                    Navigating unique landscapes, our recruiters leverage deep industry insights to match exceptional talent seamlessly across varied domains.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {industries.map((industry, index) => (
                        <div key={index} className="rounded-xl overflow-hidden shadow-lg relative">
                            <img src={industry.imageUrl} alt={industry.title} className="w-full h-60 object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end justify-center p-4">
                                <h3 className="text-white font-semibold text-xl">{industry.title}</h3>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default IndustriesGrid;