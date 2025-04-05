import React, { useState } from "react";

import LocIcon from "../assets/icons/locIcon.svg";
import BagIcon from "../assets/icons/bagIcon.svg";
import TimeIcon from "../assets/icons/timeicon.svg";

import Avatar from "../assets/Avatar7.png";
import Avatar2 from "../assets/Avatar2.png";
import Avatar3 from "../assets/Avatar3.png";
import Avatar4 from "../assets/Avatar6.png";
import Avatar5 from "../assets/Avatar5.png";
import GoogleIcon from "../assets/google.png";

function EditJob() {
  const [page, setPage] = useState("jobDetails");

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

  const candidate = [
    {
      name: "Sienna Hewitt",
      email: "hi@siennahewitt.com",
      position: "Frontend Developer",
      stage: "Applied",
      notes: "",
      location: "New York",
      experience: "5+ Years",
      salary: "200000",
      company: "Google",
    },
    {
      name: "Sienna Hewitt",
      email: "hi@siennahewitt.com",
      position: "Frontend Developer",
      stage: "Applied",
      notes: "",
      location: "New York",
      experience: "5+ Years",
      salary: "200000",
      company: "Google",
    },
    {
      name: "Sienna Hewitt",
      email: "hi@siennahewitt.com",
      position: "Frontend Developer",
      stage: "Applied",
      notes: "",
      location: "New York",
      experience: "5+ Years",
      salary: "200000",
      company: "Google",
    },
    {
      name: "Sienna Hewitt",
      email: "hi@siennahewitt.com",
      position: "Frontend Developer",
      stage: "Shortlisted",
      notes: "",
      location: "New York",
      experience: "5+ Years",
      salary: "200000",
      company: "Google",
    },
    {
      name: "Sienna Hewitt",
      email: "hi@siennahewitt.com",
      position: "Frontend Developer",
      stage: "Shortlisted",
      notes: "",
      location: "New York",
      experience: "5+ Years",
      salary: "200000",
      company: "Google",
    },
    {
      name: "Sienna Hewitt",
      email: "hi@siennahewitt.com",
      position: "Frontend Developer",
      stage: "Interview Scheduled",
      notes: "",
      location: "New York",
      experience: "5+ Years",
      salary: "200000",
      company: "Google",
    },
    {
      name: "Sienna Hewitt",
      email: "hi@siennahewitt.com",
      position: "Frontend Developer",
      stage: "Offer Sent",
      notes: "",
      location: "New York",
      experience: "5+ Years",
      salary: "200000",
      company: "Google",
    },
    {
      name: "Sienna Hewitt",
      email: "hi@siennahewitt.com",
      position: "Frontend Developer",
      stage: "Hired",
      notes: "",
      location: "New York",
      experience: "5+ Years",
      salary: "200000",
      company: "Google",
    },
  ];

  const pipelineStages = [
    "Applied",
    "Shortlisted",
    "Interview Scheduled",
    "Offer Sent",
    "Hired",
  ];

  const formatSalary = (salary) => {
    return (
      new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        minimumFractionDigits: 0,
      }).format(salary) + "/annum"
    );
  };

  return (
    <div>
      {/* Header Section */}
      <div className="mb-8">
        <div className="flex justify-between items-center">
          <div>
            <div className="flex items-center gap-4">
              <h1 className="text-2xl font-semibold text-gray-900">
                Product Designer
              </h1>
              <span className="flex gap-2 items-center bg-[#B2DDFF] border border-[#85c9fc] px-2 py-1 rounded-2xl text-blue-500 text-xs font-semibold">
                <span
                  style={{
                    width: "7px",
                    height: "7px",
                    backgroundColor: "#0059ff",
                    borderRadius: "50%",
                  }}
                ></span>
                Design
              </span>
            </div>
            <p className="mt-1 text-sm text-gray-600">
              We’re looking for a mid-level product designer to join our team.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <button className="px-4 py-2 flex cursor-pointer items-center gap-2 text-red-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">
              Close Position
            </button>
            <button className="px-4 py-2 flex items-center cursor-pointer gap-2 text-white bg-[#19bfb7] rounded-lg hover:bg-[#18ada6]">
              Edit Job
            </button>
          </div>
        </div>
        <div className="flex gap-5 items-center my-5">
          <div className="flex gap-1 items-center">
            <img src={LocIcon} />
            <span className="text-gray-500 text-sm font-semibold">Remote</span>
          </div>
          {/*  */}
          <div className="flex gap-1 items-center">
            <img src={TimeIcon} />
            <span className="text-gray-500 text-sm font-semibold">
              Full-time
            </span>
          </div>
          {/*  */}
          <div className="flex gap-1 items-center">
            <img src={BagIcon} />
            <span className="text-gray-500 text-sm font-semibold">
              Intermediate
            </span>
          </div>
        </div>
      </div>

      {/* change page state */}

      <div className="flex items-center gap-5">
        <button
          onClick={() => setPage("jobDetails")}
          className={`text-gray-700 text-sm font-semibold py-2 px-3 rounded-lg cursor-pointer ${
            page === "jobDetails" ? "bg-green-100 text-green-600" : ""
          }`}
        >
          Job Details
        </button>{" "}
        <button
          onClick={() => setPage("candidateList")}
          className={`text-gray-700 text-sm font-semibold py-2 px-3 rounded-lg cursor-pointer ${
            page === "candidateList" ? "bg-green-100 text-green-600" : ""
          }`}
        >
          Candidate List
        </button>{" "}
        <button
          onClick={() => setPage("hiringPipeline")}
          className={`text-gray-700 text-sm font-semibold py-2 px-3 rounded-lg cursor-pointer ${
            page === "hiringPipeline" ? "bg-green-100 text-green-600" : ""
          }`}
        >
          Hiring Pipeline
        </button>
      </div>

      {/* page */}
      <div className="mt-5">
        {page === "jobDetails" ? (
          <div>
            {/* carts */}
            <div className="flex items-center gap-8">
              <div className="min-w-[320px] flex flex-1 justify-start items-start flex-col bg-[#FDFDFD] border-solid border-[#E9EAEB] border rounded-xl shadow-[_0px_1px_2px_0px_rgba(10,13,18,0.05)]">
                <div className="flex self-stretch justify-start items-start flex-col gap-0.5">
                  <div className="flex self-stretch justify-start items-center flex-row gap-4 pt-3 pb-2 px-[20px]">
                    <p className="flex-1 text-[#181D27] text-sm  font-semibold">
                      Active Job Openings
                    </p>
                  </div>
                  <div className="flex self-stretch justify-start items-start flex-col gap-5 p-[20px] bg-[#FFFFFF] border-solid border-[#E9EAEB] border rounded-xl shadow-[_0px_1px_2px_0px_rgba(10,13,18,0.05)] relative">
                    <p className="text-gray-700 text-lg font-semibold">
                      150,000 – 250,000
                      <span className="text-xs ml-3 text-gray-500">
                        / month
                      </span>
                    </p>
                  </div>
                </div>
              </div>
              {/*  */}
              <div className="min-w-[320px] flex flex-1 justify-start items-start flex-col bg-[#FDFDFD] border-solid border-[#E9EAEB] border rounded-xl shadow-[_0px_1px_2px_0px_rgba(10,13,18,0.05)]">
                <div className="flex self-stretch justify-start items-start flex-col gap-0.5">
                  <div className="flex self-stretch justify-start items-center flex-row gap-4 pt-3 pb-2 px-[20px]">
                    <p className="flex-1 text-[#181D27] text-sm  font-semibold">
                      Date Posted
                    </p>
                  </div>
                  <div className="flex self-stretch justify-start items-start flex-col gap-5 p-[20px] bg-[#FFFFFF] border-solid border-[#E9EAEB] border rounded-xl shadow-[_0px_1px_2px_0px_rgba(10,13,18,0.05)] relative">
                    <p className="text-gray-700 text-lg font-semibold">
                      Jan 30, 2025
                    </p>
                  </div>
                </div>
              </div>
              {/*  */}
              <div className="min-w-[320px] flex flex-1 justify-start items-start flex-col bg-[#FDFDFD] border-solid border-[#E9EAEB] border rounded-xl shadow-[_0px_1px_2px_0px_rgba(10,13,18,0.05)]">
                <div className="flex self-stretch justify-start items-start flex-col gap-0.5">
                  <div className="flex self-stretch justify-start items-center flex-row gap-4 pt-3 pb-2 px-[20px]">
                    <p className="flex-1 text-[#181D27] text-sm  font-semibold">
                      Status
                    </p>
                  </div>
                  <div className="flex self-stretch justify-start items-start flex-col gap-5 p-[20px] bg-[#FFFFFF] border-solid border-[#E9EAEB] border rounded-xl shadow-[_0px_1px_2px_0px_rgba(10,13,18,0.05)] relative">
                    <p className="text-gray-700 text-lg font-semibold">Open</p>
                  </div>
                </div>
              </div>
            </div>

            {/* description */}
            <div className="mt-6 flex flex-col gap-10">
              <div className="flex flex-col gap-2">
                <h2 className="text-gray-700 font-semibold text-lg">
                  Job Description
                </h2>
                <p className="text-gray-500 font-medium text-[16px]">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                  Ut enim ad minim veniam, quis nostrud exercitation ullamco
                  laboris nisi ut aliquip ex ea commodo consequat. Duis aute
                  irure dolor in reprehenderit in voluptate velit esse cillum
                  dolore eu fugiat nulla pariatur.
                </p>
              </div>
              <div className="flex flex-col gap-7">
                <div className="flex gap-6 items-center">
                  <div className="min-w-[320px] flex flex-1 justify-start items-start flex-col bg-[#FDFDFD] border-solid border-[#E9EAEB] border rounded-xl shadow-[_0px_1px_2px_0px_rgba(10,13,18,0.05)]">
                    <div className="flex self-stretch justify-start items-start flex-col gap-0.5">
                      <div className="flex self-stretch justify-start items-center flex-row gap-4 pt-3 pb-2 px-[20px]">
                        <p className="flex-1 text-[#181D27] text-sm  font-semibold">
                          Job Responsibilities
                        </p>
                      </div>
                      <div className="flex self-stretch justify-start items-start flex-col gap-5 p-[20px] bg-[#FFFFFF] border-solid border-[#E9EAEB] border rounded-xl shadow-[_0px_1px_2px_0px_rgba(10,13,18,0.05)] relative">
                        <ul className="text-gray-700  list-inside list-disc">
                          <li className="">
                            Write clean, scalable code in JavaScript and React
                          </li>
                          <li>
                            Collaborate with cross-functional teams to design
                            applications
                          </li>
                          <li>Optimize components for maximum performance</li>
                          <li>Troubleshoot and debug software issues</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div className="min-w-[320px] flex flex-1 justify-start items-start flex-col bg-[#FDFDFD] border-solid border-[#E9EAEB] border rounded-xl shadow-[_0px_1px_2px_0px_rgba(10,13,18,0.05)]">
                    <div className="flex self-stretch justify-start items-start flex-col gap-0.5">
                      <div className="flex self-stretch justify-start items-center flex-row gap-4 pt-3 pb-2 px-[20px]">
                        <p className="flex-1 text-[#181D27] text-sm  font-semibold">
                          Required Skills & Qualifications
                        </p>
                      </div>
                      <div className="flex self-stretch justify-start items-start flex-col gap-5 p-[20px] bg-[#FFFFFF] border-solid border-[#E9EAEB] border rounded-xl shadow-[_0px_1px_2px_0px_rgba(10,13,18,0.05)] relative">
                        <ul className="text-gray-700  list-inside list-disc">
                          <li className="">
                            Bachelor's degree in Computer Science or related
                            field
                          </li>
                          <li>
                            3+ years of experience in frontend development
                          </li>
                          <li>Proficiency in JavaScript, React.js, and CSS</li>
                          <li>Strong problem-solving skills</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
                {/*  */}
                <div className="w-full">
                  <div className="min-w-[320px] flex flex-1 justify-start items-start flex-col bg-[#FDFDFD] border-solid border-[#E9EAEB] border rounded-xl shadow-[_0px_1px_2px_0px_rgba(10,13,18,0.05)]">
                    <div className="flex self-stretch justify-start items-start flex-col gap-0.5">
                      <div className="flex self-stretch justify-start items-center flex-row gap-4 pt-3 pb-2 px-[20px]">
                        <p className="flex-1 text-[#181D27] text-sm  font-semibold">
                          Preferred Skills
                        </p>
                      </div>
                      <div className="flex self-stretch justify-start items-start flex-col gap-5 p-[20px] bg-[#FFFFFF] border-solid border-[#E9EAEB] border rounded-xl shadow-[_0px_1px_2px_0px_rgba(10,13,18,0.05)] relative">
                        <ul className="text-gray-700  list-inside list-disc">
                          <li className="">
                            Experience with Redux and TypeScript
                          </li>
                          <li>Knowledge of RESTful APIs and GraphQL</li>
                          <li>
                            Familiarity with Agile development methodologies
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
                {/*  */}

                <div className="flex flex-col gap-5">
                  <h2 className="text-gray-700 text-lg font-semibold">
                    Compensation & Benefits
                  </h2>
                  <div>
                    <div className="min-w-[320px] flex flex-1 justify-start items-start flex-col bg-[#FDFDFD] border-solid border-[#E9EAEB] border rounded-xl shadow-[_0px_1px_2px_0px_rgba(10,13,18,0.05)]">
                      <div className="flex self-stretch justify-start items-start flex-col gap-0.5">
                        <div className="flex self-stretch justify-start items-center flex-row gap-4 pt-3 pb-2 px-[20px]">
                          <p className="flex-1 text-[#181D27] text-sm  font-semibold">
                            Preferred Skills
                          </p>
                        </div>
                        <div className="flex self-stretch justify-start items-start flex-col gap-5 p-[20px] bg-[#FFFFFF] border-solid border-[#E9EAEB] border rounded-xl shadow-[_0px_1px_2px_0px_rgba(10,13,18,0.05)] relative">
                          <ul className="text-gray-700  list-inside list-disc">
                            <li className="">Health & dental insurance</li>
                            <li>Paid time off (20 days per year)</li>
                            <li>Work-from-home flexibility</li>
                            <li>Gym membership reimbursement</li>
                            <li>Learning & development budget</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : page === "candidateList" ? (
          <div className=" bg-white rounded-xl border border-gray-200 mt-10">
            <div className="bg-gray-50 py-3 px-5 flex justify-between items-center">
              <h3 className="text-lg font-semibold text-gray-900">
                Total Candidates
              </h3>
              <button className="text-[#009C97] border border-[#009C97] px-3 py-1 rounded-lg cursor-pointer">
                Add Candidate
              </button>
            </div>
            <div className="flex gap-3 items-end  py-4 px-5 border-y border-gray-200 rounded-t-md">
              <h3 className="text-2xl text-gray-900 font-semibold">120</h3>
              <div className="flex items-center gap-1 text-sm text-emerald-600">
                <span>↑ 8.6%</span>
                <span className="text-gray-600 ml-1">vs last 30 days</span>
              </div>
            </div>

            <div className=" ">
              <div className="px-5 py-3 grid grid-cols-6  border-b border-gray-200">
                <div className="flex gap-3 items-center col-span-3">
                  <input
                    type="checkbox"
                    className="rounded border-gray-300 text-sm"
                  />
                  <h5 className="text-gray-500 font-semibold">candidate</h5>
                </div>

                <div className="grid grid-cols-3 col-span-3 ">
                  <h5 className="text-gray-500 font-semibold  text-sm">
                    Experience
                  </h5>
                  <h5 className="text-gray-500 font-semibold  text-sm">
                    AI Score
                  </h5>
                  <h5 className="text-gray-500 font-semibold  text-sm">
                    Status
                  </h5>
                </div>
              </div>

              {scheduledInterviews.map((interview) => (
                <div
                  key={interview.id}
                  className="grid grid-cols-6  items-center p-4 border-b border-gray-200"
                >
                  {/* <input type="checkbox" className="rounded border-gray-300" /> */}
                  <div className="flex items-center gap-3 col-span-3">
                    <input
                      type="checkbox"
                      className="rounded border-gray-300"
                    />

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
                  <div className=" ">
                    <span className="font-medium  text-center text-[12px] bg-green-100 border border-green-400 py-2 px-3 rounded-md text-green-600">
                      {interview.status}
                    </span>
                    <span className="text-gray-600 cursor-pointer text-xl font-bold ml-10">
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
                  <button className="border border-gray-300 text-sm text-gray-900 py-2 px-3 rounded-md cursor-pointer">
                    Previous
                  </button>
                  <button className="border border-gray-300 text-sm text-gray-900 py-2 px-3 rounded-md cursor-pointer ">
                    Next
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : page === "hiringPipeline" ? (
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 py-4">
            {pipelineStages.map((stage) => {
              const stageCandidates = candidate.filter(
                (c) => c.stage === stage
              );

              return (
                <div key={stage} className="flex flex-col w-full rounded-md ">
                  <span className="text-gray-900 font-semibold text-sm mb-4">
                    {stage}
                  </span>

                  <div className="space-y-2">
                    {stageCandidates.length > 0 ? (
                      stageCandidates.map((candidate, index) => (
                        <div
                          key={index}
                          className="p-3 bg-white rounded-md shadow-sm"
                        >
                          <div className="flex items-center gap-2 border-b border-gray-200 pb-3">
                            <div>
                              <img src={Avatar3} alt="" />
                            </div>

                            <div>
                              <span className="text-gray-700 font-medium text-sm">
                                {candidate.name}
                              </span>
                              <p className="text-xs text-gray-500">
                                {candidate.email}
                              </p>
                            </div>
                          </div>
                          <div className="py-3 border-b border-gray-200">
                            <h3 className="text-gray-500  text-xs">
                              Current Job Title & Company
                            </h3>
                            <div className="flex items-center gap-1 text-gray-700 font-semibold text-xs py-2">
                              <img
                                src={GoogleIcon}
                                alt=""
                                className="w-4 h-4"
                              />
                              <p>{candidate.position}</p> at
                              <p>{candidate.company}</p>
                            </div>

                            <div className="grid grid-cols-2 gap-3 py-2">
                              <div>
                                <h5 className="text-gray-500 text-xs font-normal">
                                  Location
                                </h5>
                                <span className="text-gray-700 font-medium text-xs">
                                  {candidate.location}
                                </span>
                              </div>
                              {/*  */}
                              <div>
                                <h5 className="text-gray-500 text-xs font-normal">
                                  Experince
                                </h5>
                                <span className="text-gray-700 font-medium text-xs">
                                  {candidate.experience}
                                </span>
                              </div>
                            </div>
                            {/*  */}

                            <div className="grid grid-cols-2 gap-3 pt-2 ">
                              <div>
                                <h5 className="text-gray-500 text-xs font-normal">
                                  Expected Salary
                                </h5>
                                <span className="text-gray-700 font-medium text-xs">
                                  {formatSalary(candidate.salary)}
                                </span>
                              </div>
                              {/*  */}
                              <div>
                                <h5 className="text-gray-500 text-xs font-normal">
                                  Experince
                                </h5>
                                <span className="text-gray-700 font-medium text-xs">
                                  {candidate.experience}
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="pt-3 flex items-center justify-between">
                            <div className="relative">
                              <img src={Avatar4} alt="" className="w-7 h-7" />
                              <img
                                src={Avatar5}
                                alt=""
                                className="absolute w-7 h-7 z-50 left-[14px] top-0"
                              />
                              <img
                                src={Avatar2}
                                alt=""
                                className="absolute w-7 h-7 z-50 left-[32px] top-0"
                              />
                            </div>

                            <div className="flex items-center gap-2 cursor-pointer ">
                              <p className="text-[#009C97] text-xs font-normal">
                                <span>3</span> comments
                              </p>
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <span className="text-gray-400 text-xs">
                        No Candidates
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          ""
        )}
      </div>
    </div>
  );
}

export default EditJob;
