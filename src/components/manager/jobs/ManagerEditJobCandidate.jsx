import React, { useState } from "react";

function ManagerEditJobCandidate() {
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
  return (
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
            <h5 className="text-gray-500 font-semibold  text-sm">Experience</h5>
            <h5 className="text-gray-500 font-semibold  text-sm">AI Score</h5>
            <h5 className="text-gray-500 font-semibold  text-sm">Status</h5>
          </div>
        </div>

        {scheduledInterviews.map((interview) => (
          <div
            key={interview.id}
            className="grid grid-cols-6  items-center p-4 border-b border-gray-200"
          >
            {/* <input type="checkbox" className="rounded border-gray-300" /> */}
            <div className="flex items-center gap-3 col-span-3">
              <input type="checkbox" className="rounded border-gray-300" />

              <img
                src={interview.avatar}
                alt=""
                className="w-10 h-10 rounded-full"
              />
              <div>
                <p className="font-medium text-gray-900">{interview.name}</p>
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
  );
}

export default ManagerEditJobCandidate;
