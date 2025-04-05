"use client";
import {
  PhoneIcon,
  MessageIcon,
  MailIcon,
  LinkedInIcon,
  ChevronDownIcon,
  GithubIcon,
} from "./Icons";

import Avatar2 from "../assets/Avatar2.png";
import Avatar4 from "../assets/Avatar6.png";
import Avatar5 from "../assets/Avatar5.png";
import { useState } from "react";
import Comments from "../pages/Comment";

export const ProfileHeader = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="flex gap-5 items-start px-8 max-md:flex-col relative">
      <div className="flex flex-1 gap-3 items-center max-md:flex-col max-md:items-start">
        <img
          src="https://cdn.builder.io/api/v1/image/assets/TEMP/331f5bfe652647f1cdaed51ce64ed5368141bb2b"
          alt="Profile"
          className="w-[96px] h-[96px] rounded-[120px]"
        />
        <div className="flex flex-col gap-2 w-96 max-md:w-full">
          <h1 className="text-2xl font-semibold leading-9 text-gray-900">
            Oliver Rey
          </h1>
          <div className="flex flex-wrap gap-4 items-center">
            <div className="flex gap-1 items-center">
              <PhoneIcon />
              <p className="text-sm leading-5 text-gray-600">
                (+1) 469 53 22 382
              </p>
            </div>
            <div className="flex gap-1 items-center">
              <MailIcon />
              <p className="text-sm leading-5 text-gray-600">
                oliverrayyyy@example.com
              </p>
            </div>
          </div>
          <div className="flex gap-1 items-center">
            <LinkedInIcon />
            <GithubIcon />
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-5 items-end max-md:w-full">
        <div className="flex gap-3 items-center max-md:flex-wrap">
          <button className="flex cursor-pointer justify-center items-center p-2.5 bg-white rounded-lg border shadow-sm border-zinc-300">
            <MessageIcon />
          </button>
          <button className="gap-1 cursor-pointer px-3.5 py-2.5 text-sm font-semibold leading-5 text-gray-700 bg-white rounded-lg border shadow-sm border-zinc-300">
            Schedule Interview
          </button>
          <button className="flex cursor-pointer  gap-1 justify-center items-center px-3.5 py-2.5 bg-teal-500 rounded-lg ">
            <span className="text-sm font-semibold leading-5 text-white">
              Shortlist Candidate
            </span>
            <ChevronDownIcon />
          </button>
        </div>
        <div className="flex flex-1 gap-3 items-center">
          <div className="flex gap-2 items-start">
            <div className="pt-3 gap-10 flex items-center justify-between">
              <div className="relative">
                <img src={Avatar4} alt="" className="w-7 h-7" />
                <img
                  src={Avatar5}
                  alt=""
                  className="absolute w-7 h-7 z-40 left-[14px] top-0"
                />
                <img
                  src={Avatar2}
                  alt=""
                  className="absolute w-7 h-7 z-40 left-[32px] top-0"
                />
              </div>

              <div
                className="flex items-center gap-2 cursor-pointer "
                onClick={() => {
                  setIsOpen(!isOpen);
                }}
              >
                <p className="text-[#009C97] text-xs font-normal">
                  <span>3</span> comments
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute right-0 z-[42] bg-white">
        {isOpen && <Comments open={setIsOpen} />}
      </div>
    </section>
  );
};
