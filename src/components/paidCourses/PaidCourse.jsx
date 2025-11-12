import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { getAllCourses } from "../../redux/slice/courses";

const PaidCourse = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { courses, loading, error } = useSelector((state) => state?.paidCourse);

  useEffect(() => {
    dispatch(getAllCourses());
  }, [dispatch]);

  const handleCardClick = (id) => {
    navigate(`/paid-course/${id}`);
  };

  // Loading state
  if (loading) {
    return (
      <div className="text-center text-xl font-semibold mt-20 text-gray-600">
        Loading courses...
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="text-center text-red-600 text-lg mt-10">
        {error || "Failed to load courses."}
      </div>
    );
  }

  return (
    <div className="font-Gilroy">
      {/* Header Section */}
      <section className="text-center p-10 bg-gray-900 mb-14">
        <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
          Explore Our Paid Courses
        </h1>

        <p className="text-sm sm:text-md leading-6 mt-5 text-gray-200 max-w-2xl mx-auto">
          Master the latest skills with our industry-relevant, expert-led paid
          courses. Boost your career and stay ahead with AI-powered learning.
        </p>

        <div className="mt-6 w-20 mx-auto border-t-4 border-teal-500"></div>
      </section>

      {/* Course Grid */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses?.courses?.map((course) => (
            <div
              key={course._id}
              onClick={() => handleCardClick(course._id)}
              className="flex flex-col justify-between h-full cursor-pointer rounded-2xl shadow-md overflow-hidden bg-white hover:shadow-xl transition-transform duration-300 hover:scale-105"
            >
              {/* Image */}
              <img
                src={course?.image?.url}
                alt={course?.courseName}
                className="w-full h-48 object-cover"
              />

              {/* Content */}
              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                    {course?.courseName}
                  </h2>

                  <p className="text-gray-700 font-medium text-sm mb-4 line-clamp-3">
                    {course?.description}
                  </p>

                  {/* Course Details */}
                  <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-sm text-gray-700 mb-2">
                    <p>
                      <strong>Code:</strong> {course?.courseCode}
                    </p>
                    <p>
                      <strong>Duration:</strong> {course?.duration}
                    </p>
                    <p>
                      <strong>Level:</strong> {course?.level}
                    </p>
                    <p>
                      <strong>Price:</strong>{" "}
                      <span className="text-teal-600 font-medium">
                        ₹{course?.amount?.toLocaleString()}
                      </span>
                    </p>
                  </div>

                  {/* Topics Covered */}
                  {course?.topicsCovered?.length > 0 && (
                    <div className="text-sm text-gray-800">
                      <strong>Topics Covered:</strong>
                      <ul className="list-disc list-inside mt-1 space-y-1">
                        {course?.topicsCovered?.map((topic, idx) => (
                          <li key={idx}>{topic}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Enroll Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCardClick(course?._id);
                  }}
                  className="bg-teal-500 hover:bg-teal-600 text-white font-semibold py-2 px-6 rounded-lg mt-4 shadow-md transition-all focus:outline-none focus:ring-4 focus:ring-teal-300"
                >
                  Enroll Now
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* No Courses Fallback */}
        {courses?.courses?.length === 0 && (
          <div className="text-center text-gray-600 text-lg mt-12">
            No courses available yet.
          </div>
        )}
      </section>
    </div>
  );
};

export default PaidCourse;
