import React, { useState, useEffect, useCallback } from 'react';
import { AgencySidebar } from './AgencySidebar';
import AgencyProfileTab from './tabs/AgencyProfileTab';
import AddStudentsTab from './tabs/AddStudentsTab';
import Getallstudentprofile from './tabs/Getallstudentprofile';

const AgencyDashboard = () => {
  const [selectedTab, setSelectedTab] = useState(() => {
    return localStorage.getItem('selectedTab') || 'profile';
  });
  // NEW: State to track which student is being edited
  const [editStudent, setEditStudent] = useState(null);

  useEffect(() => {
    localStorage.setItem('selectedTab', selectedTab);
  }, [selectedTab]);

  // Callback when edit is requested
  const handleEditStudent = useCallback((student) => {
    setEditStudent(student);
    setSelectedTab('Addstudent');
  }, []);

  // Callback after save or cancel (to return to students list)
  const handleStudentEditSuccess = useCallback(() => {
    setEditStudent(null);
    setSelectedTab('allstudents');
  }, []);

  const tabComponents = {
    profile: <AgencyProfileTab />,
    Addstudent: (
      <AddStudentsTab
        existingStudent={editStudent}
        onSuccess={handleStudentEditSuccess}
        onCancel={handleStudentEditSuccess}
      />
    ),
    allstudents: (
      <Getallstudentprofile
        onEditStudent={handleEditStudent}
      />
    ),
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="flex">
        <MemoizedSidebar selectedTab={selectedTab} setSelectedTab={setSelectedTab} />
        <main className="flex-1 grid grid-cols-1 gap-4 p-4">
          <div className="col-span-full">
            {tabComponents[selectedTab] || <div className="p-4">Unknown selected tab</div>}
          </div>
        </main>
      </div>
    </div>
  );
};

const MemoizedSidebar = React.memo(AgencySidebar);

export default AgencyDashboard;
