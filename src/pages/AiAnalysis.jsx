import { React, useState } from "react";
import {
  CircleChart,
  LineDashedChart,
  BasicColumnChart,
  BasicColumnChartForJob,
} from "../components/ContainerChart";

import ChartMiniGreen from "../assets/ChartMiniGreen.svg";
import ChartMiniRed from "../assets/ChartMiniRed.png";
import ChartMiniOrange from "../assets/ChartMiniOrange.png";

const AiAnalysis = () => {
  const [pipelineData, setPipelineData] = useState([
    { stage: "Applied", count: 1286, percentage: 85 },
    { stage: "Shortlisted", count: 864, percentage: 65 },
    { stage: "Interviews", count: 624, percentage: 45 },
    { stage: "Offer Sent", count: 246, percentage: 25 },
    { stage: "Hired", count: 124, percentage: 15 },
  ]);
  return (
    <div>
      <div className="flex w-full justify-start items-start flex-row ">
        <div className=" flex-1 flex-col gap-6 pt-2 w-full">
          <div className="flex self-stretch justify-start items-start flex-col gap-8 pt-[32px] pb-[48px] ">
            <div className="flex self-stretch justify-start items-start flex-col gap-6">
              <div className="flex self-stretch justify-start items-start flex-col gap-5 px-[32px]">
                <div className="flex self-stretch justify-start items-start flex-col gap-5">
                  <div className="flex flex-wrap self-stretch justify-start items-start flex-row gap-y-5 gap-x-4">
                    <div className="min-w-[320px] flex flex-1 justify-start items-start flex-col gap-1">
                      <p className="self-stretch text-[#181D27] text-2xl  font-semibold">
                        AI Analysis
                      </p>
                      <p className="self-stretch text-[#535862] ">
                        Here is a complete AI overview of your system.
                      </p>
                    </div>
                    <div className="flex justify-start items-center flex-row gap-3">
                      <div className="flex justify-center items-center flex-row gap-1 py-2.5 px-3.5 bg-[#FFFFFF] border-solid border-[#D5D7DA] border rounded-lg shadow-[_0px_1px_2px_0px_rgba(10,13,18,0.05),inset_0px_-2px_0px_0px_rgba(10,13,18,0.05),inset_0px_0px_0px_1px_rgba(10,13,18,0.18)]">
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 20 20"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M6.66663 13.3333L9.99996 10M9.99996 10L13.3333 13.3333M9.99996 10V17.5M16.6666 13.9524C17.6845 13.1117 18.3333 11.8399 18.3333 10.4167C18.3333 7.88536 16.2813 5.83333 13.75 5.83333C13.5679 5.83333 13.3975 5.73833 13.3051 5.58145C12.2183 3.73736 10.212 2.5 7.91663 2.5C4.46485 2.5 1.66663 5.29822 1.66663 8.75C1.66663 10.4718 2.36283 12.0309 3.48908 13.1613"
                            stroke="#414651"
                            strokeWidth="1.66667"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        <div className="flex justify-center items-center flex-row px-0.5">
                          <span className="text-[#414651] text-sm  font-semibold">
                            Import
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex self-stretch justify-start items-start flex-col gap-6">
              <div className="flex self-stretch justify-start items-start flex-col gap-6 px-[32px]">
                <div className="flex flex-wrap self-stretch justify-start items-start flex-row gap-6">
                  <div className="min-w-[320px] flex flex-1 justify-start items-start flex-col bg-[#FDFDFD] border-solid border-[#E9EAEB] border rounded-xl shadow-[_0px_1px_2px_0px_rgba(10,13,18,0.05)]">
                    <div className="flex self-stretch justify-start items-start flex-col gap-0.5">
                      <div className="flex self-stretch justify-start items-center flex-row gap-4 pt-3 pb-2 px-[20px]">
                        <p className="flex-1 text-[#181D27] text-sm  font-semibold">
                          Active Job Openings
                        </p>
                      </div>
                      <div className="flex self-stretch justify-start items-start flex-col gap-5 p-[20px] bg-[#FFFFFF] border-solid border-[#E9EAEB] border rounded-xl shadow-[_0px_1px_2px_0px_rgba(10,13,18,0.05)] relative">
                        <div className="flex flex-wrap self-stretch justify-start items-center flex-row gap-3">
                          <span className="text-[#181D27] text-3xl  font-semibold">
                            2,420
                          </span>
                          <div className="flex justify-start items-center flex-row gap-2">
                            <div className="flex justify-center items-center flex-row gap-1">
                              <svg
                                width="16"
                                height="16"
                                viewBox="0 0 16 16"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <path
                                  d="M14.6667 4.66602L9.42092 9.91177C9.15691 10.1758 9.02491 10.3078 8.87269 10.3572C8.73879 10.4008 8.59456 10.4008 8.46067 10.3572C8.30845 10.3078 8.17644 10.1758 7.91243 9.91177L6.08759 8.08693C5.82358 7.82292 5.69157 7.69091 5.53936 7.64145C5.40546 7.59795 5.26123 7.59795 5.12733 7.64145C4.97511 7.69091 4.84311 7.82292 4.5791 8.08693L1.33334 11.3327M14.6667 4.66602H10M14.6667 4.66602V9.33268"
                                  stroke="#17B26A"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                              <span className="text-[#079455] text-sm  text-center font-medium">
                                40%
                              </span>
                            </div>
                            <span className="text-[#535862] text-sm  font-medium">
                              vs last month
                            </span>
                          </div>
                        </div>
                        {/* <div className="self-stretch h-[56px]">
                          <svg
                            width="316"
                            height="56"
                            viewBox="0 0 316 56"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <mask
                              id="mask0_1330_4978"
                              style={{ maskType: "alpha" }}
                              maskUnits="userSpaceOnUse"
                              x="0"
                              y="0"
                              width="316"
                              height="56"
                            >
                              <rect
                                width="316"
                                height="56"
                                fill="url(#paint0_linear_1330_4978)"
                              />
                            </mask>
                            <g mask="url(#mask0_1330_4978)">
                              <path
                                opacity="0.1"
                                d="M33.8355 45.3366L0.950898 46.9533C0.418343 46.9794 0 47.4188 0 47.952V55.5C0 56.0523 0.447707 56.5 0.999991 56.5H315C315.552 56.5 316 56.0523 316 55.5V10C316 9.44772 315.552 9 315 9H304.802C304.744 9 304.685 8.99487 304.628 8.98466L271.075 3.03858C270.931 3.01317 270.784 3.01939 270.643 3.0568L237.083 11.9779C237.028 11.9926 236.971 12.0025 236.914 12.0076L203.215 14.9936C203.167 14.9979 203.119 15.0055 203.073 15.0165L169.443 22.9628C169.339 22.9875 169.231 22.9952 169.125 22.9857L135.546 20.0104C135.468 20.0035 135.389 20.0058 135.312 20.0172L101.706 24.9801C101.617 24.9933 101.53 25.0185 101.447 25.0551L67.8342 39.9469C67.7546 39.9821 67.6707 40.0069 67.5847 40.0204L33.8355 45.3366Z"
                                fill="#009C97"
                              />
                            </g>
                            <defs>
                              <linearGradient
                                id="paint0_linear_1330_4978"
                                x1="158"
                                y1="0"
                                x2="158"
                                y2="56"
                                gradientUnits="userSpaceOnUse"
                              >
                                <stop />
                                <stop offset="1" stopOpacity="0" />
                              </linearGradient>
                            </defs>
                          </svg>
                          <svg
                            width="318"
                            height="46"
                            viewBox="0 0 318 46"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M1 45L34.8355 43.3366L68.5847 38.0204C68.6707 38.0069 68.7546 37.9821 68.8342 37.9469L102.447 23.0551C102.53 23.0185 102.617 22.9933 102.706 22.9801L136.312 18.0172C136.389 18.0058 136.468 18.0035 136.546 18.0104L170.125 20.9857C170.231 20.9952 170.339 20.9875 170.443 20.9628L204.073 13.0165C204.119 13.0055 204.167 12.9979 204.215 12.9936L237.914 10.0076C237.971 10.0025 238.028 9.99261 238.083 9.97792L271.643 1.0568C271.784 1.01939 271.931 1.01317 272.075 1.03858L305.628 6.98466C305.685 6.99487 305.744 7 305.802 7H317"
                              stroke="#009C97"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </div> */}
                        <div>
                          <img src={ChartMiniGreen} alt="" />
                        </div>
                        <div
                          className="flex justify-start items-start flex-col absolute"
                          style={{
                            right: "20px",
                            width: "20px",
                            top: "20px",
                            height: "20px",
                          }}
                        >
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 20 20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M10 10.834C10.4603 10.834 10.8334 10.4609 10.8334 10.0007C10.8334 9.54041 10.4603 9.16732 10 9.16732C9.53978 9.16732 9.16669 9.54041 9.16669 10.0007C9.16669 10.4609 9.53978 10.834 10 10.834Z"
                              stroke="#A4A7AE"
                              strokeWidth="1.66667"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <path
                              d="M10 5.00065C10.4603 5.00065 10.8334 4.62755 10.8334 4.16732C10.8334 3.70708 10.4603 3.33398 10 3.33398C9.53978 3.33398 9.16669 3.70708 9.16669 4.16732C9.16669 4.62755 9.53978 5.00065 10 5.00065Z"
                              stroke="#A4A7AE"
                              strokeWidth="1.66667"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <path
                              d="M10 16.6673C10.4603 16.6673 10.8334 16.2942 10.8334 15.834C10.8334 15.3737 10.4603 15.0007 10 15.0007C9.53978 15.0007 9.16669 15.3737 9.16669 15.834C9.16669 16.2942 9.53978 16.6673 10 16.6673Z"
                              stroke="#A4A7AE"
                              strokeWidth="1.66667"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="min-w-[320px] flex flex-1 justify-start items-start flex-col bg-[#FDFDFD] border-solid border-[#E9EAEB] border rounded-xl shadow-[_0px_1px_2px_0px_rgba(10,13,18,0.05)]">
                    <div className="flex self-stretch justify-start items-start flex-col gap-0.5">
                      <div className="flex self-stretch justify-start items-center flex-row gap-4 pt-3 pb-2 px-[20px]">
                        <p className="flex-1 text-[#181D27] text-sm  font-semibold">
                          Total Applicants
                        </p>
                      </div>
                      <div className="flex self-stretch justify-start items-start flex-col gap-5 p-[20px] bg-[#FFFFFF] border-solid border-[#E9EAEB] border rounded-xl shadow-[_0px_1px_2px_0px_rgba(10,13,18,0.05)] relative">
                        <div className="flex flex-wrap self-stretch justify-start items-center flex-row gap-3">
                          <span className="text-[#181D27] text-3xl  font-semibold">
                            1,210
                          </span>
                          <div className="flex justify-start items-center flex-row gap-2">
                            <div className="flex justify-center items-center flex-row gap-1">
                              <svg
                                width="16"
                                height="16"
                                viewBox="0 0 16 16"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <path
                                  d="M14.6666 11.3327L9.42089 6.08693C9.15688 5.82292 9.02488 5.69091 8.87266 5.64145C8.73876 5.59795 8.59453 5.59795 8.46064 5.64145C8.30842 5.69091 8.17641 5.82292 7.9124 6.08693L6.08756 7.91177C5.82355 8.17578 5.69154 8.30779 5.53932 8.35724C5.40543 8.40075 5.2612 8.40075 5.1273 8.35724C4.97508 8.30779 4.84308 8.17578 4.57907 7.91177L1.33331 4.66602M14.6666 11.3327H9.99998M14.6666 11.3327V6.66602"
                                  stroke="#F04438"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                              <span className="text-[#D92D20] text-sm  text-center font-medium">
                                10%
                              </span>
                            </div>
                            <span className="text-[#535862] text-sm  font-medium">
                              vs last month
                            </span>
                          </div>
                        </div>
                        {/* <div className="self-stretch h-[56px]">
                          <svg
                            width="316"
                            height="56"
                            viewBox="0 0 316 56"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <mask
                              id="mask0_1330_7114"
                              style={{ maskType: "alpha" }}
                              maskUnits="userSpaceOnUse"
                              x="0"
                              y="0"
                              width="316"
                              height="56"
                            >
                              <rect
                                width="316"
                                height="56"
                                fill="url(#paint0_linear_1330_7114)"
                              />
                            </mask>
                            <g mask="url(#mask0_1330_7114)">
                              <path
                                opacity="0.1"
                                d="M282.165 45.3366L315.049 46.9533C315.582 46.9794 316 47.4188 316 47.952V55.5C316 56.0523 315.552 56.5 315 56.5H1C0.447715 56.5 0 56.0523 0 55.5V10C0 9.44772 0.447716 9 1 9H11.1978C11.2563 9 11.3147 8.99487 11.3723 8.98466L44.9251 3.03858C45.0686 3.01317 45.2158 3.01939 45.3565 3.0568L78.917 11.9779C78.9722 11.9926 79.0286 12.0025 79.0856 12.0076L112.785 14.9936C112.833 14.9979 112.881 15.0055 112.927 15.0165L146.557 22.9628C146.661 22.9875 146.769 22.9952 146.875 22.9857L180.454 20.0104C180.532 20.0035 180.611 20.0058 180.688 20.0172L214.294 24.9801C214.383 24.9933 214.47 25.0185 214.553 25.0551L248.166 39.9469C248.245 39.9821 248.329 40.0069 248.415 40.0204L282.165 45.3366Z"
                                fill="#F04438"
                              />
                            </g>
                            <defs>
                              <linearGradient
                                id="paint0_linear_1330_7114"
                                x1="158"
                                y1="0"
                                x2="158"
                                y2="56"
                                gradientUnits="userSpaceOnUse"
                              >
                                <stop />
                                <stop offset="1" stopOpacity="0" />
                              </linearGradient>
                            </defs>
                          </svg>
                          <svg
                            width="318"
                            height="46"
                            viewBox="0 0 318 46"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M317 45L283.165 43.3366L249.415 38.0204C249.329 38.0069 249.245 37.9821 249.166 37.9469L215.553 23.0551C215.47 23.0185 215.383 22.9933 215.294 22.9801L181.688 18.0172C181.611 18.0058 181.532 18.0035 181.454 18.0104L147.875 20.9857C147.769 20.9952 147.661 20.9875 147.557 20.9628L113.927 13.0165C113.881 13.0055 113.833 12.9979 113.785 12.9936L80.0856 10.0076C80.0286 10.0025 79.9722 9.99261 79.917 9.97792L46.3565 1.0568C46.2158 1.01939 46.0686 1.01317 45.9251 1.03858L12.3723 6.98466C12.3147 6.99487 12.2563 7 12.1978 7H1"
                              stroke="#F04438"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </div> */}
                        <img src={ChartMiniRed} alt="" />
                        <div
                          className="flex justify-start items-start flex-col absolute"
                          style={{
                            right: "20px",
                            width: "20px",
                            top: "20px",
                            height: "20px",
                          }}
                        >
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 20 20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M10 10.834C10.4603 10.834 10.8334 10.4609 10.8334 10.0007C10.8334 9.54041 10.4603 9.16732 10 9.16732C9.53978 9.16732 9.16669 9.54041 9.16669 10.0007C9.16669 10.4609 9.53978 10.834 10 10.834Z"
                              stroke="#A4A7AE"
                              strokeWidth="1.66667"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <path
                              d="M10 5.00065C10.4603 5.00065 10.8334 4.62755 10.8334 4.16732C10.8334 3.70708 10.4603 3.33398 10 3.33398C9.53978 3.33398 9.16669 3.70708 9.16669 4.16732C9.16669 4.62755 9.53978 5.00065 10 5.00065Z"
                              stroke="#A4A7AE"
                              strokeWidth="1.66667"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <path
                              d="M10 16.6673C10.4603 16.6673 10.8334 16.2942 10.8334 15.834C10.8334 15.3737 10.4603 15.0007 10 15.0007C9.53978 15.0007 9.16669 15.3737 9.16669 15.834C9.16669 16.2942 9.53978 16.6673 10 16.6673Z"
                              stroke="#A4A7AE"
                              strokeWidth="1.66667"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="min-w-[320px] flex flex-1 justify-start items-start flex-col bg-[#FDFDFD] border-solid border-[#E9EAEB] border rounded-xl shadow-[_0px_1px_2px_0px_rgba(10,13,18,0.05)]">
                    <div className="flex self-stretch justify-start items-start flex-col gap-0.5">
                      <div className="flex self-stretch justify-start items-center flex-row gap-4 pt-3 pb-2 px-[20px]">
                        <p className="flex-1 text-[#181D27] text-sm  font-semibold">
                          Avg. time to hire
                        </p>
                      </div>
                      <div className="flex self-stretch justify-start items-start flex-col gap-5 p-[20px] bg-[#FFFFFF] border-solid border-[#E9EAEB] border rounded-xl shadow-[_0px_1px_2px_0px_rgba(10,13,18,0.05)] relative">
                        <div className="flex flex-wrap self-stretch justify-start items-center flex-row gap-3">
                          <span className="text-[#181D27] text-3xl  font-semibold">
                            2 Weeks
                          </span>
                          <div className="flex justify-start items-center flex-row gap-2">
                            <div className="flex justify-center items-center flex-row gap-1">
                              <svg
                                width="16"
                                height="16"
                                viewBox="0 0 16 16"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <path
                                  d="M14.6667 4.66602L9.42095 9.91177C9.15694 10.1758 9.02494 10.3078 8.87272 10.3572C8.73882 10.4008 8.59459 10.4008 8.4607 10.3572C8.30848 10.3078 8.17647 10.1758 7.91246 9.91177L6.08762 8.08693C5.82361 7.82292 5.6916 7.69091 5.53939 7.64145C5.40549 7.59795 5.26126 7.59795 5.12736 7.64145C4.97514 7.69091 4.84314 7.82292 4.57913 8.08693L1.33337 11.3327M14.6667 4.66602H10M14.6667 4.66602V9.33268"
                                  stroke="#17B26A"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                              <span className="text-[#079455] text-sm  text-center font-medium">
                                20%
                              </span>
                            </div>
                            <span className="text-[#535862] text-sm  font-medium">
                              vs last month
                            </span>
                          </div>
                        </div>
                        {/* <div className="self-stretch h-[56px]">
                          <svg
                            width="316"
                            height="56"
                            viewBox="0 0 316 56"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <mask
                              id="mask0_1330_12340"
                              style={{ maskType: "alpha" }}
                              maskUnits="userSpaceOnUse"
                              x="0"
                              y="0"
                              width="316"
                              height="56"
                            >
                              <rect
                                width="316"
                                height="56"
                                fill="url(#paint0_linear_1330_12340)"
                              />
                            </mask>
                            <g mask="url(#mask0_1330_12340)">
                              <path
                                opacity="0.1"
                                d="M305.441 7.6438L315.663 16.7016C315.877 16.8914 316 17.1638 316 17.45V55C316 55.5523 315.552 56 315 56H2.09058C1.25034 56 0.784711 55.0266 1.31204 54.3724L10.8039 42.5976C11.0881 42.2451 11.5736 42.1275 11.9876 42.3109L22.2496 46.8574C22.4579 46.9497 22.6914 46.9681 22.9116 46.9096L33.8571 44L44.9375 40.0728C45.0728 40.0248 45.2169 40.0066 45.3599 40.0192L55.9447 40.9571C56.2502 40.9842 56.5513 40.8696 56.7614 40.6461L67.0169 29.7416C67.4 29.3342 68.0428 29.3202 68.4433 29.7106L78.4772 39.4904C78.7887 39.794 79.2606 39.8615 79.6446 39.6573L89.9813 34.1618C90.1785 34.057 90.4052 34.0212 90.6252 34.0602L101.127 35.9212C101.409 35.9713 101.7 35.8974 101.925 35.7183L112.053 27.6413C112.493 27.2901 113.137 27.3718 113.476 27.8219L123.558 41.2233C123.884 41.6558 124.494 41.7509 124.936 41.4379L134.749 34.4818C135.143 34.2027 135.68 34.2446 136.025 34.5815L145.619 43.9324C146.135 44.4358 146.999 44.2435 147.253 43.5683L157.655 15.9182C157.846 15.4082 158.411 15.1457 158.925 15.3277L168.647 18.7736C169.033 18.9103 169.463 18.7981 169.733 18.4904L180.13 6.63692C180.397 6.33209 180.822 6.21889 181.205 6.35032L191.306 9.81113C191.647 9.92786 192.024 9.8524 192.293 9.61358L202.549 0.52634C202.897 0.218088 203.411 0.190175 203.79 0.458972L214.246 7.8703C214.366 7.95571 214.504 8.01337 214.649 8.03914L225.46 9.95493C225.627 9.98449 225.798 9.97119 225.959 9.91628L236.635 6.25829C236.87 6.17772 237.126 6.18762 237.355 6.28605L247.89 10.8292C248.142 10.9382 248.429 10.9382 248.682 10.8292L258.786 6.47159C259.238 6.27667 259.765 6.43965 260.028 6.8558L270.294 23.1083C270.6 23.5929 271.25 23.7215 271.718 23.39L281.761 16.271C282.003 16.0993 282.309 16.0441 282.596 16.1204L292.852 18.8467C293.207 18.9411 293.586 18.8331 293.837 18.5654L304.049 7.70716C304.42 7.31326 305.036 7.28519 305.441 7.6438Z"
                                fill="#6960EC"
                              />
                            </g>
                            <defs>
                              <linearGradient
                                id="paint0_linear_1330_12340"
                                x1="158"
                                y1="0"
                                x2="158"
                                y2="56"
                                gradientUnits="userSpaceOnUse"
                              >
                                <stop />
                                <stop offset="1" stopOpacity="0" />
                              </linearGradient>
                            </defs>
                          </svg>
                          <svg
                            width="318"
                            height="58"
                            viewBox="0 0 318 58"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M317 18L306.441 8.6438C306.036 8.28519 305.42 8.31326 305.049 8.70716L294.837 19.5654C294.586 19.8331 294.207 19.9411 293.852 19.8467L283.596 17.1204C283.309 17.0441 283.003 17.0993 282.761 17.271L272.718 24.39C272.25 24.7215 271.6 24.5929 271.294 24.1083L261.028 7.8558C260.765 7.43965 260.238 7.27667 259.786 7.47159L249.682 11.8292C249.429 11.9382 249.142 11.9382 248.89 11.8292L238.355 7.28605C238.126 7.18762 237.87 7.17772 237.635 7.25829L226.959 10.9163C226.798 10.9712 226.627 10.9845 226.46 10.9549L215.649 9.03914C215.504 9.01337 215.366 8.95571 215.246 8.8703L204.79 1.45897C204.411 1.19017 203.897 1.21809 203.549 1.52634L193.293 10.6136C193.024 10.8524 192.647 10.9279 192.306 10.8111L182.205 7.35032C181.822 7.21889 181.397 7.33209 181.13 7.63692L170.733 19.4904C170.463 19.7981 170.033 19.9103 169.647 19.7736L159.925 16.3277C159.411 16.1457 158.846 16.4082 158.655 16.9182L148.253 44.5683C147.999 45.2435 147.135 45.4358 146.619 44.9324L137.025 35.5815C136.68 35.2446 136.143 35.2027 135.749 35.4818L125.936 42.4379C125.494 42.7509 124.884 42.6558 124.558 42.2233L114.476 28.8219C114.137 28.3718 113.493 28.2901 113.053 28.6413L102.925 36.7183C102.7 36.8974 102.409 36.9713 102.127 36.9212L91.6252 35.0602C91.4052 35.0212 91.1785 35.057 90.9813 35.1618L80.6446 40.6573C80.2606 40.8615 79.7886 40.794 79.4772 40.4904L69.4433 30.7106C69.0428 30.3202 68.4 30.3342 68.0169 30.7416L57.7614 41.6461C57.5513 41.8696 57.2502 41.9842 56.9447 41.9571L46.3599 41.0192C46.2169 41.0066 46.0728 41.0248 45.9375 41.0728L34.8571 45L23.9116 47.9096C23.6914 47.9681 23.4579 47.9497 23.2496 47.8574L12.9876 43.3109C12.5736 43.1275 12.0881 43.2451 11.8039 43.5976L1 57"
                              stroke="#6960EC"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </div> */}
                        <div>
                          <img src={ChartMiniOrange} alt="" />
                        </div>
                        <div
                          className="flex justify-start items-start flex-col absolute"
                          style={{
                            right: "20px",
                            width: "20px",
                            top: "20px",
                            height: "20px",
                          }}
                        >
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 20 20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M9.99996 10.834C10.4602 10.834 10.8333 10.4609 10.8333 10.0007C10.8333 9.54041 10.4602 9.16732 9.99996 9.16732C9.53972 9.16732 9.16663 9.54041 9.16663 10.0007C9.16663 10.4609 9.53972 10.834 9.99996 10.834Z"
                              stroke="#A4A7AE"
                              strokeWidth="1.66667"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <path
                              d="M9.99996 5.00065C10.4602 5.00065 10.8333 4.62755 10.8333 4.16732C10.8333 3.70708 10.4602 3.33398 9.99996 3.33398C9.53972 3.33398 9.16663 3.70708 9.16663 4.16732C9.16663 4.62755 9.53972 5.00065 9.99996 5.00065Z"
                              stroke="#A4A7AE"
                              strokeWidth="1.66667"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <path
                              d="M9.99996 16.6673C10.4602 16.6673 10.8333 16.2942 10.8333 15.834C10.8333 15.3737 10.4602 15.0007 9.99996 15.0007C9.53972 15.0007 9.16663 15.3737 9.16663 15.834C9.16663 16.2942 9.53972 16.6673 9.99996 16.6673Z"
                              stroke="#A4A7AE"
                              strokeWidth="1.66667"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="px-[32px] w-full">
              <div className="grid xl:grid-cols-2 gap-6">
                <div
                  className="flex w-full justify-start items-start flex-col bg-[#FDFDFD] border-solid border-[#E9EAEB] border rounded-xl shadow-[_0px_1px_2px_0px_rgba(10,13,18,0.05)] "
                  // style={{ width: "451px" }}
                >
                  <div className="flex self-stretch justify-start items-start flex-col gap-0.5">
                    <div className="flex self-stretch justify-start items-center flex-row gap-4 pt-3 pb-2 px-[20px]">
                      <p className="flex-1 text-[#181D27] text-sm  font-semibold">
                        Active now
                      </p>
                    </div>
                    <div className=" h-full w-full justify-start items-start flex-col bg-[#FFFFFF] border-solid border-[#E9EAEB] border rounded-xl shadow-[_0px_1px_2px_0px_rgba(10,13,18,0.05)]">
                      <CircleChart />
                    </div>
                  </div>
                </div>
                <div className="bg-white  rounded-xl border border-gray-200">
                  <div className="bg-gray-50 py-3 px-5">
                    <h3 className="text-sm font-semibold text-gray-900">
                      Hiring Pipeline Breakdown
                    </h3>
                  </div>

                  <div className=" h-96 grid grid-cols-5 gap-3 py-3 px-5 border-t rounded-t-md border-gray-200">
                    {pipelineData.map((stage, index) => (
                      <div
                        key={stage.stage}
                        className="border flex flex-col gap-4 justify-between rounded-md border-gray-200 p-2"
                      >
                        <div className=" flex flex-col gap-2 text-sm mb-1">
                          <p className="text-gray-600 text-md font-semibold">
                            Step {index + 1}
                          </p>
                          <h3 className="text-gray-900 xl:text-sm text-xs font-semibold">
                            {stage.stage}
                          </h3>
                          {/* <span className="font-medium text-gray-900">
                    {stage.count.toLocaleString()}
                  </span> */}
                        </div>
                        <div className=" relative h-40 rotate-180  bg-transparent overflow-hidden">
                          <div
                            className="h-full bg-[#19BFB7] rounded-lg"
                            style={{ height: `${stage.percentage}%` }}
                          />
                          <span className="font-medium absolute top-1 -translate-x-1/2 left-1/2 rotate-180 text-white">
                            {stage.count.toLocaleString()}
                          </span>
                        </div>

                        <div className="text-xs flex gap-3 flex-col text-gray-500 mt-1">
                          <h4>Dropout ratio</h4>
                          <div className="flex items-center gap-1 text-green-600 font-semibold">
                            <span className="text-gray-900">0%</span>
                            <span>↑ 8.6%</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div className="flex self-stretch justify-start items-start flex-row gap-6">
              <div className="flex flex-1 justify-start items-start flex-row gap-6 px-[32px]">
                <div className="flex flex-1 justify-start items-start flex-col bg-[#FDFDFD] border-solid border-[#E9EAEB] border rounded-xl shadow-[_0px_1px_2px_0px_rgba(10,13,18,0.05)]">
                  <div className="flex self-stretch justify-start items-start flex-col gap-0.5">
                    <div className="flex self-stretch justify-start items-center flex-row gap-4 pt-3 pb-2 px-[20px]">
                      <p className="flex-1 text-[#181D27] text-sm  font-semibold">
                        Avg. Time to Hire
                      </p>
                    </div>
                    <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF] border-solid border-[#E9EAEB] border rounded-xl shadow-[_0px_1px_2px_0px_rgba(10,13,18,0.05)]">
                      <div className="flex self-stretch justify-start items-start flex-col gap-5 p-[20px] rounded-xl">
                        <div className="flex self-stretch justify-start items-start flex-row gap-4">
                          <div className="flex flex-1 justify-start items-start flex-col gap-2">
                            <div className="flex self-stretch justify-start items-center flex-row gap-3">
                              <span className="text-[#181D27] text-3xl  font-semibold">
                                2 Weeks
                              </span>
                              <div className="flex justify-start items-center flex-row gap-1 py-0.5 pr-2 pl-1.5 bg-[#FFFFFF] border-solid border-[#D5D7DA] border rounded-md shadow-[_0px_1px_2px_0px_rgba(10,13,18,0.05)]">
                                <svg
                                  width="12"
                                  height="12"
                                  viewBox="0 0 12 12"
                                  fill="none"
                                  xmlns="http://www.w3.org/2000/svg"
                                >
                                  <path
                                    d="M3.5 8.5L8.5 3.5M8.5 3.5H3.5M8.5 3.5V8.5"
                                    stroke="#17B26A"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  />
                                </svg>
                                <span className="text-[#414651] text-sm  text-center font-medium">
                                  2.4%
                                </span>
                              </div>
                            </div>
                          </div>
                          <div className="flex justify-start items-start flex-row gap-3">
                            <div className="flex justify-start items-center flex-row gap-0.5 bg-[#FAFAFA] border-solid border-[#E9EAEB] border rounded-lg">
                              <div className="flex justify-center items-center flex-row gap-2 py-2 px-3 bg-[#FFFFFF] border-solid border-[#D5D7DA] border rounded-lg shadow-[_0px_1px_2px_0px_rgba(10,13,18,0.05)] h-[36px]">
                                <span className="text-[#414651] text-sm  font-semibold">
                                  12 months
                                </span>
                              </div>
                              <div className="flex justify-center items-center flex-row gap-2 py-2 px-3 rounded-lg h-[36px]">
                                <span className="text-[#717680] text-sm  font-semibold">
                                  30 days
                                </span>
                              </div>
                              <div className="flex justify-center items-center flex-row gap-2 py-2 px-3 rounded-lg h-[36px]">
                                <span className="text-[#717680] text-sm  font-semibold">
                                  7 days
                                </span>
                              </div>
                              <div className="flex justify-center items-center flex-row gap-2 py-2 px-3 rounded-lg h-[36px]">
                                <span className="text-[#717680] text-sm  font-semibold">
                                  24 hours
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="w-full px-5">
                        <LineDashedChart />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full gap-6">
              <div className="grid w-full lg:grid-cols-2 gap-6 px-[32px]">
                <div className=" w-full bg-[#FDFDFD] border-solid border-[#E9EAEB] border rounded-xl shadow-[_0px_1px_2px_0px_rgba(10,13,18,0.05)]">
                  <div className=" justify-start items-start flex-col gap-0.5">
                    <div className="flex self-stretch justify-start items-center flex-row gap-4 pt-3 pb-2 px-[20px]">
                      <p className="flex-1 text-[#181D27] text-sm  font-semibold">
                        Candidate Quality
                      </p>
                    </div>
                    <div className=" bg-[#FFFFFF] border-solid border-[#E9EAEB] border rounded-xl shadow-[_0px_1px_2px_0px_rgba(10,13,18,0.05)]">
                      <div className="w-full px-7">
                        <BasicColumnChart />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex flex-1 justify-start items-start flex-col bg-[#FDFDFD] border-solid border-[#E9EAEB] border rounded-xl shadow-[_0px_1px_2px_0px_rgba(10,13,18,0.05)]">
                  <div className="flex self-stretch justify-start items-start flex-col gap-0.5">
                    <div className="flex self-stretch justify-start items-center flex-row gap-4 pt-3 pb-2 px-[20px]">
                      <p className="flex-1 text-[#181D27] text-sm  font-semibold">
                        Job Listing Performance
                      </p>
                    </div>
                    <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF] border-solid border-[#E9EAEB] border rounded-xl shadow-[_0px_1px_2px_0px_rgba(10,13,18,0.05)]">
                      <div className="w-full px-7">
                        <BasicColumnChartForJob />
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
};

export default AiAnalysis;
