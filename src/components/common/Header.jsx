import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
// import { ReactComponent as NotficationIcon } from "../../assets/icons/notification.svg";
import Avatar from "../../assets/Avatar2.png";
import ProfileNav from "../ProfileNav";
import NotficationNav from "./NotficationsNav";

const Header = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const location = useLocation();
  const navigate = useNavigate();
  const [showAccounts, setShowAccounts] = useState(false);
  const [showNotfications , setShowNotfications] = useState(false)

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    // TODO: Implement global search functionality
  };

  // Get the current page title based on route
  const getPageTitle = () => {
    const path = location.pathname.split("/")[1];
    if (!path) return "Dashboard";
    return path.charAt(0).toUpperCase() + path.slice(1);
  };

  useEffect(()=>{
    setShowNotfications(false)
    setShowAccounts(false)
  },[location.pathname])

  return (
    <div className="mb-8">
      <div className="flex sm:gap-2 gap-5 sm:flex-row flex-col sm:justify-between sm:items-center">
        {/* <div>
          <h1 className="text-2xl font-semibold text-gray-900">{getPageTitle()}</h1>
          <p className="mt-1 text-sm text-gray-600">
            Here is a complete overview of your {getPageTitle().toLowerCase()}.
          </p>
        </div> */}
        <div className="relative w-full">
          <input
            type="text"
            value={searchTerm}
            onChange={handleSearch}
            placeholder="Search..."
            className="sm:w-[320px] w-full px-4 py-2 pl-10 pr-4 text-gray-700 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#19BFB7] focus:border-transparent"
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
        <div className="flex items-center sm:justify-end justify-between  gap-4 relative w-full">
          <div className="relative">

          <button
            className="p-2 border border-gray-200 rounded-md cursor-pointer"
            onClick={() => setShowNotfications(!showNotfications)}
            >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              x="0px"
              y="0px"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              >
              <path d="M 11.988281 0.99023438 A 0.750075 0.750075 0 0 0 11.25 1.75 L 11.25 3.1523438 C 7.2185669 3.5496326 4.0175781 6.8479156 4.0175781 10.982422 L 4.0175781 14.082031 C 4.0175781 16.848644 2.1699219 18.71875 2.1699219 18.71875 A 0.750075 0.750075 0 0 0 2.6992188 20 L 9 20 C 9 21.648068 10.351932 23 12 23 C 13.648068 23 15 21.648068 15 20 L 21.300781 20 A 0.750075 0.750075 0 0 0 21.830078 18.71875 C 21.830078 18.71875 19.982422 16.848644 19.982422 14.082031 L 19.982422 10.982422 C 19.982422 6.8479156 16.781433 3.5496326 12.75 3.1523438 L 12.75 1.75 A 0.750075 0.750075 0 0 0 11.988281 0.99023438 z M 12 4.5 C 15.588642 4.5 18.482422 7.3928035 18.482422 10.982422 L 18.482422 14.082031 C 18.482422 16.107423 19.179375 17.513214 19.832031 18.5 L 4.1679688 18.5 C 4.8206249 17.513214 5.5175781 16.107423 5.5175781 14.082031 L 5.5175781 10.982422 C 5.5175781 7.3928035 8.411358 4.5 12 4.5 z M 10.5 20 L 13.5 20 C 13.5 20.837932 12.837932 21.5 12 21.5 C 11.162068 21.5 10.5 20.837932 10.5 20 z"></path>
            </svg>
          </button>

          <div className="absolute top-16  min-sm:right-0 max-[370px]:-left-5  max-sm:min-[370px]:left-0  z-50 ">
{ showNotfications && <NotficationNav />}
          </div>
              </div>

          <div className="flex items-center gap-3 relative">
            <div className="relative">
              <img src={Avatar} alt="" className="relative" />
              <span className="rounded-full border-2 border-white bg-green-500 absolute right-0 bottom-0 w-3 h-3"></span>
            </div>

            <div>
              <h3 className="text-md font-semibold text-gray-900">
                Olivia Rhye
              </h3>
              <p className="text-sm text-gray-500">olivia@aiaura.com</p>
            </div>
            <div
              className="rotate-90 cursor-pointer"
              onClick={() => setShowAccounts(!showAccounts)}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24">
                <path d="M7.293 4.707 14.586 12l-7.293 7.293 1.414 1.414L17.414 12 8.707 3.293 7.293 4.707z" />
              </svg>
            </div>
            <div className="absolute top-16 z-50">
              {showAccounts && <ProfileNav />}
            </div>
          </div>

          {/* <button className="px-4 py-2 flex items-center gap-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">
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
          <button className="px-4 py-2 flex items-center gap-2 text-white bg-[#19bfb7] rounded-lg hover:bg-[#18ada6]">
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
          </button> */}
        </div>
      </div>
    </div>
  );
};

export default Header;
