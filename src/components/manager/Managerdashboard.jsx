import React, { useState, useEffect } from "react";

import StatCard from "../common/StateCard";
import { IoCalendarClearOutline } from "react-icons/io5";
import { IoCloudDownloadOutline } from "react-icons/io5";
import {
  BasicColumnChartAverageTimeToFill,
  BasicColumnChartRecruiterWorkload,
} from "../ContainerChart";

const Managerdashboard = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [stats, setStats] = useState({
    activeJobs: { count: 2420, change: 40 },
    shortlisted: { count: 80, change: -10 },
    timeToHire: { count: 70, change: 20 },
  });

  const [aiInsights, setAiInsights] = useState([
    {
      id: 1,
      status: "Critical",
      description:
        "Job X has taken 45+ days to fill – consider adjusting salary range",
    },
    {
      id: 2,
      status: "Critical",
      description:
        "Job X has taken 45+ days to fill – consider adjusting salary range",
    },
    {
      id: 3,
      status: "Critical",
      description:
        "Job X has taken 45+ days to fill – consider adjusting salary range",
    },
    {
      id: 4,
      status: "Critical",
      description:
        "Job X has taken 45+ days to fill – consider adjusting salary range",
    },
    {
      id: 5,
      status: "Critical",
      description:
        "Job X has taken 45+ days to fill – consider adjusting salary range",
    },
    {
      id: 6,
      status: "Critical",
      description:
        "Job X has taken 45+ days to fill – consider adjusting salary range",
    },
  ]);

  const dropDiverseData = [
    {
      title: "Drop off rate",
      present: 24,
      average: 8.6,
      days: "30 days",
    },
    {
      title: "Diverse Candidate %",
      present: 24,
      average: 8.6,
      days: "30 days",
    },
    { title: "Drop off Stage", dropOffStage: "Interview" },
    {
      title: "AI Insight",
      AIinsight: "Job X has had no movement in 3 weeks",
    },
  ];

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
          <button className="px-4 py-2 flex items-center gap-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer">
            <IoCalendarClearOutline className="w-5 h-5" />
            Monthly
          </button>
          <button className="px-4 py-2 flex items-center gap-2 text-white bg-[#19bfb7] rounded-lg hover:bg-[#18ada6] cursor-pointer">
            <IoCloudDownloadOutline className="w-5 h-5" />
            Export
          </button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2 gap-6 mb-6">
        <StatCard
          title="Total Job Openings"
          count={stats.activeJobs.count}
          change={stats.activeJobs.change}
          trend="M0 45L20 35L40 40L60 30L80 35L100 25L120 30L140 20L160 25L180 15L200 20"
        />
        <StatCard
          title="Candidate Engagement Score "
          count={stats.shortlisted.count}
          change={stats.shortlisted.change}
          trend="M0 20L20 25L40 20L60 25L80 30L100 25L120 30L140 35L160 40L180 45L200 50"
          suffix="%"
        />
        <StatCard
          title="Offer Acceptance Rate "
          count={stats.timeToHire.count}
          change={stats.timeToHire.change}
          trend="M0 30L20 25L40 35L60 30L80 40L100 35L120 45L140 40L160 50L180 45L200 55"
          suffix="%"
        />
      </div>

      {/* charts */}
      <div className="grid grid-cols-2 gap-6  w-full mb-6">
        <div className=" gap-6">
          <div className="bg-gray-50  rounded-xl border border-gray-200">
            <div className="bg-gray-50 py-3 px-5 rounded-t-xl">
              <h3 className="text-lg font-semibold text-gray-900">
                Recruiter Workload
              </h3>
            </div>
            <div className="w-full flex items-center gap-3 rounded-xl border border-gray-200  bg-white">
              <BasicColumnChartRecruiterWorkload />
            </div>
          </div>
        </div>
        <div className=" gap-6">
          <div className="bg-gray-50  rounded-xl border border-gray-200">
            <div className="bg-gray-50 py-3 px-5 rounded-t-xl">
              <h3 className="text-lg font-semibold text-gray-900">
                Average Time-to-Fill
              </h3>
            </div>
            <div className="w-full flex items-center gap-3 rounded-xl border border-gray-200  bg-white">
              <BasicColumnChartAverageTimeToFill />
            </div>
          </div>
        </div>
      </div>

      {/* Hiring Pipeline & Scheduled Interviews */}
      <div className="w-full gap-6">
        <div className="bg-white  rounded-xl border border-gray-200">
          <div className="bg-gray-50 py-3 px-5 rounded-xl">
            <h3 className="text-lg font-semibold text-gray-900">
              Hiring Pipeline Breakdown
            </h3>
          </div>
          <div className="w-full grid md:grid-cols-3 gap-3  bg-gray-50">
            <div className=" h-96 grid col-span-2 grid-cols-5 gap-3 py-3 px-5 border rounded-xl  border-gray-200 bg-white">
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
                      className={`h-full ${
                        index === 0
                          ? "bg-[#19BFB7]"
                          : index === 1
                          ? "bg-[#17ACA5]"
                          : index === 2
                          ? "bg-[#149992]"
                          : index === 3
                          ? "bg-[#138F89]"
                          : index === 4
                          ? "bg-[#0F736E]"
                          : ""
                      } rounded-lg`}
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
            <div className=" h-96 flex flex-col gap-6 py-4 px-5 border rounded-xl  border-gray-200 bg-white">
              {dropDiverseData.map((item, index) => (
                <div className="flex flex-col gap-2" key={index}>
                  <h3 className="text-gray-800 font-semibold text-sm">
                    {item.title}
                  </h3>
                  {item.present && (
                    <div className="flex items-center gap-2">
                      <p className="text-gray-800 text-3xl font-semibold ">
                        {item.present} %
                      </p>
                      <span
                        className={`text-sm font-medium ${
                          item.average >= 0 ? "text-green-600" : "text-red-500"
                        }`}
                      >
                        {item.average >= 0 ? "↑" : "↓"} 8.6%
                      </span>
                      <span className="text-gray-500 text-xs font-medium">
                        vs last {item.days}
                      </span>
                    </div>
                  )}
                  {item.dropOffStage && (
                    <p className="text-gray-800 text-3xl font-semibold">
                      {item.dropOffStage}
                    </p>
                  )}
                  {item.AIinsight && (
                    <p className="text-gray-800 text-sm font-semibold">
                      {item.AIinsight}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className=" bg-white rounded-xl border border-gray-200 mt-10">
        <div className="bg-gray-50 py-3 px-5 rounded-t-xl">
          <h3 className="text-lg font-semibold text-gray-900">AI Insights</h3>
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
            <div className="flex gap-3 items-center md:col-span-6 col-span-5">
              <input
                type="checkbox"
                className="rounded border-gray-300 text-sm"
              />
              <h5 className="text-gray-500 font-semibold">candidate</h5>
            </div>

            <div className="col-span-1 ">
              <h5 className="text-gray-500 font-semibold  text-sm">Status</h5>
            </div>
          </div>

          {aiInsights.map((aiInsight) => (
            <div
              key={aiInsight.id}
              className="grid md:grid-cols-7 grid-cols-6  items-center p-4 border-b border-gray-200"
            >
              <div className="md:col-span-6 col-span-5">
                <p className="text-gray-700 font-medium text-sm">
                  {aiInsight.description}
                </p>
              </div>
              <div className=" w-full flex items-center justify-between  md:gap-0 gap-4 sm:mr-3">
                <span
                  className={`font-medium  text-center md:text-[12px] text-[10px] ${
                    aiInsight.status === "Critical"
                      ? "bg-red-100 border-red-200 text-red-500"
                      : "bg-green-100 border-green-400 text-green-600"
                  }  border  md:py-2 py-1 md:px-3 px-2 rounded-md `}
                >
                  {aiInsight.status}
                </span>
                <p className="text-[#009C97] cursor-pointer  text-[15px] font-medium ">
                  Fix
                </p>
              </div>
            </div>
          ))}

          <div className="px-5 py-4 flex items-center justify-between bg-gray-50 rounded-b-xl ">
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

export default Managerdashboard;
