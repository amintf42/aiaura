import React from "react";
import Avatar2 from "../../../assets/Avatar2.png";

import Avatar3 from "../../../assets/Avatar3.png";
import Avatar4 from "../../../assets/Avatar6.png";
import Avatar5 from "../../../assets/Avatar5.png";
import GoogleIcon from "../../../assets/google.png";

function ManagerEditJobsHiring() {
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
    <div className="grid grid-cols-1 md:grid-cols-5 gap-4 py-4">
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
  );
}

export default ManagerEditJobsHiring;
