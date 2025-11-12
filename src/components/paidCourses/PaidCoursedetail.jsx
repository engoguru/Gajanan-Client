import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";
import { getCourseById } from "../../redux/slice/courses";
import axios from "axios";
import { Base_url } from "../../utils/Baseurl";
import { toast } from "react-toastify";

const PaidCourseDetail = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();

  // Redux states
  const { course, loading } = useSelector((state) => state?.paidCourse);
  const { user, loading: userLoading } = useSelector((state) => state?.userLogged);

  const [enrolled, setEnrolled] = useState(false);
  const [enrolling, setEnrolling] = useState(false);

  // Fetch course details
  useEffect(() => {
    dispatch(getCourseById(id));
  }, [id, dispatch]);

  // Check enrollment status (optional: if backend provides API for it)
  useEffect(() => {
    if (user && course?._id) {
      // Example: Check if user is already enrolled
      axios
        .get(`${Base_url}/api/enrollments/check?userId=${user._id}&courseId=${course._id}`)
        .then((res) => {
          setEnrolled(res.data.enrolled);
        })
        .catch(() => {});
    }
  }, [user, course]);

  const handleEnroll = async () => {
    if (!user) {
      toast.warning("Please log in to enroll in this course.");
      return navigate("/login");
    }

    try {
      setEnrolling(true);
      const res = await axios.post(`${Base_url}/api/enrollments`, {
        userId: user._id,
        courseId: course._id,
      });

      toast.success("Enrolled successfully!");
      setEnrolled(true);
    } catch (err) {
      toast.error(err.response?.data?.message || "Already enrolled or failed to enroll.");
    } finally {
      setEnrolling(false);
    }
  };

  // Loading state
  if (loading || userLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh] text-xl text-gray-600 font-medium">
        Loading course details...
      </div>
    );
  }

  // Not found
  if (!course) {
    return (
      <div className="max-w-4xl mx-auto p-6 text-center">
        <h1 className="text-3xl font-bold mb-4">Course Not Found</h1>
        <p className="text-lg text-gray-600">
          No paid course found for ID: <strong>{id}</strong>
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-10 font-Gilroy">
      {/* Header Section */}
      <div className="flex flex-col lg:flex-row gap-10">
        {/* Course Image */}
        <div className="w-full lg:w-1/2">
          <img
            src={course?.image?.url}
            alt={course?.courseName}
            className="w-full h-80 object-cover rounded-2xl shadow-lg"
          />
        </div>

        {/* Course Details */}
        <div className="w-full lg:w-1/2 flex flex-col justify-between">
          <div>
            <h1 className="text-4xl font-bold text-gray-800 mb-3">
              {course?.courseName}
            </h1>

            <p className="text-gray-600 mb-6 leading-relaxed font-bold">
              {course?.description}
            </p>

            {/* Info Grid */}
            <div className="grid grid-cols-2 gap-y-3 text-gray-700 text-sm font-bold mb-6">
              <p><strong>Course Code:</strong> {course?.courseCode}</p>
              <p><strong>Duration:</strong> {course?.duration}</p>
              <p><strong>Level:</strong> {course?.level}</p>
              <p>
                <strong>Amount:</strong>{" "}
                <span className="text-teal-700 font-bold">
                  ₹{course?.amount?.toLocaleString()}
                </span>
              </p>
            </div>

            {/* Topics */}
            {course?.topicsCovered?.length > 0 && (
              <div className="mb-6">
                <h3 className="font-semibold text-gray-800 mb-2">
                  Topics Covered:
                </h3>
                <ul className="list-disc list-inside text-gray-600 space-y-1">
                  {course.topicsCovered.map((topic, index) => (
                    <li key={index}>{topic}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Enroll Button */}
          <div>
            {enrolled ? (
              <button
                disabled
                className="bg-green-600 text-white w-full md:w-auto px-8 py-3 rounded-lg font-semibold shadow-md cursor-default"
              >
                ✅ You’re Enrolled
              </button>
            ) : (
              <button
                onClick={handleEnroll}
                disabled={enrolling}
                className={`w-full md:w-auto px-8 py-1 text-sm rounded-lg font-semibold shadow-md transition-all 
                  ${
                    enrolling
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-teal-500 hover:bg-teal-600 text-white"
                  }`}
              >
                {enrolling ? "Enrolling..." : "Enroll Now"}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Footer Section */}
      <div className="mt-16 text-center bg-gray-50 p-6 rounded-xl shadow-sm">
        <h2 className="text-2xl font-semibold mb-3 text-gray-800">
          Why Choose This Course?
        </h2>
        <p className="text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Join thousands of learners who are mastering the latest  {course?.courseName}.
          This course provides hands-on projects, practical exercises, and guidance
          from industry experts to accelerate your career growth.
        </p>
      </div>
    </div>
  );
};

export default PaidCourseDetail;
