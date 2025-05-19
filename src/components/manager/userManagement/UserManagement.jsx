import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { HiPencil } from "react-icons/hi";
import { FaRegTrashAlt } from "react-icons/fa";

const UserManagement = () => {
  // Sample data - replace with your actual data source
  const initialJobs = [
    {
      id: 1,
      title: "Senior React Developer",
      company: "TechCorp",
      location: "Remote",
      type: "Full-time",
      salary: "$120k - $150k",
      posted: "2024-03-24",
      applicants: 45,
      status: "Active",
    },
    {
      id: 2,
      title: "UI/UX Designer",
      company: "DesignHub",
      location: "New York",
      type: "Contract",
      salary: "$80k - $100k",
      posted: "2024-03-23",
      applicants: 28,
      status: "Active",
    },
    // Add more sample data as needed
  ];

  const [scheduledInterviews, setScheduledInterviews] = useState([
    {
      id: 1,
      title: "Senior React Developer",
      name: "Morph & Mind",
      avatar: "../../assets/Avatar2.png",
      email: "hi@siennahewitt.com",
      role: "Admin",
      department: "Engineering",
      applicants: 25,
      avgAiScore: 95,
      status: "Active",
      posted: "2024-03-24",
    },
    {
      id: 2,
      name: "Ammar Foley",
      email: "ammarfoley@gmail.com",
      avatar: "../../assets/Avatar3.png",
      role: "Admin",
      title: "Marketing Manager",
      department: "Marketing",
      applicants: 15,
      avgAiScore: 95,
      status: "Active",
      posted: "2024-03-24",
    },
    {
      id: 3,
      name: "Pippa Wilkinson",
      email: "pippa@pippaw.com",
      avatar: "../../assets/Avatar4.png",
      role: "Admin",
      title: "Data Analyst",
      department: "Data Science",
      applicants: 10,
      avgAiScore: 95,
      status: "Active",
      posted: "2024-03-24",
    },
    {
      id: 4,
      name: "Morph & Mind",
      avatar: "../../assets/Avatar2.png",
      email: "hi@siennahewitt.com",
      role: "Admin",
      title: "UI/UX Designer",
      department: "Design",
      applicants: 30,
      avgAiScore: 95,
      status: "Active",
      posted: "2024-03-24",
    },
    {
      id: 5,
      name: "Ammar Foley",
      email: "ammarfoley@gmail.com",
      avatar: "../../assets/Avatar3.png",
      role: "Admin",
      title: "Frontend Developer",
      department: "Engineering",
      applicants: 24,
      avgAiScore: 95,
      status: "Active",
      posted: "2024-03-24",
    },
    {
      id: 6,
      name: "Pippa Wilkinson",
      email: "pippa@pippaw.com",
      avatar: "../../assets/Avatar4.png",
      role: "Admin",
      title: "Java Developer",
      department: "Design",
      applicants: 85,
      avgAiScore: 95,
      status: "Not Active",
      posted: "2024-03-24",
    },
  ]);

  const [jobs, setJobs] = useState(initialJobs);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });
  const navigate = useNavigate();

  // Handle search
  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  // Handle sorting
  const handleSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  // Filtered and sorted jobs
  const filteredJobs = useMemo(() => {
    let result = [...jobs];

    // Apply search filter
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      result = result.filter(
        (job) =>
          job.title.toLowerCase().includes(searchLower) ||
          job.company.toLowerCase().includes(searchLower) ||
          job.location.toLowerCase().includes(searchLower)
      );
    }

    // Apply sorting
    if (sortConfig.key) {
      result.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === "asc" ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === "asc" ? 1 : -1;
        }
        return 0;
      });
    }

    return result;
  }, [jobs, searchTerm, sortConfig]);

  return (
    <div className="lg:p-8">
      {/* Header Section */}
      <div className="mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">
              User Management
            </h1>
            <p className="mt-1 text-sm text-gray-600">
              Here is a complete overview of your users.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() =>
                navigate("/manager/usermanagement/addusermanagement")
              }
              className="px-4 py-2 flex items-center cursor-pointer gap-2 text-white bg-[#19bfb7] rounded-lg hover:bg-[#18ada6]"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                />
              </svg>
              Add User
            </button>
          </div>
        </div>
      </div>

      {/* Jobs Table */}

      {/* new job table */}
      <div className=" bg-white rounded-xl border border-gray-200 mt-10">
        {/* <div className="bg-gray-50 py-3 px-5"></div> */}
        <div className="pt-3 px-5 py-2 border border-b-gray-200 bg-gray-50 rounded-t-xl">
          <h3 className=" text-sm font-semibold text-gray-900">Users</h3>
        </div>

        <div className=" ">
          <div className="px-5 py-3 grid md:grid-cols-6 grid-cols-4  border-b border-gray-200">
            <div className="flex gap-3 items-center md:col-span-3 col-span-2">
              <input
                type="checkbox"
                className="rounded border-gray-300 text-sm cursor-pointer"
              />
              <h5 className="text-gray-500 font-semibold"> Users</h5>
            </div>

            <div className="grid md:grid-cols-3 grid-cols-2 md:col-span-3 col-span-2 ">
              <h5 className="text-gray-500 font-semibold  md:text-sm text-xs ">
                Role
              </h5>

              <h5 className="text-gray-500 font-semibold  md:text-sm md:block hidden text-xs">
                Status
              </h5>
            </div>
          </div>
          {scheduledInterviews.map((interview) => (
            <div
              key={interview.id}
              className="grid md:grid-cols-6 grid-cols-4  items-center p-4 border-b border-gray-200"
            >
              {/* <input type="checkbox" className="rounded border-gray-300" /> */}
              <div className="flex items-center gap-3 md:col-span-3 col-span-2">
                <input
                  type="checkbox"
                  className="rounded border-gray-300 sm:block hidden"
                />
                <img
                  src={interview.avatar}
                  alt=""
                  className="w-10 h-10 rounded-full md:block hidden"
                />
                <div>
                  <p className="font-medium text-gray-900 sm:text-lg text-sm">
                    {interview.name}
                  </p>
                  <p className="sm:text-sm text-xs text-gray-500">
                    {interview.email}
                  </p>
                </div>
              </div>
              <div className="">
                <p className="font-medium md:text-sm text-xs text-gray-500">
                  {interview.role}
                </p>
              </div>

              <div className="md:flex justify-between items-center w-full  hidden ">
                <span
                  className={`  text-center text-[12px] md:block hidden ${
                    interview.status === "Active"
                      ? "border-green-400 bg-green-100 text-green-600"
                      : "bg-red-100 text-red-400 border-red-300"
                  }  border  py-1 px-2 rounded-md `}
                >
                  {interview.status}
                </span>
                <span
                  onClick={() =>
                    navigate(`/manager/user`, { state: interview })
                  }
                  className="text-gray-600 hidden cursor-pointer text-xl font-bold "
                >
                  <HiPencil />
                </span>
              </div>
              <div className=" flex lg:gap-0 gap-4  justify-between items-center">
                <span className="font-medium md:text-sm text-xs text-gray-500 ">
                  <FaRegTrashAlt />
                </span>
                <span
                  onClick={() =>
                    navigate(`/manager/user`, { state: interview })
                  }
                  className="text-gray-600 cursor-pointer text-xl font-bold xl:ml-10"
                >
                  <HiPencil />
                </span>
              </div>
            </div>
          ))}

          <div className="px-5 py-4 flex items-center justify-between bg-gray-50 rounded-b-xl">
            <div>
              <p className="text-md font-semibold text-gray-900">
                Page <span>1</span> of <span>4</span>
              </p>
            </div>
            <div className="flex gap-5 items-center">
              <button className="text-sm border border-gray-300 text-gray-900 py-2 px-3 rounded-md cursor-pointer hover:bg-white transition duration-100">
                Previous
              </button>
              <button className="text-sm text-gray-900 py-2 px-3 border border-gray-300 rounded-md cursor-pointer hover:bg-white transition duration-100 ">
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserManagement;
