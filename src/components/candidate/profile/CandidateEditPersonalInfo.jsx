import React, { useRef } from "react";
import Avatar2 from "../../../assets/Avatar7.png";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { IoLogoLinkedin } from "react-icons/io5";

function CandidateEditPersonalInfo() {
  const fileInputRef = useRef(null);
  const handleDivClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  return (
    <div className="flex self-stretch justify-start items-start flex-col gap-8 pt-4">
      <div className="flex self-stretch justify-start items-start flex-col gap-6">
        <div className="flex self-stretch justify-start items-start flex-col gap-5">
          <div className="flex flex-wrap self-stretch justify-start items-start flex-row gap-y-4 gap-x-8">
            <div className="min-w-[200px] max-w-[280px] flex flex-1 justify-start items-start flex-col">
              <div className="flex justify-start items-center flex-row gap-0.5">
                <span className="text-[#414651] text-sm  font-semibold">
                  Personal info
                </span>
              </div>
              <p className="self-stretch text-[#535862] text-sm ">
                Update your photo and personal details.
              </p>
            </div>
            <div className="min-w-[360px] max-w-[720px] flex flex-1 justify-start items-start flex-col bg-[#FFFFFF] border-solid border-[#E9EAEB] border rounded-xl shadow-[_0px_1px_2px_0px_rgba(10,13,18,0.05)]">
              <div className="flex self-stretch justify-start items-start flex-col gap-6 p-[24px]">
                <div className="flex self-stretch justify-start items-start flex-row gap-6">
                  <div className="flex flex-1 justify-start items-start flex-col gap-1.5">
                    <div className="flex self-stretch justify-start items-start flex-col gap-1.5">
                      <div className="flex justify-start items-start flex-row gap-0.5">
                        <span className="text-[#414651] text-sm  font-medium">
                          First name
                        </span>
                        <span className="text-[#009C97] text-sm  font-medium">
                          *
                        </span>
                      </div>
                      <div className="flex self-stretch justify-start items-center flex-row gap-2 py-2.5 px-3.5 bg-[#FFFFFF] border-solid border-[#D5D7DA] border rounded-lg shadow-[_0px_1px_2px_0px_rgba(10,13,18,0.05)]">
                        <div className="flex flex-1 justify-start items-center flex-row gap-2">
                          {/* <p className="flex-1 text-[#181D27] ">
                                      Olivia
                                    </p> */}
                          <input
                            type="text"
                            placeholder="First name.."
                            className=" outline-none w-full text-gray-600"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-1 justify-start items-start flex-col gap-1.5">
                    <div className="flex self-stretch justify-start items-start flex-col gap-1.5">
                      <div className="flex justify-start items-start flex-row gap-0.5">
                        <span className="text-[#414651] text-sm  font-medium">
                          Last name
                        </span>
                        <span className="text-[#009C97] text-sm  font-medium">
                          *
                        </span>
                      </div>
                      <div className="flex self-stretch justify-start items-center flex-row gap-2 py-2.5 px-3.5 bg-[#FFFFFF] border-solid border-[#D5D7DA] border rounded-lg shadow-[_0px_1px_2px_0px_rgba(10,13,18,0.05)]">
                        <div className="flex flex-1 justify-start items-center flex-row gap-2">
                          <input
                            type="text"
                            placeholder="Last name.."
                            className=" outline-none w-full text-gray-600"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex self-stretch justify-start items-start flex-col gap-1.5">
                  <div className="flex self-stretch justify-start items-start flex-col gap-1.5">
                    <div className="flex justify-start items-start flex-row gap-0.5">
                      <span className="text-[#414651] text-sm  font-medium">
                        Phone Number
                      </span>
                      <span className="text-[#009C97] text-sm  font-medium">
                        *
                      </span>
                    </div>
                    <div className="flex self-stretch justify-start items-start flex-row bg-[#FFFFFF] border-solid border-[#D5D7DA] border rounded-lg shadow-[_0px_1px_2px_0px_rgba(10,13,18,0.05)]">
                      <div className="flex self-stretch justify-start items-center text-gray-700 gap-1 py-2.5 pl-3.5">
                        <select>
                          <option value="Us" className="text-gray-600">
                            Us
                          </option>
                        </select>
                      </div>
                      <div className="flex flex-1 justify-start items-center flex-row gap-2 py-2.5 pr-3.5 pl-3">
                        <input
                          type="number"
                          placeholder="  (555) 000-0000"
                          className="text-gray-700 w-full outline-none"
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex self-stretch justify-start items-start flex-row gap-5">
                  <div className="flex justify-center items-center flex-row rounded-full ">
                    <img src={Avatar2} alt="" />
                  </div>
                  <div className="flex flex-1 justify-start items-start flex-col gap-4">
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
              <div className="flex self-stretch justify-start items-center flex-col gap-4 pb-4 border-t border-gray-200 pt-4">
                <div className="flex self-stretch justify-end items-center flex-row gap-4 px-[24px]">
                  <div className="flex flex-1 justify-end items-center flex-row gap-3">
                    <div className="flex justify-center items-center flex-row gap-1 py-2.5 px-3.5 border border-gray-300 rounded-lg  cursor-pointer">
                      <div className="flex justify-center items-center flex-row px-0.5">
                        <span className="text-[#414651] text-sm  font-semibold">
                          Cancel
                        </span>
                      </div>
                    </div>
                    <div className="flex justify-center items-center flex-row gap-1 py-2.5 px-3.5 bg-[#009C97] border-solid border-[undefined] border-2 rounded-lg cursor-pointer">
                      <div className="flex justify-center items-center flex-row px-0.5">
                        <span className="text-[#FFFFFF] text-sm  font-semibold">
                          Save changes
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="self-stretch bg-[#E9EAEB] h-px"></div>

          <div className="flex sm:flex-row flex-col gap-8 justify-start items-start ">
            <div className="min-w-[200px] max-w-[320px] flex flex-1 justify-start items-start flex-col">
              <div className="flex justify-start items-center flex-row gap-0.5">
                <span className="text-[#414651] text-sm  font-semibold">
                  Resume
                </span>
              </div>
              <p className="self-stretch text-[#535862] text-sm ">
                Update your photo and personal details.
              </p>
            </div>
            <div
              className=" min-w-[320px] max-w-[720px] flex justify-center items-center flex-col bg-[#FFFFFF] border-solid border-[#E9EAEB] border rounded-xl shadow-[_0px_1px_2px_0px_rgba(10,13,18,0.05)]"
              // style={{ width: "720px" }}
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
              <div className="flex self-stretch justify-start items-center flex-col gap-4 pb-4 border-t border-gray-200 pt-4">
                <div className="flex self-stretch justify-end items-center flex-row gap-4 px-[24px]">
                  <div className="flex flex-1 justify-end items-center flex-row gap-3">
                    <div className="flex justify-center items-center flex-row gap-1 py-2.5 px-3.5  border border-gray-300 rounded-lg cursor-pointer ">
                      <div className="flex justify-center items-center flex-row px-0.5">
                        <span className="text-[#414651] text-sm  font-semibold">
                          Cancel
                        </span>
                      </div>
                    </div>
                    <div className="flex justify-center items-center flex-row gap-1 py-2.5 px-3.5 bg-[#009C97] rounded-lg cursor-pointer ">
                      <div className="flex justify-center items-center flex-row px-0.5">
                        <span className="text-[#FFFFFF] text-sm  font-semibold">
                          Save changes
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="self-stretch bg-[#E9EAEB] h-px"></div>
          <div className="flex sm:flex-row flex-col gap-8 justify-start items-start w-full ">
            <div className="min-w-[200px] max-w-[280px] flex flex-1 justify-start items-start flex-col">
              <div className="flex justify-start items-center flex-row gap-0.5">
                <span className="text-[#414651] text-sm  font-semibold">
                  Socials
                </span>
              </div>
              <p className="self-stretch text-[#535862] text-sm ">
                Supercharge your workflow and connect the tool you use every
                day.
              </p>
            </div>
            <div
              className="flex min-w-[320px] max-w-[720px] justify-start items-start flex-col bg-[#FFFFFF] border-solid border-[#E9EAEB] border rounded-xl shadow-[_0px_1px_2px_0px_rgba(10,13,18,0.05)] "
              //   style={{ width: "720px" }}
            >
              <div className="w-full p-6 flex flex-col gap-6">
                <div className="w-full flex flex-col gap-3 border rounded-lg p-4 border-gray-200">
                  <h3 className="text-[#1275B1] text-lg font-semibold flex items-center gap-1">
                    <span className="text-[#1275B1] text-lg">
                      <IoLogoLinkedin />
                    </span>
                    LinkedIn
                  </h3>
                  <form className="w-full">
                    <input
                      type="text"
                      className="border w-full border-gray-300 p-2 rounded-lg text-gray-700 outline-none"
                      placeholder="www.linkedin.com/oliviarhye"
                    />
                  </form>
                </div>

                <div className="w-full flex flex-col gap-3 border rounded-lg p-4 border-gray-200">
                  <h3 className="text-gray-900 text-lg font-semibold flex items-center gap-1">
                    <span className="text-gra-900 text-lg">
                      <FaGithub />
                    </span>
                    Github
                  </h3>
                  <form className="w-full">
                    <input
                      type="text"
                      className="border w-full border-gray-300 p-2 rounded-lg text-gray-700 outline-none"
                      placeholder="www.github.com/oliviarhye"
                    />
                  </form>
                </div>
              </div>
              <div className="flex self-stretch justify-start items-center flex-col gap-4 pb-4 border-t border-gray-200 pt-4">
                <div className="flex self-stretch justify-end items-center flex-row gap-4 px-[24px]">
                  <div className="flex flex-1 justify-end items-center flex-row gap-3">
                    <div className="flex justify-center items-center flex-row gap-1 py-2.5 px-3.5 rounded-lg border border-gray-300 cursor-pointer">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 20 20"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M10 4.16602V15.8327M4.16669 9.99935H15.8334"
                          stroke="#414651"
                          strokeWidth="1.66667"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <div className="flex justify-center items-center flex-row px-0.5">
                        <span className="text-[#414651] text-sm  font-semibold">
                          Add More
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-1 justify-end items-center flex-row gap-3">
                      <div className="flex justify-center items-center flex-row gap-1 py-2.5 px-3.5 rounded-lg border border-gray-300 cursor-pointer">
                        <div className="flex justify-center items-center flex-row px-0.5">
                          <span className="text-[#414651] text-sm  font-semibold">
                            Cancel
                          </span>
                        </div>
                      </div>
                      <div className="flex justify-center items-center flex-row gap-1 py-2.5 px-3.5 bg-[#009C97] cursor-pointer rounded-lg ">
                        <div className="flex justify-center items-center flex-row px-0.5">
                          <span className="text-[#FFFFFF] text-sm  font-semibold">
                            Save changes
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CandidateEditPersonalInfo;
