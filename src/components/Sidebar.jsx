import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const location = useLocation();
  const isCandidatePath = location.pathname.startsWith("/candidate");
  const isManagerPath = location.pathname.startsWith("/manager");

  useEffect(() => {
    2;
    const checkIfMobile = () => {
      const isMobileView = window.innerWidth < 768;
      setIsMobile(isMobileView);
      setIsOpen(!isMobileView);
    };

    checkIfMobile();
    window.addEventListener("resize", checkIfMobile);
    return () => window.removeEventListener("resize", checkIfMobile);
  }, []);

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  const menuItems = [
    {
      path: "/dashboard",
      label: "Dashboard",
      icon: "https://static.codia.ai/image/2025-03-15/71e3b14d-fff7-4147-95ec-52eb8fafce0f.svg",
    },
    {
      path: "/jobs",
      label: "Jobs",
      icon: "https://static.codia.ai/image/2025-03-15/732cba35-3dd2-42de-bb34-d8c2dd35c629.svg",
    },
    {
      path: "/HiringPipeline",
      label: "Hiring Pipeline",
      icon: "https://static.codia.ai/image/2025-03-15/0754e61e-3cab-4cd9-beea-60d47dd0d1ab.svg",
    },
    {
      path: "/calender",
      label: "Calendar",
      icon: "https://static.codia.ai/image/2025-03-15/6b67655f-6494-454a-8869-5923a09823f4.svg",
    },
    {
      path: "/ai_analysis",
      label: "AI Analysis",
      icon: "https://static.codia.ai/image/2025-03-15/46492641-16fb-4b59-8d16-65e88b3cc64e.svg",
    },
    {
      path: "/chat",
      label: "Chat",
      icon: "https://static.codia.ai/image/2025-03-15/5a246e2f-2d76-40ce-aa2e-dff4acb53c79.svg",
      badge: "8",
    },
    {
      path: "/chat",
      label: "Team Chat",
    },
    {
      path: "/candidate_chat",
      label: "Candidate Chat",
    },
    {
      path: "/candidate_emails",
      label: "Candidate Emails",
    },
  ];

  const candidateMenuItems = [
    {
      path: "/candidate/dashboard",
      label: "Dashboard",
      icon: "https://static.codia.ai/image/2025-03-15/71e3b14d-fff7-4147-95ec-52eb8fafce0f.svg",
    },
    {
      path: "/candidate/jobs",
      label: "Jobs",
      icon: "https://static.codia.ai/image/2025-03-15/732cba35-3dd2-42de-bb34-d8c2dd35c629.svg",
    },
    {
      path: "/candidate/applications",
      label: "Applications",
      icon: "https://static.codia.ai/image/2025-03-15/0754e61e-3cab-4cd9-beea-60d47dd0d1ab.svg",
    },
    {
      path: "/candidate/calender",
      label: "Calendar",
      icon: "https://static.codia.ai/image/2025-03-15/6b67655f-6494-454a-8869-5923a09823f4.svg",
    },

    {
      path: "/candidate/interview-preperation",
      label: "Interview Preperation",
      icon: "https://static.codia.ai/image/2025-03-15/46492641-16fb-4b59-8d16-65e88b3cc64e.svg",
    },

    {
      path: "/candidate/chat",
      label: "Chat",
      icon: "https://static.codia.ai/image/2025-03-15/5a246e2f-2d76-40ce-aa2e-dff4acb53c79.svg",
      badge: "8",
    },
  ];
  const managerMenuItems = [
    {
      path: "/manager/dashboard",
      label: "Dashboard",
      icon: "https://static.codia.ai/image/2025-03-15/71e3b14d-fff7-4147-95ec-52eb8fafce0f.svg",
    },
    {
      path: "/manager/candidate",
      label: "Cndidates",
      icon: "https://static.codia.ai/image/2025-03-15/732cba35-3dd2-42de-bb34-d8c2dd35c629.svg",
    },
    {
      path: "/manager/jobs",
      label: "Jobs",
      icon: "https://static.codia.ai/image/2025-03-15/732cba35-3dd2-42de-bb34-d8c2dd35c629.svg",
    },
    {
      path: "/manager/recruiters",
      label: "Recruiters",
      icon: "https://static.codia.ai/image/2025-03-15/732cba35-3dd2-42de-bb34-d8c2dd35c629.svg",
    },
    {
      path: "/manager/reports",
      label: "Reports",
      icon: "https://static.codia.ai/image/2025-03-15/46492641-16fb-4b59-8d16-65e88b3cc64e.svg",
    },
    {
      path: "/manager/users",
      label: "Users",
      icon: "https://static.codia.ai/image/2025-03-15/732cba35-3dd2-42de-bb34-d8c2dd35c629.svg",
    },
    {
      path: "manager/ai_insights",
      label: "AI Insights",
      icon: "https://static.codia.ai/image/2025-03-15/46492641-16fb-4b59-8d16-65e88b3cc64e.svg",
    },
    {
      path: "/manager/calender",
      label: "Calendar",
      icon: "https://static.codia.ai/image/2025-03-15/6b67655f-6494-454a-8869-5923a09823f4.svg",
    },
    {
      path: "/manager/chat",
      label: "Chat",
      icon: "https://static.codia.ai/image/2025-03-15/5a246e2f-2d76-40ce-aa2e-dff4acb53c79.svg",
      badge: "8",
    },
  ];

  const bottomMenuItems = [
    {
      path: "/settings",
      label: "Settings",
      icon: "https://static.codia.ai/image/2025-03-15/ac25d7c1-b5ee-4882-b611-513b8b9a5f12.svg",
    },
    {
      path: "/support",
      label: "Support",
      icon: "https://static.codia.ai/image/2025-03-15/2731bff7-9c5c-4678-bc80-803d6df88d9e.svg",
      badge: "Online",
    },
  ];

  const MenuItem = ({ item }) => (
    <Link
      to={item.path}
      className={`flex items-center w-full px-3 py-2 rounded-lg transition-all duration-200 hover:bg-gray-100 ${
        location.pathname === item.path
          ? "bg-[#19BFB7] text-white"
          : "text-[#414651]"
      }`}
    >
      <div className="flex items-center gap-3 w-full">
        <div className="w-5 h-5 flex-shrink-0">
          {item.icon && (
            <img src={item.icon} alt="" className="w-full h-full" />
          )}
        </div>
        <span
          className={`font-semibold ${
            isOpen ? "opacity-100" : "opacity-0 md:opacity-100"
          } transition-opacity duration-200`}
        >
          {item.label}
        </span>
        {item.badge && (
          <div
            className={`ml-auto ${
              item.badge === "Online"
                ? "bg-white border border-[#d5d6d9] shadow-sm px-2 py-1 rounded-md text-xs"
                : "bg-[#fafafa] border border-[#e9e9eb] px-2 rounded-full text-xs"
            }`}
          >
            {item.badge}
          </div>
        )}
      </div>
    </Link>
  );

  return (
    <>
      <button
        onClick={toggleSidebar}
        className="fixed top-4 left-4 z-50 p-2 bg-white rounded-md shadow-md md:hidden"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          {isOpen ? (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          ) : (
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          )}
        </svg>
      </button>

      <div
        className={`md:sticky fixed top-0 left-0 h-screen bg-white border-r border-[#e9e9eb] transition-all duration-300 ease-in-out 
        
          ${isMobile && !isOpen ? "-translate-x-full" : "translate-x-0"}
          z-40`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-4 mb-6">
            <Link to="/" className="block">
              <img
                src="https://static.codia.ai/image/2025-03-15/80e47c7e-6309-4e3e-9c90-307a8aca0628.svg"
                alt="Logo"
                className={`h-12 transition-all duration-300 ${
                  isOpen ? "w-36" : "w-8"
                }`}
              />
            </Link>
          </div>

          {/* Main Menu */}
          <div className="flex-1 px-2 space-y-1">
            {(isCandidatePath
              ? candidateMenuItems
              : isManagerPath
              ? managerMenuItems
              : menuItems
            ).map((item, index) => (
              <MenuItem key={index} item={item} />
            ))}
          </div>

          {/* Bottom Menu */}
          <div className="p-2 border-t border-[#e9e9eb]">
            {bottomMenuItems.map((item) => (
              <MenuItem key={item.path} item={item} />
            ))}
          </div>

          {/* Used Space */}
          <div
            className={`p-4 mx-2 mb-4 bg-[#fafafa] rounded-xl ${
              !isOpen && "hidden"
            }`}
          >
            <h3 className="text-sm font-semibold text-[#181d27] mb-2">
              Used space
            </h3>
            <p className="text-xs text-[#535861] mb-3">
              Your team has used 80% of your available space. Need more?
            </p>
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div className="h-full w-4/5 bg-[#19BFB7] rounded-full" />
            </div>
            <div className="flex justify-between mt-3">
              <button className="text-xs text-[#535861] hover:text-[#252b37]">
                Dismiss
              </button>
              <button className="text-xs text-[#009c97] hover:text-[#007571]">
                Upgrade plan
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Overlay for mobile */}
      {isMobile && isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30"
          onClick={toggleSidebar}
        />
      )}
    </>
  );
};

export default Sidebar;
