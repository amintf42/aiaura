import React from "react";
import UserIcon from "../assets/icons/userIcon.svg";
import SettingIcon from "../assets/icons/setting.svg";
import Avatar from "../assets/Avatar4.png";
import Avatar2 from "../assets/Avatar3.png";
import SignOutIcon from "../assets/icons/signOut.svg";
import { useNavigate } from "react-router-dom";

function ProfileNav() {
  const navigate = useNavigate();
  return (
    <div className="border border-gray-300 rounded-lg  bg-gray-100">
      <div>
        <div className="border-b border-gray-300 rounded-2xl bg-white">
          <div className="flex flex-col gap-2 p-3">
            <div
              className="flex gap-3 items-center cursor-pointer"
              onClick={() => navigate("/profile")}
            >
              <img src={UserIcon} alt="" className="w-4" />
              <p className="text-gray-700 font-semibold text-sm">
                View profile
              </p>
            </div>
            <div className="flex gap-3 items-center cursor-pointer ">
              <img src={SettingIcon} alt="" className="w-4" />
              <p className="text-gray-700 font-semibold text-sm">
                Account settings
              </p>
            </div>
          </div>

          {/*  */}
          <div className="border-t border-gray-300 p-3 flex flex-col gap-3 justify-center">
            <h5 className="text-gray-700 font-semibold">Switch account</h5>

            {/* accounts */}
            <div className="flex flex-col gap-3">
              <div className="flex gap-3 items-center">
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
              </div>
              <div className="flex gap-3 items-center">
                <div>
                  <div className="relative">
                    <img src={Avatar2} alt="" className="relative" />
                    <span className="rounded-full border-2 border-white bg-green-500 absolute right-0 bottom-0 w-3 h-3"></span>
                  </div>
                </div>

                <div>
                  <h3 className="text-md font-semibold text-gray-900">
                    Sienna Hewitt
                  </h3>
                  <p className="text-sm text-gray-500">sienna@aiaura.com</p>
                </div>
              </div>
            </div>

            <button className="text-gray-700 cursor-pointer font-semibold text-sm border border-gray-300 px-2 py-3 w-full rounded-md flex justify-center items-center gap-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                x="0px"
                y="0px"
                width="20"
                height="20"
                viewBox="0 0 24 24"
              >
                <path
                  fill-rule="evenodd"
                  d="M 11 2 L 11 11 L 2 11 L 2 13 L 11 13 L 11 22 L 13 22 L 13 13 L 22 13 L 22 11 L 13 11 L 13 2 Z"
                ></path>
              </svg>
              Add account
            </button>
          </div>
        </div>

        <div className="flex gap-3 items-center p-3 cursor-pointer bg-gray-100 ">
          <img src={SignOutIcon} alt="" />
          <p className="text-gray-700 font-semibold text-sm">Sign out</p>
        </div>
      </div>
    </div>
  );
}

export default ProfileNav;
