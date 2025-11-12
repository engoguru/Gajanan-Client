import React, { useState, useEffect, useCallback } from 'react';

import { EmployerSidebar } from './EmployerSidebar';
import { useDispatch, useSelector } from 'react-redux';
import EmployerProfileTabs from './tabs/EmployerProffileTab';
import Postjob from './tabs/Postjob';
import ViewAllJobs from './tabs/ViewAllJobs';


const EmployerDashboard = () => {
    const dispatch = useDispatch();
    const { items: jobs, current: selectedJob, loading, error } = useSelector(state => state?.jobs) || [];


    const [selectedTab, setSelectedTab] = useState(() => {
        return localStorage.getItem('selectedTab') || 'profile';
    });


    useEffect(() => {
        localStorage.setItem('selectedTab', selectedTab);
    }, [selectedTab]);


    useEffect(() => {
        if (selectedTab === 'jobs') {
            dispatch(fetchJobs());
        }
    }, [dispatch, selectedTab]);

    const handleSelect = useCallback((job) => {
        dispatch(fetchJobById(job._id || job.id));
    }, [dispatch]);

    const tabComponents = {
        profile: <EmployerProfileTabs />,
        postjobs : <Postjob />,
        viewjobs: <ViewAllJobs />
    };


    return (
        <div className="min-h-screen bg-gray-300">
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

const MemoizedSidebar = React.memo(EmployerSidebar);

export default EmployerDashboard;
