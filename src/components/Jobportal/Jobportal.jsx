import React from 'react';

const JobPortalUI = () => {
    return (
        <div className="font-sans bg-gray-50 font-Gilroy min-h-screen">
            <header className="bg-blue-950 text-white p-4  font-Gilroy text-center"
                style={{ fontSize: "clamp(1rem , 5vw, 2rem)" }}
            >
                Trusted by <span className="font-bold">900+ businesses</span> our solutions excel across diverse sectors.

                <div className='grid grid-cols-6 place-items-center mt-7 max-w-7xl mx-auto  gap-4'>
                    <img src='https://gajananskilltech.com/src/assets/client1-DQm5_JKM.png' alt='' className='w-24 h-24 object-contain' />
                    <img src='https://gajananskilltech.com/src/assets/client2-DXKEmoBJ.png' alt='' className='w-24 h-24 object-contain' />
                    <img src='https://gajananskilltech.com/src/assets/client3-Dk7MsZdZ.png' alt='' className='w-24 h-24 object-contain' />
                    <img src='https://gajananskilltech.com/src/assets/client4-C3ZZO9cV.png' alt='' className='w-24 h-24 object-contain' />
                    <img src='https://gajananskilltech.com/src/assets/client5-HJq4oPNj.png' alt='' className='w-24 h-24 object-contain' />
                    <img src='https://gajananskilltech.com/src/assets/client6-ItF5svo9.png' alt='' className='w-24 h-24 object-contain' />
                </div>
            </header>

            <div className="xl:max-w-[80vw] font-Gilroy  mx-auto p-10">
                <h1 className="text-4xl font-bold mb-4">About Us</h1>
                <h2 className="text-3xl font-bold mb-4">
                    Gajanan SkillTech ltd: Elevating Recruitment Excellence – Your Dedicated Partner for Comprehensive Hiring Solutions.
                </h2>
                <div className="flex flex-col xl:flex-row items-center gap-8">
                    <p className="text-lg text-gray-700 leading-relaxed flex-1">
                        At Gajanan SkillTech ltd, we redefine workforce solutions as your strategic partner. Specialising in permanent staffing,
                        temporary staffing, Applicant Tracking Systems (ATS), and a robust talent database, we deliver tailored
                        staffing services that align seamlessly with your business objectives. Our dedicated team, with years of
                        industry expertise, is committed to understanding your unique needs, ensuring you access top-tier talent.
                        Whether you're a startup or an established enterprise, our holistic approach to staffing contributes to your
                        success. Trusted by over 900+ businesses, we pride ourselves on reliability and a commitment to excellence.
                        Elevate your team with our transformative staffing solutions, unlocking the full potential of your workforce
                        for enduring success.
                    </p>

                    <img
                        src="https://gajananskilltech.com/src/assets/bgbgbg-DOR9Ixw9.jpeg"
                        alt="Professional woman on call"
                        className="rounded-2xl shadow-lg flex-1 xl:max-w-xl"
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                    <div className="text-center p-4 rounded-2xl shadow-md bg-white">
                        <div className="w-14 h-14 mx-auto bg-green-500 text-white rounded-full flex items-center justify-center mb-4">
                            <span>👤</span>
                        </div>
                        <h3 className="text-xl font-semibold">Permanent staffing excellence</h3>
                        <p className="mt-2 text-gray-600">
                            Empowering your team with enduring success through expertly crafted permanent staffing solutions
                        </p>
                    </div>

                    <div className="text-center p-4 rounded-2xl shadow-md bg-white">
                        <div className="w-14 h-14 mx-auto bg-blue-500 text-white rounded-full flex items-center justify-center mb-4">
                            <span>👥</span>
                        </div>
                        <h3 className="text-xl font-semibold">Dynamic temp solutions</h3>
                        <p className="mt-2 text-gray-600">
                            Agile temporary staffing solutions tailored to your business needs, ensuring flexibility and efficiency
                        </p>
                    </div>

                    <div className="text-center p-4 rounded-2xl shadow-md bg-white">
                        <div className="w-14 h-14 mx-auto bg-orange-500 text-white rounded-full flex items-center justify-center mb-4">
                            <span>⚙️</span>
                        </div>
                        <h3 className="text-xl font-semibold">Smart Hiring Suite</h3>
                        <p className="mt-2 text-gray-600">
                            Revolutionise hiring with our ATS, a robust database, and a dynamic job board—your all-in-one solution
                            for streamlined talent acquisition
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default JobPortalUI;