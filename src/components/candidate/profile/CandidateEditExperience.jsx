import React from "react";
import { AiOutlinePlus } from "react-icons/ai";

function CandidateEditExperience() {
  return (
    <div className="flex flex-wrap self-stretch justify-start items-start flex-row gap-y-4 gap-x-8">
      <div className="min-w-[200px] max-w-[280px] flex flex-1 justify-start items-start flex-col">
        <div className="flex justify-start items-center flex-row gap-0.5">
          <span className="text-[#414651] text-sm  font-semibold">
            Work Experience
          </span>
        </div>
        <p className="self-stretch text-[#535862] text-sm ">
          Update your photo and personal details.
        </p>
      </div>
      <div className="min-w-[560px] max-w-[720px] flex flex-1 justify-start items-start flex-col bg-[#FFFFFF] border-solid border-[#E9EAEB] border rounded-xl shadow-[_0px_1px_2px_0px_rgba(10,13,18,0.05)]">
        <div className="flex self-stretch justify-start items-start flex-col gap-6 p-[24px]">
          <form action="" className="w-full flex items-start gap-5 flex-col">
            <div className=" justify-start items-start flex gap-5 w-full">
              <div className="w-full flex flex-col gap-1.5">
                <label className="text-[#414651] text-sm  font-medium">
                  Job Title
                  <span className="text-[#009C97] text-sm  font-medium">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. UI/UX Designer"
                  className=" outline-none w-full text-gray-700 border border-gray-300 rounded-lg p-2"
                />
              </div>
              <div className="w-full flex flex-col gap-1.5">
                <label className="text-[#414651] text-sm  font-medium">
                  Company Name
                  <span className="text-[#009C97] text-sm  font-medium">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Morph & Mind"
                  className=" outline-none w-full text-gray-700 border border-gray-300 rounded-lg p-2"
                />
              </div>
            </div>
            {/*  */}
            <div className="flex items-center gap-2">
              <input type="checkbox" className="cursor-pointer" />
              <label className="text-gray-700  font-semibold text-sm">
                Current Job
              </label>
            </div>
            {/*  */}
            <div className=" justify-start items-start flex gap-5 w-full">
              <div className="w-full flex flex-col gap-1.5">
                <label className="text-[#414651] text-sm  font-medium">
                  Start Date
                  <span className="text-[#009C97] text-sm  font-medium">*</span>
                </label>
                <input
                  type="date"
                  className=" outline-none w-full text-gray-500 border border-gray-300 rounded-lg p-2"
                />
              </div>
              <div className="w-full flex flex-col gap-1.5">
                <label className="text-[#414651] text-sm  font-medium">
                  End Date
                  <span className="text-[#009C97] text-sm  font-medium">*</span>
                </label>
                <input
                  type="date"
                  className=" outline-none w-full text-gray-500 border border-gray-300 rounded-lg p-2 "
                />
              </div>
            </div>
            {/*  */}
            <div className="w-full flex flex-col gap-1.5">
              <label className="text-[#414651] text-sm  font-medium">
                Description
                <span className="text-[#009C97] text-sm  font-medium">*</span>
              </label>
              <textarea
                rows={4}
                placeholder="Enter a description..."
                className=" outline-none resize-none w-full text-gray-700 border border-gray-300 rounded-lg p-2"
              />
            </div>
          </form>
        </div>
        <div className="flex self-stretch justify-start items-center flex-col gap-4 pb-4">
          <svg
            width="720"
            height="1"
            viewBox="0 0 720 1"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M720 1H0V0H720V1Z"
              fill="#E9EAEB"
            />
          </svg>
          <div className="flex justify-between items-center w-full px-6">
            <button className="flex items-center gap-2 text-gray-700 border border-gray-300 hover:bg-gray-100 transition duration-150 rounded-lg px-3 py-1.5 cursor-pointer font-semibold text-sm">
              <span className="text-gray-700 text-lg">
                <AiOutlinePlus />
              </span>
              Add More
            </button>
            <div className="flex items-center gap-3">
              <button className="bg-[#009C97] text-white rounded-lg px-3 py-1.5 cursor-pointer font-semibold text-sm">
                Save changes
              </button>
              <button className=" text-gray-700 border border-gray-300 hover:bg-gray-100 transition duration-150 rounded-lg px-3 py-1.5 cursor-pointer font-semibold text-sm">
                Cancle
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CandidateEditExperience;
