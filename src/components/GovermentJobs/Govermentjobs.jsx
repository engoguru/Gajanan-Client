import React from 'react';
import { useNavigate } from 'react-router-dom';

const projects = [
  {
    id: 1,
    title: 'DDUGKY 2.0',
    description: 'Deen Dayal Upadhyaya Grameen Kaushalya Yojana - skill development for rural youth.',
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSk_pq5ql-DGblM9PUpCHuc_wzNIYws2lRsow&s',
  },
  {
    id: 2,
    title: 'PMKVY',
    description: 'Pradhan Mantri Kaushal Vikas Yojana - short-term skill training for youth.',
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCMOEnZVszvbpKjhKEzk0W_PWXBoL4AkpBsA&s',
  },
  {
    id: 3,
    title: 'Deen Dayal Upadhyaya Grameen Kaushalya Yojana (DDU‑GKY)',
    description: 'Empowering citizens through digital literacy and digital infrastructure.',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/en/a/ab/Deen_Dayal_Upadhyaya_Grameen_Kaushalya_Yojana.jpg',
  },
  {
    id: 4,
    title: 'Pradhan Mantri Kaushal Vikas Yojana 4.0 (PMKVY 4.0)',
    description: 'Short Term Training (STT) Recognition of Prior Learning(RPL) Special Projects for new/emerging job roles.',
    imageUrl: 'https://sarkariyojana.com/wp-content/uploads/2024/09/PMKVY-4.0-Online-Registration.webp',
  },
  {
    id: 5,
    title: 'Craftsmen Training Scheme (CTS) & ITI Courses',
    description: '6 months–2 years; trade-based vocational training via ITIs.',
    imageUrl: 'https://itiadmissions.kerala.gov.in/images/1.jpg',
  },
  {
    id: 6,
    title: 'Pradhan Mantri YUVA Yojana',
    description: 'Training, mentorship, guidance, access to funding.',
    imageUrl: 'https://gyansky.com/wp-content/uploads/2024/01/Pradhan-Mantri-Yuva-Yojana-.jpg',
  },
];

const Govermentjobs = () => {
  const navigate = useNavigate();

  const handleCardClick = (id) => {
    navigate(`/government-job/${id}`);
  };

  const handleButtonClick = (e) => {
    e.stopPropagation(); // Prevent card click event
    navigate('/contactus');
  };

  return (
    <div>
      <div className="text-center p-10 bg-gray-900 mb-14">
        <h1 className="text-4xl sm:text-5xl font-bold font-Gilroy text-white mb-4">
          Explore Govt Courses
        </h1>
        <p className="text-sm sm:text-md leading-6 mt-5 text-white max-w-2xl mx-auto">
          Unlock opportunities with our government-certified courses. Gain skills that are recognized nationwide,
          boost your employability, and take your career forward with trusted certifications.
        </p>
        <div className="mt-6 w-20 mx-auto border-t-4 border-teal-500"></div>
      </div>

      <div className="max-w-7xl font-Gilroy mx-auto p-6">
        <h1 className="text-4xl font-bold text-center mb-10">Current Government Skill & Employment Programs</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              onClick={() => handleCardClick(project.id)}
              className="flex flex-col justify-between h-full cursor-pointer rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300 transform hover:scale-105 bg-white"
            >
              <img
                src={project.imageUrl}
                alt={project.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h2 className="text-2xl font-semibold mb-2">{project.title}</h2>
                  <p className="text-gray-600">{project.description}</p>
                </div>
                <button
                  onClick={handleButtonClick}
                  className="bg-teal-500 text-white font-semibold py-3 px-6 rounded-lg mt-6 shadow-md focus:outline-none focus:ring-4 focus:ring-teal-300"
                >
                  Apply Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Govermentjobs;
