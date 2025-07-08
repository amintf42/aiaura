import React from "react";

import Avatar from "../assets/Avatar6.png";

const notficationsInfo = [
  {
    image: "",
    description:
      "A candidate matching your criteria has applied for the position of Sr. UI/UX Designer.",
    time: "2m",
    respond: false,
  },
  {
    image: "",
    description:
      "A 3-bedroom house in [Location] matches your search preferences- View the property now!",
    time: "8h",
    respond: false,
  },
  {
    image: "",
    description:
      "Your property viewing for [Property Address] on [Date] at [Time] has been confirmed. See you there!",
    time: "8h",
    respond: true,
  },
  {
    image: "",
    description:
      "A client has requested to view [Property Address] on [Date]. Confirm the appointment",
    time: "8h",
    respond: true,
  },
  {
    image: "",
    description:
      "Max Your property at [Property Address] is now live. Share it with your network to get more views",
    time: "8h",
    respond: false,
  },
];

function Notfication() {
  return (
    <div className="w-full flex flex-col gap-8">
      <div className="">
        <h1 className="text-2xl font-semibold text-gray-900">Notifications</h1>
        <p className="mt-1 text-sm text-gray-600">
          Here you can get a bird’s eye view of revenue, expenses and cash flow
        </p>
      </div>

      {/*  */}

      <div className="w-full flex flex-col my-5">
        {notficationsInfo.map((notficattion,index) => (
          <div className="flex gap-5" key={index}>
            <img src={Avatar} alt="" className="w-14 h-14" />
            <div className="border-b border-gray-200 w-full flex items-center justify-between py-4">
              <div className="flex flex-col gap-4">
                <p
                  className={`text-gray-400 text-sm ${
                    notficattion.respond === true ? "pb-10" : ""
                  }`}
                >
                  {notficattion.description}
                </p>
                {notficattion.respond === false && (
                  <div className="flex gap-5 items-center">
                    <button className="border border-gray-300 px-3 py-2 rounded-lg text-gray-700 cursor-pointer text-xs font-semibold">
                      Ignore
                    </button>
                    <button className="bg-[#19BFB7] text-xs px-3 py-2 rounded-lg text-white cursor-pointer font-semibold">
                      Review
                    </button>
                  </div>
                )}
                {/* <div className="flex gap-5 items-center">
                  <button className="border border-gray-300 px-3 py-2 rounded-lg text-gray-700 cursor-pointer text-xs font-semibold">
                    Ignore
                  </button>
                  <button className="bg-[#19BFB7] text-xs px-3 py-2 rounded-lg text-white cursor-pointer font-semibold">
                    Review
                  </button>
                </div> */}
              </div>
              <div className="flex flex-col gap-1 items-center">
                <p className="text-xs text-gray-700 font-semibold">
                  {notficattion.time}
                </p>

                <button className="text-gray-700 font-sm font-semibold rotate-90 cursor-pointer">
                  &#8942;
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Notfication;
