import React from "react";
import "./css/create_job.css";
import { useNavigate } from "react-router-dom";
const CreateJob = () => {
  const navigate = useNavigate();

  return (
    <div className=" w-full items-start pb-[8.625rem] lg:pr-[1.875rem] p-0">
      <div className="main_wrap 8px)] flex flex-col items-start pt-[var(--spacing-md,">
        <div className="main flex flex-col items-start gap-8 self-stretch pt-8 pb-12  ">
          <div className="flex flex-col items-start gap-6 self-stretch">
            <div className="container flex flex-col items-start self-stretch pb-[32px)] pl-[var(--container-padding-desktop,] pr-[var(--container-padding-desktop,] pt-0 px-8">
              <div className="page_header flex flex-col items-start ">
                <div className=" flex flex-wrap items-start content-start ">
                  <div className="text_and_supporting_text-2 flex flex-col items-start min-w-[20rem]">
                    <div className="self-stretch text-[#181d27]  font-semibold ">
                      Create Job
                    </div>
                    <div className="Inter)'] 16px)] 24px)] self-stretch text-[#535862] font-['var(--Font-family-font-family-body, text-[var(--Font-size-text-md, leading-[var(--Line-height-text-md,">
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
          <div className="flex  items-start gap-6 w-full">
            <div className="flex flex-col items-start gap-10 pb-[32px)] pt-0 px-8 w-full">
              <div className=" flex lg:flex-row flex-col items-start lg:gap-6 gap-10 w-full ">
                <div className="flex flex-col items-start gap-1 lg:w-[17.5rem] lg:min-w-[12.5rem] lg:max-w-[17.5rem]">
                  <div className="text_wrapper flex items-center">
                    <div className=" text-[#414651]  font-semibold leading-6">
                      Define the Role
                    </div>
                    <div className=" text-[#009c97]  text-[var(--Font-size-text-sm, font-semibold ">
                      *
                    </div>
                  </div>
                  <div className=" self-stretch text-[#535862]  text-[var(--Font-size-text-sm, ">
                    Tell us what you're hiring for, and we’ll take care of the
                    details!
                  </div>
                </div>
                <div className="w-full flex flex-col justify-center items-start gap-6">
                  <div className="flex items-center gap-6 self-stretch">
                    <div className="input_field flex flex-col items-start">
                      <div className="input_with_label-1 flex flex-col items-start self-stretch">
                        <div className="label_wrapper flex items-start">
                          <div className=" text-[#414651]  text-[var(--Font-size-text-sm, font-medium ">
                            Job Title
                          </div>
                          <div className=" text-[#009c97]  text-[var(--Font-size-text-sm, font-medium ">
                            *
                          </div>
                        </div>
                        <div className="input-1 flex items-center self-stretch pt-[var(--spacing-md,] pb-[var(--spacing-lg,] pl-[12px)] pr-[8px)] py-2 px-3 rounded-lg border border-[#d5d7da] bg-white text-gray-700">
                          {/* <div className="content-20 flex items-center text-21 Inter)'] 16px)] 24px)] overflow-hidden text-[#717680]  text-[var(--Font-size-text-md, leading-[var(--Line-height-text-md,">
                          Enter your job title
                        </div> */}
                          <input
                            type="text"
                            placeholder="Enter your job title"
                            className="textt-gray-700 w-full outline-none"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="input_field-1 flex flex-col items-start">
                      <div className="input_with_label-2 flex flex-col items-start self-stretch">
                        <div className="label_wrapper-1 flex items-start">
                          <div className=" text-[#414651]  font-medium ">
                            Department
                          </div>
                          <div className=" text-[#009c97]  font-medium ">*</div>
                        </div>
                        <div className="input-2 flex items-start self-stretch rounded-lg border border-[#d5d7da] bg-white">
                          <div className="text-gray-700 content-21 flex items-center py-2 px-3">
                            <select
                              name=""
                              id=""
                              className="w-full  mr-3 outline-none"
                            >
                              <option value="">Choose a department</option>
                            </select>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-6 self-stretch">
                    <div className="input_field-2 flex flex-col items-start">
                      <div className="input_with_label-3 flex flex-col items-start self-stretch">
                        <div className="label_wrapper-2 flex items-start">
                          <div className=" text-[#414651]  font-medium ">
                            Location
                          </div>
                          <div className=" text-[#009c97]  font-medium ">*</div>
                        </div>
                        <div className="text-gray-700 input-3 flex items-center self-stretch pt-[var(--spacing-md,] pb-[var(--spacing-lg,] pl-[12px)] pr-[8px)] py-2 px-3 rounded-lg border border-[#d5d7da] bg-white">
                          <input
                            type="text"
                            placeholder="Enter your job location"
                            className="textt-gray-700 w-full outline-none"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="input_field-3 flex flex-col items-start">
                      <div className="input_with_label-4 flex flex-col items-start self-stretch">
                        <div className="label_wrapper-3 flex items-start">
                          <div className=" text-[#414651]  font-medium ">
                            Experience Level
                          </div>
                          <div className=" text-[#009c97]  font-medium ">*</div>
                        </div>
                        <div className="input-4 flex items-start self-stretch rounded-lg border border-[#d5d7da] bg-white">
                          <div className="text-gray-700 content-23 flex items-center py-2 pl-3">
                            <select className="w-full  mr-3 outline-none">
                              <option value="">
                                Choose an experience level
                              </option>
                            </select>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-6 self-stretch">
                    <div className="input_field-4 flex flex-col items-start">
                      <div className="input_with_label-5 flex flex-col items-start self-stretch">
                        <div className="label_wrapper-4 flex items-start">
                          <div className=" text-[#414651]  font-medium ">
                            Employment Type
                          </div>
                          <div className=" text-[#009c97]  font-medium ">*</div>
                        </div>
                        <div className="input-5 flex items-start self-stretch rounded-lg border border-[#d5d7da] bg-white">
                          <div className="text-gray-700 content-24 flex items-center py-2 pl-3">
                            <select className="w-full  mr-3 outline-none">
                              <option value="">Choose employment type</option>
                            </select>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="input_field-5 flex flex-col items-start">
                      <div className="input_with_label-6 flex flex-col items-start self-stretch">
                        <div className="label_wrapper-5 flex items-start">
                          <div className=" text-[#414651]  font-medium ">
                            Job Status
                          </div>
                          <div className=" text-[#009c97]  font-medium ">*</div>
                        </div>
                        <div className="input-6 flex items-start self-stretch rounded-lg border border-[#d5d7da] bg-white">
                          <div className="text-gray-700 content-25 flex items-center py-2 pl-3">
                            <select className="w-full  mr-3 outline-none">
                              <option value="">Choose job status</option>
                            </select>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="actions-1 flex justify-end items-center self-stretch">
                <button className=" border  border-gray-300 rounded-lg text-gray-700  cursor-pointer px-4 py-2">
                  Cancle
                </button>
                <button
                  onClick={() => navigate("/job_description")}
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
};

export default CreateJob;
