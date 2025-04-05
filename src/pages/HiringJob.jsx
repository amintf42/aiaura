import React, { useState } from "react";
import BoldIcon from "../assets/icons/BoldIcon.svg";
import CircleLineIcon from "../assets/icons/circleLineIcon.svg";
import NumberIconLine from "../assets/icons/NumberIcon.svg";
import FlexIcon from "../assets/icons/flexIcon.svg";
import RotateTextIcon from "../assets/icons/rotateTextIcon.svg";
import { useNavigate } from "react-router-dom";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";

import Linkedin from "../assets/Linkedin.png";
import Upwork from "../assets/upwork.png";
import Indeed from "../assets/indeed.png";
function HiringJob() {
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const style = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: 400,
    bgcolor: "background.paper",
    // border: "2px solid #000",
    boxShadow: 24,
    p: 4,
    borderRadius: "16px",
  };
  const navigate = useNavigate();

  return (
    <div className=" w-full inline-flex items-start pb-[8.625rem]  p-0">
      <div className=" w-full flex flex-col items-start ">
        <div className=" flex flex-col items-start gap-8 self-stretch pt-8 pb-12  ">
          <div className="flex flex-col items-start gap-6 self-stretch">
            <div className="container flex flex-col items-start self-stretch pb-[32px] pt-0 px-8">
              <div className="page_header flex flex-col items-start self-stretch">
                <div className="content-10 flex flex-wrap items-start content-start self-stretch">
                  <div className="text_and_supporting_text-2 flex flex-col items-start min-w-[20rem]">
                    <div className=" 24px)] 32px)] self-stretch text-[#181d27] font-semibold l">
                      Create Job
                    </div>
                    <div className="  self-stretch text-[#535862] ">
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
          <div className="flex  w-full items-start gap-6 ">
            <div className=" flex flex-col w-full items-start gap-10 pb-[32px] pt-0 px-8">
              <div className=" flex md:flex-row flex-col w-full items-start gap-6">
                <div className="flex flex-col items-start gap-1">
                  <div className="text_wrapper flex items-center">
                    <div className=" text-[#414651]  font-semibold leading-6">
                      Hiring Preferences
                    </div>
                    <div className=" text-[#009c97] font-semibold ">*</div>
                  </div>
                  <div className=" self-stretch text-[#535862] ">
                    Find the right fit with AI-powered screening!
                  </div>
                </div>

                {/* 
                
                
                */}
                <div className="frame_1597884787 flex flex-col justify-center items-start gap-6">
                  <div className="flex items-center gap-6 self-stretch">
                    <div className="input_field-4 flex flex-col items-start">
                      <div className="input_with_label-5 flex flex-col items-start self-stretch">
                        <div className="label_wrapper-4 flex items-start">
                          <div className="Inter)'] 14px)] 20px)] text-[#414651] font-['var(--Font-family-font-family-body, text-[var(--Font-size-text-sm, font-medium leading-[var(--Line-height-text-sm,">
                            Experience Level
                          </div>
                          <div className="Inter)'] 14px)] 20px)] text-[#009c97] font-['var(--Font-family-font-family-body, text-[var(--Font-size-text-sm, font-medium leading-[var(--Line-height-text-sm,">
                            *
                          </div>
                        </div>
                        <div className="input-5 flex items-start self-stretch rounded-lg border border-[#d5d7da] bg-white">
                          <div className="text-gray-700 content-24 flex items-center py-2 pl-3">
                            <select className="w-full cursor-pointer mr-3 outline-none">
                              <option value="">Choose experience level</option>
                            </select>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="input_field-5 flex flex-col items-start">
                      <div className="input_with_label-6 flex flex-col items-start self-stretch">
                        <div className="label_wrapper-5 flex items-start">
                          <div className="Inter)'] 14px)] 20px)] text-[#414651] font-['var(--Font-family-font-family-body, text-[var(--Font-size-text-sm, font-medium leading-[var(--Line-height-text-sm,">
                            Education Level
                          </div>
                          <div className="Inter)'] 14px)] 20px)] text-[#009c97] font-['var(--Font-family-font-family-body, text-[var(--Font-size-text-sm, font-medium leading-[var(--Line-height-text-sm,">
                            *
                          </div>
                        </div>
                        <div className="input-6 flex items-start self-stretch rounded-lg border border-[#d5d7da] bg-white">
                          <div className="text-gray-700 content-25 flex items-center py-2 pl-3">
                            <select className="w-full cursor-pointer  mr-3 outline-none">
                              <option value="">Choose education level</option>
                            </select>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col  items-start gap-4 self-stretch">
                    <div className="w-full flex flex-col gap-2">
                      <h5 className="text-gray-700  text-[16px] font-semibold">
                        Top 3 Required Skills
                      </h5>
                      <div className="w-full flex items-start gap-4 h-38 p-3 rounded-lg border border-gray-300 text-gray-700 bg-white outline-none resize-none">
                        <div className="border border-gray-300 rounded-lg px-2 gap-2 py-1 flex items-center justify-between">
                          <p className="text-gray-700 text-sm font-normal ">
                            User Experience Design
                          </p>
                          <span className="text-gray-500">&times;</span>
                        </div>
                        <div className="border border-gray-300 rounded-lg px-2 gap-2 py-1 flex items-center justify-between">
                          <p className="text-gray-700 text-sm font-normal ">
                            User Interface Design
                          </p>
                          <span className="text-gray-500">&times;</span>
                        </div>{" "}
                        <div className="border font-normal border-gray-300 rounded-lg px-2 gap-2 py-1 flex items-center justify-between">
                          <p className="text-gray-700 text-sm ">
                            Usability Testing
                          </p>
                          <span className="text-gray-500">&times;</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="actions-1 flex justify-end items-center self-stretch">
                <button
                  onClick={() => navigate("/salary_job")}
                  className=" border  border-gray-300 rounded-lg text-gray-700  cursor-pointer px-4 py-2"
                >
                  Back
                </button>
                <button
                  onClick={handleOpen}
                  className=" rounded-lg text-white bg-[#19bfb7] cursor-pointer px-4 py-2"
                >
                  Publish
                </button>

                <Modal
                  open={open}
                  onClose={handleClose}
                  aria-labelledby="modal-modal-title"
                  aria-describedby="modal-modal-description"
                >
                  <Box sx={style}>
                    <Typography
                      id="modal-modal-title"
                      className="text-gray-700 text-lg font-semibold"
                    >
                      <h3 className="text-gray-700 font-semibold text-[16px]">
                        Publish Job Post
                      </h3>
                    </Typography>
                    <Typography id="modal-modal-description" className="">
                      <p className="text-gray-400 pb-4 text-sm">
                        Choose the preferred platforms where you would like to
                        post the job.
                      </p>
                    </Typography>
                    <Typography variant="div">
                      <div className="flex items-center gap-5 border-t border-gray-300 pt-6 justify-center">
                        <div className="border border-gray-300 p-5 rounded-lg flex flex-col gap-3 cursor-pointer">
                          <img src={Linkedin} />
                          <h5 className="text-gray-700 font-semibold ">
                            LinkedIn
                          </h5>
                        </div>
                        <div className="border border-gray-300 p-5 rounded-lg flex flex-col gap-6 justify-between items-center cursor-pointer">
                          <img src={Indeed} />
                          <h5 className="text-gray-700 font-semibold ">
                            Indeed
                          </h5>
                        </div>
                        <div className="border border-gray-300 p-5 rounded-lg flex flex-col gap-3 cursor-pointer">
                          <img src={Upwork} />
                          <h5 className="text-gray-700 font-semibold ">
                            Upwork
                          </h5>
                        </div>
                      </div>
                    </Typography>
                    <Typography>
                      <div className="flex gap-5 items-center w-full mt-10">
                        <button className="rounded-lg px-4 py-2 border border-gray-300 text-gray-700 w-full cursor-pointer">
                          cancle
                        </button>
                        <button className="text-white bg-[#009C97] rounded-lg px-4 py-2 w-full cursor-pointer">
                          confirm
                        </button>
                      </div>
                    </Typography>
                  </Box>
                </Modal>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HiringJob;
