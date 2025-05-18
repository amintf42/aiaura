import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { IoCloudDownloadOutline } from "react-icons/io5";

const ManagerReports = () => {
  // Sample data - replace with your actual data source

  const [scheduledInterviews, setScheduledInterviews] = useState([
    {
      id: 1,
      title: "Job Hiring",
      avatar: "../../assets/Avatar2.png",
      dateGenerated: "Apr 24th, 2025",
    },
    {
      id: 2,
      title: "Job Hiring",
      avatar: "../../assets/Avatar2.png",
      dateGenerated: "Apr 24th, 2025",
    },
    {
      id: 3,
      title: "Job Hiring",
      avatar: "../../assets/Avatar2.png",
      dateGenerated: "Apr 24th, 2025",
    },
    {
      id: 4,
      title: "Job Hiring",
      avatar: "../../assets/Avatar2.png",
      dateGenerated: "Apr 24th, 2025",
    },
    {
      id: 5,
      title: "Job Hiring",
      avatar: "../../assets/Avatar2.png",
      dateGenerated: "Apr 24th, 2025",
    },
    {
      id: 6,
      title: "Job Hiring",
      avatar: "../../assets/Avatar2.png",
      dateGenerated: "Apr 24th, 2025",
    },
  ]);

  const navigate = useNavigate();

  return (
    <div className="lg:p-8">
      {/* Header Section */}
      <div className="mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Reports</h1>
            <p className="mt-1 text-sm text-gray-600">
              Here is a complete list of all Candidates.
            </p>
          </div>
          <button
            // onClick={() => navigate("/create_jobs")}
            className="px-4 py-2 flex items-center cursor-pointer gap-2 text-white bg-[#19bfb7] rounded-lg hover:bg-[#18ada6]"
          >
            Generate Report
          </button>
        </div>
      </div>

      {/* Jobs Table */}

      {/* new job table */}
      <div className=" bg-white rounded-xl border border-gray-200 mt-10">
        {/* <div className="bg-gray-50 py-3 px-5"></div> */}
        <div className="pt-3 px-5">
          <h3 className=" text-sm font-semibold text-gray-900">
            Total Candidates
          </h3>
        </div>
        <div className="flex  gap-3 items-end  py-4 px-5 border-b border-gray-200 rounded-t-md">
          <h3 className="text-2xl text-gray-900 font-semibold">120</h3>
          <div className="flex items-center gap-1 text-sm text-emerald-600">
            <span>↑ 8.6%</span>
            <span className="text-gray-600 ml-1">vs last 30 days</span>
          </div>
        </div>

        <div className=" ">
          <div className="px-5 py-3 grid md:grid-cols-5 sm:grid-cols-3 grid-cols-2  border-b border-gray-200">
            <div className="flex gap-3 items-center md:col-span-3 sm:col-span-2">
              <input
                type="checkbox"
                className="rounded border-gray-300 text-sm cursor-pointer"
              />
              <h5 className="text-gray-500 font-semibold"> Candidate</h5>
            </div>

            <div className=" md:col-span-2 col-span-1 ">
              <h5 className="text-gray-500 font-semibold sm:block hidden  md:text-sm text-xs ">
                Date generated
              </h5>
            </div>
          </div>

          {scheduledInterviews.map((interview) => (
            <div
              key={interview.id}
              className="grid md:grid-cols-5 sm:grid-cols-3 grid-cols-2  items-center p-4 border-b border-gray-200"
            >
              {/* <input type="checkbox" className="rounded border-gray-300" /> */}
              <div className="flex items-center gap-3 md:col-span-3 sm:col-span-2 col-span-1">
                <input
                  type="checkbox"
                  className="rounded border-gray-300 sm:block hidden"
                />
                <img
                  src={interview.avatar}
                  alt=""
                  className="w-10 h-10 rounded-full md:block hidden"
                />

                <p className="font-medium text-gray-900 sm:text-lg text-sm">
                  {interview.title}
                </p>
              </div>
              <div className="flex justify-between items-center md:col-span-2 col-span-1">
                <p className="font-medium md:text-sm text-xs text-gray-500">
                  {interview.dateGenerated}
                </p>

                <span className="text-[#009C97] text-sm font-semibold flex items-center gap-2 cursor-pointer">
                  <IoCloudDownloadOutline />
                  Download
                </span>
              </div>
            </div>
          ))}

          <div className="px-5 py-4 flex items-center justify-between bg-gray-50 ">
            <div>
              <p className="text-md font-semibold text-gray-900">
                Page <span>1</span> of <span>4</span>
              </p>
            </div>
            <div className="flex gap-5 items-center">
              <button className="text-sm bg-white border border-gray-300 text-gray-900 py-2 px-3 rounded-md cursor-pointer">
                Previous
              </button>
              <button className="text-sm bg-white text-gray-900 py-2 px-3 border border-gray-300 rounded-md cursor-pointer ">
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManagerReports;
