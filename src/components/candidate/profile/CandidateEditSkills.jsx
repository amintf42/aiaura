import React, { useRef } from "react";
import { AiOutlinePlus } from "react-icons/ai";

function CandidateEditSkills() {
  const fileInputRef = useRef(null);
  const handleDivClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };
  return (
    <div>
      <div className="flex flex-wrap self-stretch justify-start items-start flex-row gap-y-4 gap-x-8 mb-10">
        <div className="min-w-[200px] max-w-[280px] flex flex-1 justify-start items-start flex-col">
          <div className="flex justify-start items-center flex-row gap-0.5">
            <span className="text-[#414651] text-sm  font-semibold">
              Licenses and certifications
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
                    Certificate Name
                    <span className="text-[#009C97] text-sm  font-medium">
                      *
                    </span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Enterprise Design Thinking"
                    className=" outline-none w-full text-gray-700 border border-gray-300 rounded-lg p-2"
                  />
                </div>
                <div className="w-full flex flex-col gap-1.5">
                  <label className="text-[#414651] text-sm  font-medium">
                    Awarding Institute
                    <span className="text-[#009C97] text-sm  font-medium">
                      *
                    </span>
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. IBM"
                    className=" outline-none w-full text-gray-700 border border-gray-300 rounded-lg p-2"
                  />
                </div>
              </div>

              {/*  */}
              <div className=" justify-start items-start flex-col flex gap-5 w-full">
                <div className="w-full flex flex-col gap-1.5">
                  <label className="text-[#414651] text-sm  font-medium">
                    Issue Date
                    <span className="text-[#009C97] text-sm  font-medium">
                      *
                    </span>
                  </label>
                  <input
                    type="date"
                    className=" outline-none w-full text-gray-500 border border-gray-300 rounded-lg p-2"
                  />
                </div>
                <div className="w-full flex flex-col gap-1.5">
                  <label className="text-[#414651] text-sm  font-medium">
                    Certification Link
                    <span className="text-[#009C97] text-sm  font-medium">
                      *
                    </span>
                  </label>
                  <input
                    type="url"
                    placeholder="Enter link"
                    className=" outline-none w-full text-gray-500 border border-gray-300 rounded-lg p-2 "
                  />
                </div>
                <div className="w-full flex flex-col gap-1.5">
                  <label className="text-[#414651] text-sm  font-medium">
                    Description
                    <span className="text-[#009C97] text-sm  font-medium">
                      *
                    </span>
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Enter a description..."
                    className=" outline-none resize-none w-full text-gray-700 border border-gray-300 rounded-lg p-2"
                  />
                </div>

                <div className="flex flex-wrap self-stretch justify-start items-start flex-row gap-y-4 gap-x-8">
                  <div
                    className="flex justify-center items-center flex-col bg-[#FFFFFF] border-solid border-[#E9EAEB] border rounded-xl shadow-[_0px_1px_2px_0px_rgba(10,13,18,0.05)] w-[720px]"
                    style={{ width: "720px" }}
                  >
                    <div className="flex  justify-center items-center flex-col gap-6 p-[24px]">
                      <div className="flex justify-center items-center flex-col gap-4">
                        <div
                          onClick={handleDivClick}
                          className="flex self-stretch cursor-pointer justify-start items-center flex-col gap-1 py-4 px-[24px] bg-[#FFFFFF] border-solid border-[#E9EAEB] border rounded-xl"
                        >
                          <div className="flex self-stretch justify-start items-center flex-col gap-3">
                            <div
                              className="flex justify-center items-center flex-row p-2.5 bg-[#FFFFFF] border-solid border-[#E9EAEB] border rounded-lg shadow-[_0px_1px_2px_0px_rgba(10,13,18,0.05),inset_0px_-2px_0px_0px_rgba(10,13,18,0.05),inset_0px_0px_0px_1px_rgba(10,13,18,0.18)] w-[40px] h-[40px]"
                              style={{ width: "40px" }}
                            >
                              <svg
                                width="20"
                                height="20"
                                viewBox="0 0 20 20"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <path
                                  d="M6.66669 13.3333L10 10M10 10L13.3334 13.3333M10 10V17.5M16.6667 13.9524C17.6846 13.1117 18.3334 11.8399 18.3334 10.4167C18.3334 7.88536 16.2813 5.83333 13.75 5.83333C13.5679 5.83333 13.3976 5.73833 13.3051 5.58145C12.2184 3.73736 10.212 2.5 7.91669 2.5C4.46491 2.5 1.66669 5.29822 1.66669 8.75C1.66669 10.4718 2.36289 12.0309 3.48914 13.1613"
                                  stroke="#414651"
                                  strokeWidth="1.66667"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            </div>

                            <div className="flex self-stretch justify-start items-center flex-col gap-1">
                              <div className="flex self-stretch justify-center items-start flex-row gap-1">
                                <div className="flex justify-center items-center flex-row gap-1.5">
                                  <span className="text-[#009C97] text-sm  font-semibold">
                                    Click to upload
                                  </span>
                                </div>
                                <span className="text-[#535862] text-sm ">
                                  or drag and drop
                                </span>
                              </div>
                              <p className="self-stretch text-[#535862] text-xs  text-center">
                                SVG, PNG, JPG or GIF (max. 800x400px)
                              </p>
                            </div>
                            <input
                              type="file"
                              ref={fileInputRef}
                              accept="image/png. , image/jpeg,image/gif,image/svg+xml"
                              className="hidden"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/*  */}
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

      <div className="self-stretch bg-[#E9EAEB] h-px"></div>

      <div className="flex gap-10 mt-10">
        <div className="min-w-[200px] max-w-[280px] flex flex-1 justify-start items-start flex-col">
          <div className="flex justify-start items-center flex-row gap-0.5">
            <span className="text-[#414651] text-sm  font-semibold">
              Skills
            </span>
          </div>
          <p className="self-stretch text-[#535862] text-sm ">
            Update your photo and personal details.
          </p>
        </div>

        <div className="border border-gray-300 rounded-lg p-6 min-w-[560px] max-w-[720px] bg-white">
          <form action="" className="w-full mb-5 ">
            <textarea
              rows={6}
              //   placeholder="Enter a description..."
              className=" outline-none resize-none w-full text-gray-700 border border-gray-300 rounded-lg p-2"
            />
          </form>

          <div className="flex self-stretch justify-start items-center flex-col gap-4">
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
            <div className="w-full flex items-center justify-end gap-3">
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

export default CandidateEditSkills;
