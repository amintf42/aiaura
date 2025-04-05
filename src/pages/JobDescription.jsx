import React, { useState } from "react";
import BoldIcon from "../assets/icons/BoldIcon.svg";
import CircleLineIcon from "../assets/icons/circleLineIcon.svg";
import NumberIconLine from "../assets/icons/NumberIcon.svg";
import FlexIcon from "../assets/icons/flexIcon.svg";
import RotateTextIcon from "../assets/icons/rotateTextIcon.svg";
import { useNavigate } from "react-router-dom";
function JobDescription() {
  const [responsibilitiesText, setResponsibilitiesText] = useState("");
  const [requirementsText, setRequirementsText] = useState("");
  const [preferredSkillsText, setPreferredSkillsText] = useState("");
  const navigate = useNavigate();

  return (
    <div className=" w-full  pb-[8.625rem] pr-[1.875rem] p-0">
      <div className=" flex flex-col items-start ">
        <div className="main flex flex-col items-start gap-8 self-stretch pt-8 pb-12  ">
          <div className="flex flex-col items-start gap-6 self-stretch">
            <div className="container flex flex-col items-start self-stretch pb-[32px)] pl-[var(--container-padding-desktop,] pr-[var(--container-padding-desktop,] pt-0 px-8">
              <div className="page_header flex flex-col items-start self-stretch">
                <div className="content-10 flex flex-wrap items-start content-start self-stretch">
                  <div className="text_and_supporting_text-2 flex flex-col items-start min-w-[20rem]">
                    <div className=" 24px)] 32px)] self-stretch text-[#181d27] font-['var(--Font-family-font-family-display, text-[var(--Font-size-display-xs, font-semibold leading-[var(--Line-height-display-xs,">
                      Create Job
                    </div>
                    <div className=" 16px)] 24px)] self-stretch text-[#535862] font-['var(--Font-family-font-family-body, text-[var(--Font-size-text-md, leading-[var(--Line-height-text-md,">
                      Here is a complete overview of your jobs.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-center justify-center w-full">
            <div className=" flex justify-center items-start w-full">
              <div className="_step_base flex flex-col items-center w-60">
                <div className="flex flex-col items-center self-stretch">
                  <div className=" self-stretch text-[#009c97] lg:text-base text-sm text-center  font-semibold ">
                    Define your role
                  </div>
                  <div className=" self-stretch text-[#009c97] text-center lg:text-base text-sm ">
                    Name and email
                  </div>
                </div>
                <div className="_step_icon_base flex justify-center items-center w-6 h-6 rounded-full bg-[#f9f5ff]">
                  <svg
                    width={24}
                    height={24}
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M0 12C0 5.37258 5.37258 0 12 0C18.6274 0 24 5.37258 24 12C24 18.6274 18.6274 24 12 24C5.37258 24 0 18.6274 0 12Z"
                      fill="#19BFB7"
                    />
                    <circle cx={12} cy={12} r={4} fill="white" />
                  </svg>
                </div>
              </div>
              {/* <div className="left-[7.5rem] flex absolute justify-center items-start w-[768px] h-0.5 top-[0.6875rem]">
                <div className="flex-shrink-0 w-64 h-0.5 bg-[#e9eaeb]" />
                <div className="flex-shrink-0 w-64 h-0.5 bg-[#e9eaeb]" />
                <div className="flex-shrink-0 w-64 h-0.5 bg-[#e9eaeb]" />
              </div> */}
              <div className="_step_base-1 flex flex-col items-center w-60">
                <div className="flex flex-col items-center self-stretch">
                  <div className=" self-stretch text-[#414651] text-center  font-semibold lg:text-base text-sm ">
                    Job Description
                  </div>
                  <div className=" self-stretch text-[#535862] text-center lg:text-base text-sm ">
                    Website and location
                  </div>
                </div>
                <div className="flex justify-center items-center w-6 h-6 rounded-full bg-neutral-50">
                  <svg
                    width={24}
                    height={24}
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M0.75 12C0.75 5.7868 5.7868 0.75 12 0.75C18.2132 0.75 23.25 5.7868 23.25 12C23.25 18.2132 18.2132 23.25 12 23.25C5.7868 23.25 0.75 18.2132 0.75 12Z"
                      stroke="#E9EAEB"
                      strokeWidth="1.5"
                    />
                    <circle cx={12} cy={12} r={4} fill="#D5D7DA" />
                  </svg>
                </div>
              </div>
              <div className="_step_base-2 flex flex-col items-center w-60">
                <div className="flex flex-col items-center self-stretch">
                  <div className=" self-stretch text-[#414651] text-center  font-semibold lg:text-base text-sm ">
                    Salary &amp; Benefits
                  </div>
                  <div className=" self-stretch text-[#535862] text-center lg:text-base text-sm  ">
                    Start collaborating
                  </div>
                </div>
                <div className="flex justify-center items-center w-6 h-6 rounded-full bg-neutral-50">
                  <svg
                    width={24}
                    height={24}
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M0.75 12C0.75 5.7868 5.7868 0.75 12 0.75C18.2132 0.75 23.25 5.7868 23.25 12C23.25 18.2132 18.2132 23.25 12 23.25C5.7868 23.25 0.75 18.2132 0.75 12Z"
                      stroke="#E9EAEB"
                      strokeWidth="1.5"
                    />
                    <circle cx={12} cy={12} r={4} fill="#D5D7DA" />
                  </svg>
                </div>
              </div>
              <div className="_step_base-3 flex flex-col items-center w-60">
                <div className="flex flex-col items-center self-stretch">
                  <div className=" self-stretch text-[#414651] text-center  font-semibold lg:text-base text-sm">
                    Hiring Preferences
                  </div>
                  <div className=" self-stretch text-[#535862] text-center lg:text-base text-sm ">
                    Automatic sharing
                  </div>
                </div>
                <div className="flex justify-center items-center w-6 h-6 rounded-full bg-neutral-50">
                  <svg
                    width={24}
                    height={24}
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M0.75 12C0.75 5.7868 5.7868 0.75 12 0.75C18.2132 0.75 23.25 5.7868 23.25 12C23.25 18.2132 18.2132 23.25 12 23.25C5.7868 23.25 0.75 18.2132 0.75 12Z"
                      stroke="#E9EAEB"
                      strokeWidth="1.5"
                    />
                    <circle cx={12} cy={12} r={4} fill="#D5D7DA" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* 
          
          
          
          */}
          <div className="flex w-full  items-start gap-6 self-stretch">
            <div className=" flex w-full flex-col items-start gap-6 self-stretch pb-[32px] pt-0 px-8">
              <div className=" flex md:flex-row flex-col items-start gap-6 self-stretch">
                <div className="flex flex-col items-start gap-1 w-[17.5rem] min-w-[12.5rem] max-w-[17.5rem]">
                  <div className="text_wrapper flex items-center">
                    <div className=" text-[#414651] font-['var(--Font-family-font-family-body, font-semibold leading-6">
                      Job Description
                    </div>
                    <div className=" text-[#009c97] font-['var(--Font-family-font-family-body, text-[var(--Font-size-text-sm, font-semibold leading-[var(--Line-height-text-sm,">
                      *
                    </div>
                  </div>
                  <div className=" self-stretch text-[#535862] font-['var(--Font-family-font-family-body, text-[var(--Font-size-text-sm, leading-[var(--Line-height-text-sm,">
                    Save time—AI generates a complete job description for you!
                  </div>
                </div>

                {/* 
                
                
                */}
                <div className="w-full flex flex-col justify-center items-start gap-6">
                  <div className="flex flex-col w-full items-start gap-6 self-stretch">
                    <div className="input_field flex flex-col items-start">
                      <div className="input_with_label-1 flex flex-col items-start self-stretch">
                        <div className="label_wrapper flex items-start">
                          <div className=" text-[#414651] font-['var(--Font-family-font-family-body, text-[var(--Font-size-text-sm, font-medium leading-[var(--Line-height-text-sm,">
                            Responsibilities
                          </div>
                          <div className=" text-[#009c97] font-['var(--Font-family-font-family-body, text-[var(--Font-size-text-sm, font-medium leading-[var(--Line-height-text-sm,">
                            *
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex w-full gap-6 items-center">
                      <div className="input-4 w-56 flex items-start self-stretch rounded-lg border border-[#d5d7da] bg-white">
                        <div className=" text-gray-700 content-23 flex items-center py-2 pl-3">
                          <select className="cursor-pointer w-full  mr-3 outline-none">
                            <option value="Regular">Regular</option>
                          </select>
                        </div>
                      </div>
                      <div className=" flex gap-2 items-center">
                        <span className="cursor-pointer hover:border hover:border-gray-300 hover:rounded-lg">
                          <img src={BoldIcon} />
                        </span>
                        <span className="cursor-pointer  hover:border hover:border-gray-300 hover:rounded-lg">
                          <img src={RotateTextIcon} />
                        </span>
                        <span className="cursor-pointer  hover:border hover:border-gray-300 hover:rounded-lg">
                          <img src={FlexIcon} />
                        </span>
                        <span className="cursor-pointer  hover:border hover:border-gray-300 hover:rounded-lg">
                          <img src={NumberIconLine} />
                        </span>{" "}
                        <span className="cursor-pointer  hover:border hover:border-gray-300 hover:rounded-lg">
                          <img src={CircleLineIcon} />
                        </span>
                      </div>
                    </div>
                    <div className="w-full flex flex-col gap-2">
                      <textarea
                        value={responsibilitiesText}
                        onChange={(e) =>
                          setResponsibilitiesText(e.target.value)
                        }
                        className="w-full h-38 p-3 rounded-lg border border-gray-300 text-gray-700 bg-white outline-none resize-none"
                      />

                      <p className="text-gray-400 text-sm">
                        <span>{responsibilitiesText.length}</span> characters
                        left
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col  items-start gap-6 self-stretch">
                    <div className="input_field flex flex-col items-start">
                      <div className="input_with_label-1 flex flex-col items-start self-stretch">
                        <div className="label_wrapper flex items-start">
                          <div className=" text-[#414651] font-['var(--Font-family-font-family-body, text-[var(--Font-size-text-sm, font-medium leading-[var(--Line-height-text-sm,">
                            Requirements
                          </div>
                          <div className=" text-[#009c97] font-['var(--Font-family-font-family-body, text-[var(--Font-size-text-sm, font-medium leading-[var(--Line-height-text-sm,">
                            *
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex w-full gap-6 items-center">
                      <div className="input-4 w-56 flex items-start self-stretch rounded-lg border border-[#d5d7da] bg-white">
                        <div className=" text-gray-700 content-23 flex items-center py-2 pl-3">
                          <select className="cursor-pointer w-full  mr-3 outline-none">
                            <option value="Regular">Regular</option>
                          </select>
                        </div>
                      </div>
                      <div className=" flex gap-2 items-center">
                        <span className="cursor-pointer hover:border hover:border-gray-300 hover:rounded-lg">
                          <img src={BoldIcon} />
                        </span>
                        <span className="cursor-pointer  hover:border hover:border-gray-300 hover:rounded-lg">
                          <img src={RotateTextIcon} />
                        </span>
                        <span className="cursor-pointer  hover:border hover:border-gray-300 hover:rounded-lg">
                          <img src={FlexIcon} />
                        </span>
                        <span className="cursor-pointer  hover:border hover:border-gray-300 hover:rounded-lg">
                          <img src={NumberIconLine} />
                        </span>{" "}
                        <span className="cursor-pointer  hover:border hover:border-gray-300 hover:rounded-lg">
                          <img src={CircleLineIcon} />
                        </span>
                      </div>
                    </div>
                    <div className="w-full flex flex-col gap-2">
                      <textarea
                        value={requirementsText}
                        onChange={(e) => setRequirementsText(e.target.value)}
                        className="w-full h-38 p-3 rounded-lg border border-gray-300 text-gray-700 bg-white outline-none resize-none"
                      />

                      <p className="text-gray-400 text-sm">
                        <span>{requirementsText.length}</span> characters left
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col  items-start gap-6 self-stretch">
                    <div className="input_field flex flex-col items-start">
                      <div className="input_with_label-1 flex flex-col items-start self-stretch">
                        <div className="label_wrapper flex items-start">
                          <div className=" text-[#414651] font-['var(--Font-family-font-family-body, text-[var(--Font-size-text-sm, font-medium leading-[var(--Line-height-text-sm,">
                            Preferred Skills
                          </div>
                          <div className=" text-[#009c97] font-['var(--Font-family-font-family-body, text-[var(--Font-size-text-sm, font-medium leading-[var(--Line-height-text-sm,">
                            *
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex w-full gap-6 items-center">
                      <div className="input-4 w-56 flex items-start self-stretch rounded-lg border border-[#d5d7da] bg-white">
                        <div className=" text-gray-700 content-23 flex items-center py-2 pl-3">
                          <select className="cursor-pointer w-full  mr-3 outline-none">
                            <option value="Regular">Regular</option>
                          </select>
                        </div>
                      </div>
                      <div className=" flex gap-2 items-center">
                        <span className="cursor-pointer hover:border hover:border-gray-300 hover:rounded-lg">
                          <img src={BoldIcon} />
                        </span>
                        <span className="cursor-pointer  hover:border hover:border-gray-300 hover:rounded-lg">
                          <img src={RotateTextIcon} />
                        </span>
                        <span className="cursor-pointer  hover:border hover:border-gray-300 hover:rounded-lg">
                          <img src={FlexIcon} />
                        </span>
                        <span className="cursor-pointer  hover:border hover:border-gray-300 hover:rounded-lg">
                          <img src={NumberIconLine} />
                        </span>{" "}
                        <span className="cursor-pointer  hover:border hover:border-gray-300 hover:rounded-lg">
                          <img src={CircleLineIcon} />
                        </span>
                      </div>
                    </div>
                    <div className="w-full flex flex-col gap-2">
                      <textarea
                        value={preferredSkillsText}
                        onChange={(e) => setPreferredSkillsText(e.target.value)}
                        className="w-full h-38 p-3 rounded-lg border border-gray-300 text-gray-700 bg-white outline-none resize-none"
                      />

                      <p className="text-gray-400 text-sm">
                        <span>{preferredSkillsText.length}</span> characters
                        left
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="actions-1 flex justify-end items-center self-stretch">
                <button className=" border  border-gray-300 rounded-lg text-gray-700  cursor-pointer px-4 py-2">
                  Cancle
                </button>
                <button
                  onClick={() => navigate("/salary_job")}
                  className=" rounded-lg text-white bg-[#19bfb7] cursor-pointer px-4 py-2"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default JobDescription;
