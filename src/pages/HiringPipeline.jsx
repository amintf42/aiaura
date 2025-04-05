import React, { useState } from "react";

import Avatar from "../assets/Avatar7.png";
import Avatar2 from "../assets/Avatar2.png";
import Avatar3 from "../assets/Avatar3.png";
import Avatar4 from "../assets/Avatar6.png";
import Avatar5 from "../assets/Avatar5.png";
import GoogleIcon from "../assets/google.png";

const HiringPipeline = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const [candidates, setCandidates] = useState([]);
  // const [newCandidate, setNewCandidate] = useState(
  //   {
  //     name: "Sienna Hewitt",
  //     email: "hi@siennahewitt.com",
  //     position: "Frontend Developer",
  //     stage: "Applied",
  //     notes: "",
  //     location: "New York",
  //     experience: "5+ Years",
  //     salary: "200000",
  //   },
  //   {
  //     name: "Sienna Hewitt",
  //     email: "hi@siennahewitt.com",
  //     position: "Frontend Developer",
  //     stage: "Applied",
  //     notes: "",
  //     location: "New York",
  //     experience: "5+ Years",
  //     salary: "200000",
  //   },
  //   {
  //     name: "Sienna Hewitt",
  //     email: "hi@siennahewitt.com",
  //     position: "Frontend Developer",
  //     stage: "Applied",
  //     notes: "",
  //     location: "New York",
  //     experience: "5+ Years",
  //     salary: "200000",
  //   },
  //   {
  //     name: "Sienna Hewitt",
  //     email: "hi@siennahewitt.com",
  //     position: "Frontend Developer",
  //     stage: "Shortlisted",
  //     notes: "",
  //     location: "New York",
  //     experience: "5+ Years",
  //     salary: "200000",
  //   },
  //   {
  //     name: "Sienna Hewitt",
  //     email: "hi@siennahewitt.com",
  //     position: "Frontend Developer",
  //     stage: "Shortlisted",
  //     notes: "",
  //     location: "New York",
  //     experience: "5+ Years",
  //     salary: "200000",
  //   },
  //   {
  //     name: "Sienna Hewitt",
  //     email: "hi@siennahewitt.com",
  //     position: "Frontend Developer",
  //     stage: "Interview Scheduled",
  //     notes: "",
  //     location: "New York",
  //     experience: "5+ Years",
  //     salary: "200000",
  //   },
  //   {
  //     name: "Sienna Hewitt",
  //     email: "hi@siennahewitt.com",
  //     position: "Frontend Developer",
  //     stage: "Offer Sent",
  //     notes: "",
  //     location: "New York",
  //     experience: "5+ Years",
  //     salary: "200000",
  //   },
  //   {
  //     name: "Sienna Hewitt",
  //     email: "hi@siennahewitt.com",
  //     position: "Frontend Developer",
  //     stage: "Hired",
  //     notes: "",
  //     location: "New York",
  //     experience: "5+ Years",
  //     salary: "200000",
  //   }
  // );

  // const stages = ["Hired", "interview", "technical_test", "offer", "hired"];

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

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewCandidate((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    // TODO: Implement global search functionality
  };

  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   if (newCandidate.name && newCandidate.email && newCandidate.position) {
  //     setCandidates((prev) => [...prev, { ...newCandidate, id: Date.now() }]);
  //     setNewCandidate(
  //       {
  //         name: "Sienna Hewitt",
  //         email: "hi@siennahewitt.com",
  //         position: "Frontend Developer",
  //         stage: "Applied",
  //         notes: "",
  //         location: "New York",
  //         experience: "5+ Years",
  //         salary: "200000",
  //       },
  //       {
  //         name: "Sienna Hewitt",
  //         email: "hi@siennahewitt.com",
  //         position: "Frontend Developer",
  //         stage: "Applied",
  //         notes: "",
  //         location: "New York",
  //         experience: "5+ Years",
  //         salary: "200000",
  //       },
  //       {
  //         name: "Sienna Hewitt",
  //         email: "hi@siennahewitt.com",
  //         position: "Frontend Developer",
  //         stage: "Applied",
  //         notes: "",
  //         location: "New York",
  //         experience: "5+ Years",
  //         salary: "200000",
  //       },
  //       {
  //         name: "Sienna Hewitt",
  //         email: "hi@siennahewitt.com",
  //         position: "Frontend Developer",
  //         stage: "Shortlisted",
  //         notes: "",
  //         location: "New York",
  //         experience: "5+ Years",
  //         salary: "200000",
  //       },
  //       {
  //         name: "Sienna Hewitt",
  //         email: "hi@siennahewitt.com",
  //         position: "Frontend Developer",
  //         stage: "Shortlisted",
  //         notes: "",
  //         location: "New York",
  //         experience: "5+ Years",
  //         salary: "200000",
  //       },
  //       {
  //         name: "Sienna Hewitt",
  //         email: "hi@siennahewitt.com",
  //         position: "Frontend Developer",
  //         stage: "Interview Scheduled",
  //         notes: "",
  //         location: "New York",
  //         experience: "5+ Years",
  //         salary: "200000",
  //       },
  //       {
  //         name: "Sienna Hewitt",
  //         email: "hi@siennahewitt.com",
  //         position: "Frontend Developer",
  //         stage: "Offer Sent",
  //         notes: "",
  //         location: "New York",
  //         experience: "5+ Years",
  //         salary: "200000",
  //       },
  //       {
  //         name: "Sienna Hewitt",
  //         email: "hi@siennahewitt.com",
  //         position: "Frontend Developer",
  //         stage: "Hired",
  //         notes: "",
  //         location: "New York",
  //         experience: "5+ Years",
  //         salary: "200000",
  //       }
  //     );
  //   }
  // };

  const moveCandidate = (candidateId, newStage) => {
    setCandidates((prev) =>
      prev.map((candidate) =>
        candidate.id === candidateId
          ? { ...candidate, stage: newStage }
          : candidate
      )
    );
  };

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
    <div className="p-6 max-w-[1600px] mx-auto">
      {/* <h1 className="text-2xl font-bold mb-6">Hiring Pipeline</h1> */}

      {/* Header Section */}
      <div className="mb-8">
        <div className="flex gap-6 justify-between items-center">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">
              Hiring Pipeline
            </h1>
            <p className="mt-1 text-sm text-gray-600">
              Here is a complete overview of your jobs.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <button className="px-4 py-2 cursor-pointer flex items-center gap-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">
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
              Filter
            </button>
            <button className=" cursor-pointer px-4 py-2 flex items-center gap-2 text-white bg-[#19bfb7] rounded-lg hover:bg-[#18ada6]">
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
              Add
            </button>
          </div>
        </div>
      </div>

      {/* search and select job */}
      <div className="flex lg:flex-row w-full flex-col gap-6  lg:items-center items-end justify-start py-5  ">
        <div className="flex md:flex-row flex-col  gap-6 md:items-center items-start lg:w-4/5 w-full lg:justify-start justify-between">
          <div className="relative w-full">
            <input
              type="text"
              value={searchTerm}
              onChange={handleSearch}
              placeholder="Search..."
              className="md:w-[320px] w-full px-4 py-2 pl-10 pr-4 text-gray-700 bg-transparent border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#19BFB7] focus:border-transparent"
            />
            <div className="absolute inset-y-0 left-0 flex items-center pl-3">
              <svg
                className="w-5 h-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
          </div>

          {/* select job input */}
          <div className="py-2 px-4 text-gray-700 border border-gray-300 rounded-lg">
            <select>
              <option value="all">Select job</option>
            </select>
          </div>
        </div>

        {/* users pic */}
        <div className="lg:w-auto w-full">
          <div className="flex relative items-center">
            <div className="">
              <img
                src={Avatar}
                alt=""
                // className="absolute left-[30px] top-[4px]"
              />
            </div>
            <div>
              <img
                src={Avatar2}
                alt=""
                className="absolute left-[30px] top-[1px] border-2 border-white rounded-full  z-40"
              />
            </div>
            <div>
              <img
                src={Avatar3}
                alt=""
                className="absolute left-[60px] top-[1px] border-2 border-white rounded-full z-40"
              />
            </div>
            <div>
              <img
                src={Avatar4}
                alt=""
                className="absolute left-[90px] top-[2px] border-2 border-white rounded-full z-40"
              />
            </div>
            <div>
              <img
                src={Avatar5}
                alt=""
                className="absolute left-[120px] top-[2px] border-2 border-white rounded-full z-40"
              />
            </div>
            <div className="absolute font-semibold top-[4px] left-[150px] bg-gray-100 text-gray-700 border-white rounded-full z-40 p-2 flex items-center">
              <span>+</span>
              <span>5</span>
            </div>
          </div>
        </div>
      </div>

      {/* Add New Candidate Form */}
      {/* <div className="bg-white rounded-lg shadow p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4">Add New Candidate</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={newCandidate.name}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#19BFB7]"
                placeholder="Enter candidate's full name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={newCandidate.email}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#19BFB7]"
                placeholder="Enter candidate's email"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Position
              </label>
              <input
                type="text"
                name="position"
                value={newCandidate.position}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#19BFB7] text-black"
                placeholder="Enter position applied for"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Notes
              </label>
              <textarea
                name="notes"
                value={newCandidate.notes}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#19BFB7]"
                placeholder="Add any notes about the candidate"
                rows="1"
              />
            </div>
          </div>
          <div className="flex justify-end pt-4">
            <button
              type="submit"
              className="px-4 py-2 bg-[#19BFB7] text-white rounded-md hover:bg-[#148F89] transition-colors focus:outline-none focus:ring-2 focus:ring-[#19BFB7]"
            >
              Add Candidate
            </button>
          </div>
        </form>
      </div> */}

      {/* Pipeline Stages */}
      <div className="grid grid-cols-1 lg:grid-cols-5 md:grid-cols-3 gap-4 py-4">
        {pipelineStages.map((stage) => {
          const stageCandidates = candidate.filter((c) => c.stage === stage);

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
                          <img src={GoogleIcon} alt="" className="w-4 h-4" />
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
                  <span className="text-gray-400 text-xs">No Candidates</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default HiringPipeline;
