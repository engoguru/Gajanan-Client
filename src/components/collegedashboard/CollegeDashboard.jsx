import React, { useState, useEffect, useCallback } from 'react';

import { useDispatch, useSelector } from 'react-redux';

import { CollegeSidebar } from './CollegeSidebar';
import CollegeProfileTabs from './tabs/CollegeProfileTabs';
import AdminStudentCreate from './tabs/AddstudentsTab';
import GetAllStudentsProfile from './tabs/Getallstudentsprofile';


const CollegeDashboard = () => {


    const [selectedTab, setSelectedTab] = useState(() => {
        return localStorage.getItem('selectedTab') || 'profile';
    });


    useEffect(() => {
        localStorage.setItem('selectedTab', selectedTab);
    }, [selectedTab]);


  
    const tabComponents = {
        profile: <CollegeProfileTabs />,
        Addstudent : <AdminStudentCreate />,
        allstudents : <GetAllStudentsProfile />
    };


    return (
        <div className="min-h-screen bg-gray-100">
            <div className="flex flex-col md:flex-row">
                <MemoizedSidebar selectedTab={selectedTab} setSelectedTab={setSelectedTab} />
                <main
                    className={`flex-1 grid ${selectedTab === 'jobs' ? 'grid-cols-3' : 'grid-cols-1'
                        } gap-4 p-4`}
                >
                    <div className={selectedTab === 'jobs' ? 'col-span-1' : 'col-span-full'}>
                        {tabComponents[selectedTab] || (
                            <div className="p-4">Unknown selected tab</div>
                        )}
                    </div>
                    {selectedTab === 'jobs' && (
                        <div className="col-span-2 flex">
                            <div className="flex-1">
                                {detailsComponent[selectedTab] || (
                                    <div className="p-4">Unknown details tab</div>
                                )}
                            </div>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
};

const MemoizedSidebar = React.memo(CollegeSidebar);

export default CollegeDashboard;
