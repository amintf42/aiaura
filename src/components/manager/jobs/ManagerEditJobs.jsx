// import React from 'react'

// function ManagerEditJobs() {
//   return (
//     <div>ManagerEditJobs</div>
//   )
// }

// export default ManagerEditJobs

import React, { useState } from "react";

import LocIcon from "../../../assets/icons/locIcon.svg";

import BagIcon from "../../../assets/icons/bagIcon.svg";
import TimeIcon from "../../../assets/icons/timeicon.svg";

import { useLocation, useNavigate, useParams } from "react-router-dom";
import ManagerEditJobDetails from "./ManagerEditJobDetails";
import ManagerEditJobCandidate from "./ManagerEditJobCandidate";
import ManagerEditJobsHiring from "./ManagerEditJobsHiring";

function ManagerEditJobs() {
  const [page, setPage] = useState("jobDetails");
  const { state } = useLocation();
  const navigate = useNavigate();

  return (
    <div>
      {/* Header Section */}
      <div className="mb-8">
        <div className="flex justify-between items-center">
          <div>
            <div className="flex items-center gap-4">
              <h1 className="text-2xl font-semibold text-gray-900">
                {state.title}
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
                {state.department}
              </span>
            </div>
            <p className="mt-1 text-sm text-gray-600">
              We’re looking for a mid-level product designer to join our team.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate("/manager/jobs")}
              className="px-4 py-2 flex cursor-pointer items-center gap-2 text-red-500 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
            >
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
          <ManagerEditJobDetails />
        ) : page === "candidateList" ? (
          <ManagerEditJobCandidate />
        ) : page === "hiringPipeline" ? (
          <ManagerEditJobsHiring />
        ) : null}
      </div>
    </div>
  );
}

export default ManagerEditJobs;
