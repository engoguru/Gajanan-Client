import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchStudentProfile } from "../../../redux/CollegeSlice/AddStudentSlice";
import AdminStudentCreate from "../tabs/AddstudentsTab";

const GetAllStudentsProfile = () => {
  const dispatch = useDispatch();
  const [mode, setMode] = useState("view"); // view | edit
  const [selectedStudent, setSelectedStudent] = useState(null);

  const { studentProfile, loading, error } = useSelector(
    (state) => state?.studentProfile
  );

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const studentsPerPage = 10;

  // ✅ Fetch data on mount
  useEffect(() => {
    dispatch(fetchStudentProfile());
  }, [dispatch]);

  // ✅ Normalize data to always be an array
  const studentsArray = Array.isArray(studentProfile)
    ? studentProfile
    : studentProfile?.students ||
      studentProfile?.data ||
      [];

  // ✅ Pagination logic
  const indexOfLast = currentPage * studentsPerPage;
  const indexOfFirst = indexOfLast - studentsPerPage;
  const currentStudents = studentsArray.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(studentsArray.length / studentsPerPage);

  // ✅ Handlers
  const handleEdit = (student) => {
    setSelectedStudent(student);
    setMode("edit");
  };

  const handleDelete = (id) => {
    alert(`Delete student with ID: ${id}`);
    // TODO: Add delete thunk
  };

  const handleFormClose = () => {
    setSelectedStudent(null);
    setMode("view");
    dispatch(fetchStudentProfile()); // Refresh after update
  };

  return (
    <div className="p-6">
      {/* EDIT MODE */}
      {mode === "edit" ? (
        <>
          <h2 className="text-xl font-semibold mb-4">Edit Student</h2>
          <AdminStudentCreate
            editData={selectedStudent}
            onClose={handleFormClose}
          />
        </>
      ) : (
        <>
          <h2 className="text-xl font-bold border-b border-gray-600 text-gray-800 mb-6">
            All Student Profiles
          </h2>

          {/* LOADING & ERROR */}
          {loading && <p className="text-blue-600">Loading...</p>}
          {error && <p className="text-red-500">{error}</p>}

          {/* NO DATA */}
          {!loading && studentsArray.length === 0 && (
            <p className="text-gray-500">No students found.</p>
          )}

          {/* STUDENT TABLE */}
          {!loading && currentStudents.length > 0 && (
            <div className="overflow-x-auto shadow rounded-lg border border-gray-200">
              <table className="min-w-full divide-y divide-gray-200 text-sm text-left">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-4 py-2 font-semibold text-gray-700">
                      Full Name
                    </th>
                    <th className="px-4 py-2 font-semibold text-gray-700">
                      Email
                    </th>
                    <th className="px-4 py-2 font-semibold text-gray-700">
                      Phone
                    </th>
                    <th className="px-4 py-2 font-semibold text-gray-700">
                      Course
                    </th>
                    <th className="px-4 py-2 font-semibold text-gray-700">
                      CGPA
                    </th>
                    <th className="px-4 py-2 font-semibold text-gray-700">
                      Status
                    </th>
                    <th className="px-4 py-2 font-semibold text-gray-700">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 bg-white">
                  {currentStudents.map((student) => (
                    <tr
                      key={student._id}
                      className="hover:bg-gray-50 transition"
                    >
                      <td className="px-4 py-2">{student.fullName}</td>
                      <td className="px-4 py-2">{student.email}</td>
                      <td className="px-4 py-2">{student.phone}</td>
                      <td className="px-4 py-2">{student.course}</td>
                      <td className="px-4 py-2">{student.cgpa}</td>
                      <td className="px-4 py-2 capitalize">
                        {student.selectionStatus}
                      </td>
                      <td className="px-4 py-2 space-x-2">
                        <button
                          onClick={() => handleEdit(student)}
                          className="px-3 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(student._id)}
                          className="px-3 py-1 text-sm bg-red-500 text-white rounded hover:bg-red-600"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* PAGINATION */}
          {!loading && studentsArray.length > studentsPerPage && (
            <div className="mt-6 flex justify-center gap-2">
              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`px-3 py-1 rounded-md text-sm font-medium ${
                    currentPage === i + 1
                      ? "bg-blue-600 text-white"
                      : "bg-gray-200 text-gray-800 hover:bg-gray-300"
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default GetAllStudentsProfile;
