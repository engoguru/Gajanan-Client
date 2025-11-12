import React from 'react';
import { useParams } from 'react-router-dom';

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
        description: '6 months–2 years; trade-based vocational training via ITIs .',
        imageUrl: 'https://itiadmissions.kerala.gov.in/images/1.jpg',
    },
    {
        id: 6,
        title: 'Pradhan Mantri YUVA Yojana',
        description: 'Training, mentorship, guidance, access to funding.',
        imageUrl: 'https://gyansky.com/wp-content/uploads/2024/01/Pradhan-Mantri-Yuva-Yojana-.jpg',
    },
];
const GovernmentJobDetail = () => {
  const { id } = useParams();
  const projectId = parseInt(id, 10);

  const project = projects.find((p) => p.id === projectId);

  if (!project) {
    return (
      <div className="max-w-4xl  mx-auto p-6">
        <h1 className="text-3xl font-bold mb-4">Project Not Found</h1>
        <p className="text-lg">No government job found for ID: <strong>{id}</strong></p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl font-Gilroy mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">{project.title}</h1>
      <img
        src={project.imageUrl}
        alt={project.title}
        className="w-full h-96 object-cover rounded-lg mb-6"
      />
      <p className="text-lg text-gray-700">{project.description}</p>
    </div>
  );
};

export default GovernmentJobDetail;
