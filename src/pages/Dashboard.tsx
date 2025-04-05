import React, { useState, useEffect } from "react";

const Dashboard = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [stats, setStats] = useState({
    activeJobs: { count: 2420, change: 40 },
    shortlisted: { count: 1210, change: -10 },
    timeToHire: { weeks: 2, change: 20 },
  });

  const [scheduledInterviews, setScheduledInterviews] = useState([
    {
      id: 1,
      name: "Sienna Hewitt",
      email: "hi@siennahewitt.com",
      position: "Frontend Developer",
      experience: "7 Years",
      score: "88",
      status: "Shortlisted",
      date: "March 24, 2024",
      time: "2:00 PM",
      avatar: "../../assets/Avatar2.png",
    },
    {
      id: 2,
      name: "Ammar Foley",
      email: "ammarfoley@gmail.com",
      position: "Frontend Developer",
      experience: "7 Years",
      score: "97",
      status: "Shortlisted",
      date: "March 24, 2024",
      time: "2:00 PM",
      avatar: "../../assets/Avatar3.png",
    },
    {
      id: 3,
      name: "Pippa Wilkinson",
      email: "pippa@pippaw.com",
      position: "Frontend Developer",
      experience: "7 Years",
      score: "85",
      status: "Shortlisted",
      date: "March 24, 2024",
      time: "2:00 PM",
      avatar: "../../assets/Avatar4.png",
    },
  ]);

  const [pipelineData, setPipelineData] = useState([
    { stage: "Applied", count: 1286, percentage: 85 },
    { stage: "Shortlisted", count: 864, percentage: 65 },
    { stage: "Interviews", count: 624, percentage: 45 },
    { stage: "Offer Sent", count: 246, percentage: 25 },
    { stage: "Hired", count: 124, percentage: 15 },
  ]);

  // Mock data fetching
  useEffect(() => {
    // Here you would typically fetch data from your API
    // For now using static data
  }, []);

  interface StatCardProps {
    title: string;
    count: number | string; // count می‌تونه عدد یا رشته باشه
    change: number;
    trend: string;
  }

  const StatCard: React.FC<StatCardProps> = ({
    title,
    count,
    change,
    trend,
  }) => (
    <div className="bg-white  rounded-xl border border-gray-200 flex flex-col">
      <div className="bg-gray-50 py-3 px-5">
        <h3 className="text-md font-semibold text-gray-900">{title}</h3>
      </div>
      <div className="flex  items-center px-5 py-3 gap-8 border-t border-gray-200 rounded-md">
        <p className="text-3xl font-semibold text-gray-900">
          {typeof count === "number"
            ? count.toLocaleString()
            : `${count} Weeks`}
        </p>
        <div
          className={` flex text-sm ${
            change >= 0 ? "text-emerald-600" : "text-red-600"
          }`}
        >
          <span>
            {change >= 0 ? "↑" : "↓"} {Math.abs(change)}%
          </span>
          <span className="text-gray-600 ml-1">vs last month</span>
        </div>
      </div>
      <div className="my-4  h-[60px] w-full">
        <svg className="w-full h-full" viewBox="0 0 200 60" fill="none">
          <path
            d={trend}
            stroke={
              typeof count === "string"
                ? "#FF6A00"
                : change >= 0
                ? "#19BFB7"
                : "#FF6B6B"
            }
            strokeWidth="2"
            fill="none"
          />
        </svg>
      </div>
    </div>
  );

  return (
    <div className="lg:p-6">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">
            Welcome back, Olivia
          </h1>
          <p className="text-sm text-gray-500">
            Here is a complete overview of your system.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* input search */}
          {/* <div className="relative">
            <input
              type="text"
              placeholder="Search..."
              className="w-[250px] h-[42px] pl-9 pr-4 rounded-lg border border-gray-200 focus:outline-none focus:ring-1 focus:ring-[#19BFB7]"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <div className="absolute left-3 top-1/2 -translate-y-1/2">
              <svg width="16" height="16" fill="none">
                <path
                  d="M15.5 15.5L11.875 11.875M13.8333 7.41667C13.8333 10.8889 11.0555 13.6667 7.58333 13.6667C4.11116 13.6667 1.33333 10.8889 1.33333 7.41667C1.33333 3.94449 4.11116 1.16667 7.58333 1.16667C11.0555 1.16667 13.8333 3.94449 13.8333 7.41667Z"
                  stroke="#667085"
                  strokeWidth="1.66667"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div> */}

          <button className="px-4 py-2 flex items-center gap-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer">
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
                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"
              />
            </svg>
            Import
          </button>
          <button className="px-4 py-2 flex items-center gap-2 text-white bg-[#19bfb7] rounded-lg hover:bg-[#18ada6] cursor-pointer">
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
            Add New
          </button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2 gap-6 mb-6">
        <StatCard
          title="Active Job Openings"
          count={stats.activeJobs.count}
          change={stats.activeJobs.change}
          trend="M0 45L20 35L40 40L60 30L80 35L100 25L120 30L140 20L160 25L180 15L200 20"
        />
        <StatCard
          title="Shortlisted Candidates"
          count={stats.shortlisted.count}
          change={stats.shortlisted.change}
          trend="M0 20L20 25L40 20L60 25L80 30L100 25L120 30L140 35L160 40L180 45L200 50"
        />
        <StatCard
          title="Avg. time to hire"
          count={stats.timeToHire.weeks ? `${stats.timeToHire.weeks}` : "N/A"}
          change={stats.timeToHire.change}
          trend="M0 30L20 25L40 35L60 30L80 40L100 35L120 45L140 40L160 50L180 45L200 55"
        />
      </div>

      {/* Hiring Pipeline & Scheduled Interviews */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className=" bg-white rounded-xl border border-gray-200">
          <div className="bg-gray-50 py-3 px-5">
            <h3 className="text-lg font-semibold text-gray-900">
              Scheduled Interviews
            </h3>
          </div>
          <div className="flex gap-3 items-end  py-4 px-5 border-y border-gray-200 rounded-t-md">
            <h3 className="text-2xl text-gray-900 font-semibold">24</h3>
            <div className="flex items-center gap-1 text-sm text-emerald-600">
              <span>↑ 8.6%</span>
              <span className="text-gray-600 ml-1">vs last 30 days</span>
            </div>
          </div>

          <div className=" ">
            <div className="px-5 py-3 flex items-center justify-between border-b border-gray-200">
              <div className="flex gap-3 items-center">
                <input
                  type="checkbox"
                  className="rounded border-gray-300 text-sm"
                />
                <h5 className="text-gray-500 font-semibold">candidate</h5>
              </div>

              <div>
                <h5 className="text-gray-500 font-semibold  text-sm">
                  position applied
                </h5>
              </div>
            </div>

            {scheduledInterviews.map((interview) => (
              <div
                key={interview.id}
                className="flex items-center justify-between p-4 border-b border-gray-200"
              >
                {/* <input type="checkbox" className="rounded border-gray-300" /> */}

                <div className="flex items-center gap-3">
                  <input type="checkbox" className="rounded border-gray-300" />

                  <img
                    src={interview.avatar}
                    alt=""
                    className="w-10 h-10 rounded-full"
                  />
                  <div>
                    <p className="font-medium text-gray-900">
                      {interview.name}
                    </p>
                    <p className="text-sm text-gray-500">{interview.email}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium text-gray-900">
                    {interview.position}
                  </p>
                  <p className="text-sm text-gray-500">
                    {interview.date} at {interview.time}
                  </p>
                </div>
              </div>
            ))}

            <div className="px-5 py-4 flex items-center justify-between ">
              <div>
                <p className="text-md font-semibold text-gray-900">
                  Page <span>1</span> of <span>4</span>
                </p>
              </div>
              <div className="flex gap-5 items-center">
                <button className="text-sm text-gray-900 py-2 px-3 rounded-md cursor-pointer">
                  Previous
                </button>
                <button className="text-sm text-gray-900 py-2 px-3 rounded-md cursor-pointer ">
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white  rounded-xl border border-gray-200">
          <div className="bg-gray-50 py-3 px-5">
            <h3 className="text-lg font-semibold text-gray-900">
              Hiring Pipeline Breakdown
            </h3>
          </div>

          <div className=" h-96 grid grid-cols-5 gap-3 py-3 px-5 border-t rounded-t-md border-gray-200">
            {pipelineData.map((stage, index) => (
              <div
                key={stage.stage}
                className="border flex flex-col gap-4 justify-between rounded-md border-gray-200 p-2"
              >
                <div className=" flex flex-col gap-2 text-sm mb-1">
                  <p className="text-gray-600 text-md font-semibold">
                    Step {index + 1}
                  </p>
                  <h3 className="text-gray-900 xl:text-sm text-xs font-semibold">
                    {stage.stage}
                  </h3>
                  {/* <span className="font-medium text-gray-900">
                    {stage.count.toLocaleString()}
                  </span> */}
                </div>
                <div className=" relative h-40 rotate-180  bg-transparent overflow-hidden">
                  <div
                    className="h-full bg-[#19BFB7] rounded-lg"
                    style={{ height: `${stage.percentage}%` }}
                  />
                  <span className="font-medium absolute top-1 -translate-x-1/2 left-1/2 rotate-180 text-white">
                    {stage.count.toLocaleString()}
                  </span>
                </div>

                <div className="text-xs flex gap-3 flex-col text-gray-500 mt-1">
                  <h4>Dropout ratio</h4>
                  <div className="flex items-center gap-1 text-green-600 font-semibold">
                    <span className="text-gray-900">0%</span>
                    <span>↑ 8.6%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className=" bg-white rounded-xl border border-gray-200 mt-10">
        <div className="bg-gray-50 py-3 px-5">
          <h3 className="text-lg font-semibold text-gray-900">
            Scheduled Interviews
          </h3>
        </div>
        <div className="flex gap-3 items-end  py-4 px-5 border-y border-gray-200 rounded-t-md">
          <h3 className="text-2xl text-gray-900 font-semibold">120</h3>
          <div className="flex items-center gap-1 text-sm text-emerald-600">
            <span>↑ 8.6%</span>
            <span className="text-gray-600 ml-1">vs last 30 days</span>
          </div>
        </div>

        <div className=" ">
          <div className="px-5 py-3 grid md:grid-cols-7 grid-cols-6  border-b border-gray-200">
            <div className="flex gap-3 items-center md:col-span-3 col-span-2">
              <input
                type="checkbox"
                className="rounded border-gray-300 text-sm"
              />
              <h5 className="text-gray-500 font-semibold">candidate</h5>
            </div>

            <div className="grid grid-cols-4 col-span-4 ">
              <h5 className="text-gray-500 font-semibold  text-sm ">
                Position Applied
              </h5>
              <h5 className="text-gray-500 font-semibold  text-sm">
                Experience
              </h5>
              <h5 className="text-gray-500 font-semibold  text-sm">AI Score</h5>{" "}
              <h5 className="text-gray-500 font-semibold  text-sm">Status</h5>
            </div>
          </div>

          {scheduledInterviews.map((interview) => (
            <div
              key={interview.id}
              className="grid md:grid-cols-7 grid-cols-6  items-center p-4 border-b border-gray-200"
            >
              {/* <input type="checkbox" className="rounded border-gray-300" /> */}
              <div className="flex items-center gap-3 md:col-span-3 col-span-2">
                <input type="checkbox" className="rounded border-gray-300" />

                <img
                  src={interview.avatar}
                  alt=""
                  className="w-10 h-10 rounded-full md:block hidden"
                />
                <div>
                  <p className="font-medium text-gray-900">{interview.name}</p>
                  <p className="text-sm text-gray-500">{interview.email}</p>
                </div>
              </div>
              <div className="">
                <p className="font-medium text-sm text-gray-500">
                  {interview.position}
                </p>
              </div>
              <div className="">
                <p className="font-medium text-sm text-gray-500">
                  {interview.experience}
                </p>
              </div>{" "}
              <div className="">
                <p className="font-medium text-sm text-gray-500">
                  {interview.score}
                </p>
              </div>{" "}
              <div className=" w-full flex items-center md:justify-between md:gap-0 gap-4 sm:mr-3">
                <span className="font-medium  text-center md:text-[12px] text-[10px] bg-green-100 border border-green-400 md:py-2 py-1 md:px-3 px-2 rounded-md text-green-600">
                  {interview.status}
                </span>
                <span className="text-gray-600 cursor-pointer md:text-xl text-md font-bold ">
                  &#8942;
                </span>
              </div>
            </div>
          ))}

          <div className="px-5 py-4 flex items-center justify-between ">
            <div>
              <p className="text-md font-semibold text-gray-900">
                Page <span>1</span> of <span>4</span>
              </p>
            </div>
            <div className="flex gap-5 items-center">
              <button className="text-sm text-gray-900 py-2 px-3 rounded-md cursor-pointer">
                Previous
              </button>
              <button className="text-sm text-gray-900 py-2 px-3 rounded-md cursor-pointer ">
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
