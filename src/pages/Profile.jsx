import React, { useRef } from "react";
import Avatar from "../assets/AvatarProfile.png";
import Avatar2 from "../assets/Avatar7.png";

const Profile = () => {
  const fileInputRef = useRef(null);

  const handleDivClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  return (
    <div>
      <div className="flex justify-start items-start flex-row">
        <div className=" flex-1 flex-col gap-6 ">
          <div className="flex self-stretch justify-start items-start flex-col gap-8  pb-[48px]   w-full">
            <div className="flex self-stretch justify-start items-start flex-col gap-[48px] pb-[48px]">
              <div className="w-full relative">
                <div className="w-full h-54 bg-linear-to-r from-sky-300 to-white"></div>

                <div className="absolute top-[160px] left-[150px]">
                  <div className="flex  items-end justify-start ">
                    <div className="flex justify-center items-center relative">
                      <img src={Avatar} alt="" className="" />
                      <div className="absolute bottom-[24px] right-[24px]">
                        <svg
                          width="32"
                          height="32"
                          viewBox="0 0 32 32"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <g clipPath="url(#clip0_1330_4937)">
                            <path
                              d="M24.7109 5.66812C25.0149 6.40315 25.5982 6.9874 26.3328 7.29243L28.9086 8.35935C29.6437 8.66383 30.2277 9.24785 30.5322 9.98294C30.8366 10.718 30.8366 11.544 30.5322 12.279L29.466 14.853C29.1614 15.5884 29.161 16.4151 29.467 17.1502L30.5313 19.7234C30.6822 20.0874 30.7599 20.4777 30.76 20.8718C30.7601 21.266 30.6825 21.6562 30.5316 22.0204C30.3808 22.3845 30.1597 22.7153 29.881 22.994C29.6022 23.2726 29.2713 23.4936 28.9072 23.6443L26.3332 24.7105C25.5982 25.0144 25.014 25.5978 24.7089 26.3323L23.642 28.9081C23.3375 29.6432 22.7535 30.2272 22.0184 30.5317C21.2833 30.8362 20.4574 30.8362 19.7223 30.5317L17.1484 29.4655C16.4133 29.1618 15.5877 29.1624 14.853 29.4673L12.2772 30.5327C11.5426 30.8364 10.7173 30.8362 9.98286 30.5319C9.24837 30.2277 8.66467 29.6444 8.35998 28.9101L7.29274 26.3335C6.98882 25.5985 6.40545 25.0143 5.67088 24.7092L3.09511 23.6423C2.36034 23.338 1.77649 22.7543 1.4719 22.0196C1.1673 21.285 1.16689 20.4594 1.47075 19.7245L2.53691 17.1505C2.84064 16.4154 2.84002 15.5898 2.53518 14.8552L1.47056 12.2775C1.31961 11.9135 1.24189 11.5232 1.24183 11.1291C1.24176 10.7349 1.31936 10.3447 1.47019 9.98054C1.62101 9.61641 1.84211 9.28558 2.12085 9.00693C2.39958 8.72828 2.73049 8.50729 3.09466 8.35658L5.66859 7.29043C6.40298 6.98677 6.98688 6.40414 7.29213 5.67041L8.35905 3.09464C8.66354 2.35955 9.24756 1.77553 9.98264 1.47105C10.7177 1.16657 11.5437 1.16657 12.2787 1.47105L14.8527 2.5372C15.5878 2.84094 16.4134 2.84032 17.1481 2.53548L19.7249 1.4727C20.4599 1.16839 21.2857 1.16845 22.0206 1.47287C22.7555 1.7773 23.3395 2.36115 23.644 3.09604L24.7113 5.67259L24.7109 5.66812Z"
                              fill="#2E90FA"
                            />
                            <path
                              fillRule="evenodd"
                              clipRule="evenodd"
                              d="M22.2665 11.8068C22.4803 11.471 22.5519 11.0641 22.4656 10.6755C22.3794 10.287 22.1423 9.94857 21.8065 9.7348C21.4708 9.52104 21.0638 9.44941 20.6753 9.53568C20.2867 9.62194 19.9483 9.85904 19.7345 10.1948L13.8605 19.4248L11.1725 16.0648C10.924 15.754 10.5622 15.5546 10.1667 15.5105C9.77118 15.4664 9.37436 15.5813 9.06352 15.8298C8.75269 16.0783 8.55331 16.4401 8.50923 16.8356C8.46516 17.2311 8.58001 17.628 8.82852 17.9388L12.8285 22.9388C12.9776 23.1254 13.1691 23.2737 13.387 23.3713C13.6049 23.469 13.843 23.5132 14.0815 23.5003C14.32 23.4874 14.5519 23.4177 14.758 23.2971C14.9641 23.1765 15.1385 23.0084 15.2665 22.8068L22.2665 11.8068Z"
                              fill="white"
                            />
                          </g>
                          <defs>
                            <clipPath id="clip0_1330_4937">
                              <rect width="32" height="32" fill="white" />
                            </clipPath>
                          </defs>
                        </svg>
                      </div>
                    </div>

                    <div className=" flex justify-start flex-col gap-1">
                      <p className=" text-[#181D27] text-2xl  font-semibold">
                        Olivia Rhye
                      </p>
                      <p className=" text-[#535862] ">olivia@aiaura.com</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex self-stretch justify-start items-center flex-col">
                <div className="flex self-stretch justify-start items-start flex-row gap-6">
                  <div className="flex flex-1 justify-start items-start flex-col gap-5 pt-[64px]"></div>
                </div>
              </div>
              <div className="flex self-stretch justify-start items-start flex-col gap-8 pt-4">
                <div className="flex self-stretch justify-start items-start flex-col gap-6 px-[32px]">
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
                      <div className="min-w-[560px] max-w-[720px] flex flex-1 justify-start items-start flex-col bg-[#FFFFFF] border-solid border-[#E9EAEB] border rounded-xl shadow-[_0px_1px_2px_0px_rgba(10,13,18,0.05)]">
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
                                    {/* <p className="flex-1 text-[#181D27] ">
                                      Rhye
                                    </p> */}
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
                                  {/* <span className="text-[#414651] ">US</span>
                                  <svg
                                    width="20"
                                    height="20"
                                    viewBox="0 0 20 20"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                  >
                                    <path
                                      d="M5 7.5L10 12.5L15 7.5"
                                      stroke="#A4A7AE"
                                      strokeWidth="1.66667"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                    />
                                  </svg> */}

                                  <select>
                                    <option
                                      value="Us"
                                      className="text-gray-600"
                                    >
                                      Us
                                    </option>
                                  </select>
                                </div>
                                <div className="flex flex-1 justify-start items-center flex-row gap-2 py-2.5 pr-3.5 pl-3">
                                  {/* <p className="flex-1 text-[#181D27] ">
                                    +1 (555) 000-0000
                                  </p> */}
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

                                  {/* <div className="flex self-stretch justify-start items-center flex-col gap-1">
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
                                  </div> */}
                                </div>
                              </div>
                            </div>
                          </div>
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
                    <div className="flex flex-wrap self-stretch justify-start items-start flex-row gap-y-4 gap-x-8">
                      <div className="min-w-[200px] max-w-[280px] flex flex-1 justify-start items-start flex-col">
                        <div className="flex justify-start items-center flex-row gap-0.5">
                          <span className="text-[#414651] text-sm  font-semibold">
                            Job title
                          </span>
                        </div>
                        <p className="self-stretch text-[#535862] text-sm ">
                          Let people know what is your designation.
                        </p>
                      </div>
                      <div
                        className="flex justify-start items-start flex-col bg-[#FFFFFF] border-solid border-[#E9EAEB] border rounded-xl shadow-[_0px_1px_2px_0px_rgba(10,13,18,0.05)] w-[720px]"
                        style={{ width: "720px" }}
                      >
                        <div className="flex self-stretch justify-start items-start flex-col gap-6 p-[24px]">
                          <div className="flex self-stretch justify-start items-start flex-col gap-1.5">
                            <div className="flex self-stretch justify-start items-start flex-col gap-1.5">
                              <div className="flex self-stretch justify-start items-center flex-row gap-2 py-2.5 px-3.5 bg-[#FFFFFF] border-solid border-[#D5D7DA] border rounded-lg shadow-[_0px_1px_2px_0px_rgba(10,13,18,0.05)]">
                                <div className="flex flex-1 justify-start items-center flex-row gap-2 text-gray-700">
                                  {/* <p className="flex-1 text-[#181D27] ">
                                    Technical Recruiter
                                  </p> */}
                                  <input
                                    type="text"
                                    placeholder="Technical Recruiter.."
                                    className="text-gray-600 outline-none w-full"
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-row gap-2">
                            <div className="flex justify-center items-center flex-row pt-0.5">
                              <div className="flex justify-center items-center flex-row  cursor-pointer">
                                <input
                                  type="checkbox"
                                  className="cursor-pointer"
                                />
                              </div>
                            </div>
                            <div className="flex flex-1 justify-start items-start flex-col">
                              <p className="self-stretch text-[#414651] text-sm  font-medium">
                                Show my job title in my profile
                              </p>
                            </div>
                          </div>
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
                    <div className="flex flex-wrap self-stretch justify-start items-start flex-row gap-y-4 gap-x-8">
                      <div className="min-w-[200px] max-w-[280px] flex flex-1 justify-start items-start flex-col">
                        <div className="flex justify-start items-center flex-row gap-0.5">
                          <span className="text-[#414651] text-sm  font-semibold">
                            Integrations and connected apps
                          </span>
                        </div>
                        <p className="self-stretch text-[#535862] text-sm ">
                          Supercharge your workflow and connect the tool you use
                          every day.
                        </p>
                      </div>
                      <div
                        className="flex justify-start items-start flex-col bg-[#FFFFFF] border-solid border-[#E9EAEB] border rounded-xl shadow-[_0px_1px_2px_0px_rgba(10,13,18,0.05)] w-[720px]"
                        style={{ width: "720px" }}
                      >
                        <div className="flex self-stretch justify-start items-start flex-col gap-6 p-[24px]">
                          <div className="flex flex-wrap self-stretch justify-start items-start flex-row gap-6">
                            <div className="min-w-[320px] flex flex-1 justify-start items-start flex-col bg-[#FFFFFF] border-solid border-[#E9EAEB] border rounded-xl shadow-[_0px_1px_2px_0px_rgba(10,13,18,0.05)]">
                              <div className="flex self-stretch justify-start items-start flex-col gap-6 p-[20px]">
                                <div className="flex self-stretch justify-start items-start flex-row gap-2">
                                  <div className="flex flex-1 justify-start items-center flex-row gap-3">
                                    <div className="flex justify-start items-center flex-row p-0.5 bg-[#FFFFFF] border-solid border-[#E9EAEB] border rounded-lg shadow-[_0px_1px_2px_0px_rgba(10,13,18,0.05)]">
                                      <svg
                                        width="48"
                                        height="48"
                                        viewBox="0 0 48 48"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                      >
                                        <path
                                          d="M3 15.075C3 10.8038 3 8.66823 3.8444 7.04269C4.55597 5.67287 5.67287 4.55597 7.04269 3.8444C8.66823 3 10.8038 3 15.075 3H32.925C37.1962 3 39.3318 3 40.9573 3.8444C42.3271 4.55597 43.444 5.67287 44.1556 7.04269C45 8.66823 45 10.8038 45 15.075V32.925C45 37.1962 45 39.3318 44.1556 40.9573C43.444 42.3271 42.3271 43.444 40.9573 44.1556C39.3318 45 37.1962 45 32.925 45H15.075C10.8038 45 8.66823 45 7.04269 44.1556C5.67287 43.444 4.55597 42.3271 3.8444 40.9573C3 39.3318 3 37.1962 3 32.925V15.075Z"
                                          fill="url(#paint0_linear_1330_5376)"
                                        />
                                        <path
                                          d="M21.9313 36.2897L11.71 26.0684C12.5831 31.293 16.7067 35.4166 21.9313 36.2897Z"
                                          fill="#F2F3F8"
                                        />
                                        <path
                                          d="M11.5576 23.3054L24.694 36.4418C25.4732 36.3989 26.2334 36.2846 26.9681 36.1051L11.8943 21.0312C11.7147 21.766 11.6005 22.5262 11.5576 23.3054Z"
                                          fill="#F2F3F8"
                                        />
                                        <path
                                          d="M12.5508 19.0757L28.9256 35.4505C29.5212 35.194 30.0928 34.8925 30.6361 34.5502L13.4512 17.3652C13.1088 17.9085 12.8073 18.4801 12.5508 19.0757Z"
                                          fill="#F2F3F8"
                                        />
                                        <path
                                          d="M14.5576 15.8657C16.8428 13.2162 20.2244 11.5391 23.9979 11.5391C30.8801 11.5391 36.4594 17.1183 36.4594 24.0006C36.4594 27.774 34.7823 31.1557 32.1327 33.4408L14.5576 15.8657Z"
                                          fill="#F2F3F8"
                                        />
                                        <defs>
                                          <linearGradient
                                            id="paint0_linear_1330_5376"
                                            x1="3"
                                            y1="45"
                                            x2="45"
                                            y2="3"
                                            gradientUnits="userSpaceOnUse"
                                          >
                                            <stop stopColor="#29359B" />
                                            <stop
                                              offset="1"
                                              stopColor="#6068CA"
                                            />
                                          </linearGradient>
                                        </defs>
                                      </svg>
                                    </div>
                                    <p className="flex-1 text-[#181D27]  font-semibold">
                                      Linear
                                    </p>
                                  </div>
                                  <div className="flex justify-start items-start flex-col gap-2.5">
                                    <div
                                      className="flex justify-end items-center flex-row p-0.5 bg-[#7F56D9] rounded-full w-[36px] h-[20px]"
                                      style={{ width: "36px" }}
                                    >
                                      <div
                                        className="bg-[#FFFFFF] rounded-full shadow-sm w-[16px] h-[16px]"
                                        style={{ width: "16px" }}
                                      ></div>
                                    </div>
                                  </div>
                                </div>
                                <p className="self-stretch text-[#535862] text-sm ">
                                  Streamline software projects, sprints, and bug
                                  tracking.
                                </p>
                              </div>
                            </div>
                            <div className="min-w-[320px] flex flex-1 justify-start items-start flex-col bg-[#FFFFFF] border-solid border-[#E9EAEB] border rounded-xl shadow-[_0px_1px_2px_0px_rgba(10,13,18,0.05)]">
                              <div className="flex self-stretch justify-start items-start flex-col gap-6 p-[20px]">
                                <div className="flex self-stretch justify-start items-start flex-row gap-2">
                                  <div className="flex flex-1 justify-start items-center flex-row gap-3">
                                    <div className="flex justify-start items-center flex-row p-0.5 bg-[#FFFFFF] border-solid border-[#E9EAEB] border rounded-lg shadow-[_0px_1px_2px_0px_rgba(10,13,18,0.05)]">
                                      <svg
                                        width="48"
                                        height="48"
                                        viewBox="0 0 48 48"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                      >
                                        <path
                                          d="M28.4327 28.4421C25.5832 29.5144 22.3902 29.5163 19.5406 28.4428C18.467 25.5964 18.4668 22.4039 19.539 19.5571C22.3878 18.4831 25.584 18.4829 28.4328 19.557C29.506 22.4029 29.5056 25.5961 28.4327 28.4421ZM44.708 20.4993H32.442L41.1149 11.8314C39.7538 9.92066 38.0734 8.24215 36.1614 6.88183L27.4879 15.5497V3.29165C25.173 2.90249 22.799 2.90308 20.4841 3.29165V15.5497L11.8106 6.88183C9.89908 8.24122 8.21816 9.92204 6.85693 11.8314L15.5311 20.4993H3.26525C2.96247 22.8821 2.8641 25.1214 3.26525 27.4992H15.5313L6.8571 36.1672C8.22161 38.0808 9.8957 39.7538 11.8106 41.1174L20.4841 32.4488V44.7076C22.7992 45.0953 25.1726 45.0955 27.4877 44.7076V32.4488L36.1621 41.1174C38.0749 39.7558 39.7523 38.0786 41.1149 36.1672L32.4407 27.4992H44.708C45.0973 25.1879 45.0973 22.8107 44.708 20.4993Z"
                                          fill="#FF4A00"
                                        />
                                      </svg>
                                    </div>
                                    <p className="flex-1 text-[#181D27]  font-semibold">
                                      Zapier
                                    </p>
                                  </div>
                                  <div className="flex justify-start items-start flex-col gap-2.5">
                                    <div
                                      className="flex justify-start items-center flex-row p-0.5 bg-[#F5F5F5] rounded-full w-[36px] h-[20px]"
                                      style={{ width: "36px" }}
                                    >
                                      <div
                                        className="bg-[#FFFFFF] rounded-full shadow-sm w-[16px] h-[16px]"
                                        style={{ width: "16px" }}
                                      ></div>
                                    </div>
                                  </div>
                                </div>
                                <p className="self-stretch text-[#535862] text-sm ">
                                  Build custom automations and integrations with
                                  apps.
                                </p>
                              </div>
                            </div>
                            <div className="min-w-[320px] flex flex-1 justify-start items-start flex-col bg-[#FFFFFF] border-solid border-[#E9EAEB] border rounded-xl shadow-[_0px_1px_2px_0px_rgba(10,13,18,0.05)]">
                              <div className="flex self-stretch justify-start items-start flex-col gap-6 p-[20px]">
                                <div className="flex self-stretch justify-start items-start flex-row gap-2">
                                  <div className="flex flex-1 justify-start items-center flex-row gap-3">
                                    <div className="flex justify-start items-center flex-row p-0.5 bg-[#FFFFFF] border-solid border-[#E9EAEB] border rounded-lg shadow-[_0px_1px_2px_0px_rgba(10,13,18,0.05)]">
                                      <svg
                                        width="48"
                                        height="48"
                                        viewBox="0 0 48 48"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                      >
                                        <path
                                          fillRule="evenodd"
                                          clipRule="evenodd"
                                          d="M8.574 43.8267L3.41495 37.3997C2.17369 35.8534 1.5 33.9519 1.5 31.9948V8.72248C1.5 5.79096 3.84538 3.35845 6.87107 3.15188L30.7982 1.51827C32.5365 1.39959 34.2642 1.86164 35.6921 2.82706L44.0989 8.51087C45.6037 9.52828 46.5 11.1915 46.5 12.9664V39.4248C46.5 42.2936 44.1938 44.6689 41.2314 44.8513L14.675 46.486C12.311 46.6315 10.026 45.6355 8.574 43.8267Z"
                                          fill="white"
                                        />
                                        <path
                                          d="M16.8723 20.3683V20.0636C16.8723 19.2913 17.4908 18.6507 18.2881 18.5975L24.0951 18.2098L32.1257 30.0355V19.6565L30.0586 19.3809V19.2362C30.0586 18.4548 30.6914 17.81 31.4987 17.7687L36.7825 17.498V18.2584C36.7825 18.6153 36.5171 18.9206 36.1533 18.9822L34.8818 19.1972V36.0058L33.286 36.5546C31.9529 37.013 30.4687 36.5223 29.7055 35.3706L21.9092 23.606V34.8347L24.3089 35.2939L24.2755 35.5165C24.1707 36.2137 23.5688 36.741 22.8406 36.7735L16.8723 37.0391C16.7934 36.2894 17.3553 35.6186 18.1305 35.5372L18.9155 35.4547V20.4831L16.8723 20.3683Z"
                                          fill="black"
                                        />
                                        <path
                                          fillRule="evenodd"
                                          clipRule="evenodd"
                                          d="M31.0125 4.45042L7.08533 6.08402C5.65211 6.18187 4.54114 7.33411 4.54114 8.72273V31.9951C4.54114 33.2998 4.99027 34.5674 5.81777 35.5983L10.9768 42.0253C11.8109 43.0644 13.1236 43.6366 14.4816 43.553L41.0381 41.9183C42.3992 41.8345 43.4588 40.7431 43.4588 39.425V12.9666C43.4588 12.1511 43.047 11.387 42.3555 10.9195L33.9488 5.23568C33.0921 4.65643 32.0554 4.37921 31.0125 4.45042ZM8.27182 9.08574C7.93904 8.83936 8.09742 8.32606 8.51548 8.29608L31.1734 6.67091C31.8953 6.61913 32.6127 6.81792 33.1965 7.23156L37.7426 10.4524C37.9152 10.5747 37.8343 10.8387 37.6206 10.8503L13.6259 12.1553C12.8998 12.1948 12.183 11.9815 11.6056 11.554L8.27182 9.08574ZM12.5005 16.2463C12.5005 15.4668 13.1302 14.8229 13.9355 14.779L39.3047 13.3974C40.0895 13.3547 40.7502 13.9582 40.7502 14.718V37.6281C40.7502 38.4062 40.1227 39.0495 39.319 39.0952L14.1104 40.5295C13.237 40.5792 12.5005 39.9081 12.5005 39.0625V16.2463Z"
                                          fill="black"
                                        />
                                      </svg>
                                    </div>
                                    <p className="flex-1 text-[#181D27]  font-semibold">
                                      Notion
                                    </p>
                                  </div>
                                  <div className="flex justify-start items-start flex-col gap-2.5">
                                    <div
                                      className="flex justify-end items-center flex-row p-0.5 bg-[#7F56D9] rounded-full w-[36px] h-[20px]"
                                      style={{ width: "36px" }}
                                    >
                                      <div
                                        className="bg-[#FFFFFF] rounded-full shadow-sm w-[16px] h-[16px]"
                                        style={{ width: "16px" }}
                                      ></div>
                                    </div>
                                  </div>
                                </div>
                                <p className="self-stretch text-[#535862] text-sm ">
                                  Embed notion pages and notes in projects.
                                </p>
                              </div>
                            </div>
                            <div className="min-w-[320px] flex flex-1 justify-start items-start flex-col bg-[#FFFFFF] border-solid border-[#E9EAEB] border rounded-xl shadow-[_0px_1px_2px_0px_rgba(10,13,18,0.05)]">
                              <div className="flex self-stretch justify-start items-start flex-col gap-6 p-[20px]">
                                <div className="flex self-stretch justify-start items-start flex-row gap-2">
                                  <div className="flex flex-1 justify-start items-center flex-row gap-3">
                                    <div className="flex justify-start items-center flex-row p-0.5 bg-[#FFFFFF] border-solid border-[#E9EAEB] border rounded-lg shadow-[_0px_1px_2px_0px_rgba(10,13,18,0.05)]">
                                      <div
                                        className="flex justify-center items-center flex-row pt-[4.500002861022949px] pb-[4.500004768371582px] px-[4.5px] w-[48px] h-[48px]"
                                        style={{ width: "48px" }}
                                      >
                                        <svg
                                          width="40"
                                          height="40"
                                          viewBox="0 0 40 40"
                                          fill="none"
                                          xmlns="http://www.w3.org/2000/svg"
                                        >
                                          <path
                                            d="M35.7503 18.4994C37.8212 18.4994 39.5 16.8206 39.5 14.7497C39.5 12.6788 37.8211 11 35.7502 11C33.6791 11 32 12.6789 32 14.75V18.4994H35.7503ZM25.25 18.4994C27.3211 18.4994 29 16.8204 29 14.7494V4.25C29 2.17893 27.3211 0.5 25.25 0.5C23.1789 0.5 21.5 2.17893 21.5 4.25V14.7494C21.5 16.8204 23.1789 18.4994 25.25 18.4994Z"
                                            fill="#2EB67D"
                                          />
                                          <path
                                            d="M4.24968 21.5006C2.17879 21.5006 0.500002 23.1794 0.500002 25.2503C0.500002 27.3212 2.17895 29 4.24984 29C6.32091 29 8 27.3211 8 25.25V21.5006H4.24968ZM14.75 21.5006C12.6789 21.5006 11 23.1796 11 25.2506V35.75C11 37.8211 12.6789 39.5 14.75 39.5C16.8211 39.5 18.5 37.8211 18.5 35.75V25.2506C18.5 23.1796 16.8211 21.5006 14.75 21.5006Z"
                                            fill="#E01E5A"
                                          />
                                          <path
                                            d="M21.5003 35.7503C21.5003 37.8212 23.1791 39.5 25.25 39.5C27.3208 39.5 28.9996 37.8211 28.9996 35.7502C28.9996 33.6791 27.3207 32 25.2496 32L21.5003 32L21.5003 35.7503ZM21.5003 25.25C21.5003 27.3211 23.1792 29 25.2503 29L35.7496 29C37.8207 29 39.4996 27.3211 39.4996 25.25C39.4996 23.1789 37.8207 21.5 35.7496 21.5L25.2503 21.5C23.1792 21.5 21.5003 23.1789 21.5003 25.25Z"
                                            fill="#ECB22E"
                                          />
                                          <path
                                            d="M18.4996 4.24968C18.4996 2.17879 16.8208 0.500001 14.7499 0.500001C12.679 0.500001 11.0002 2.17895 11.0002 4.24984C11.0002 6.32091 12.6792 8 14.7502 8L18.4996 8L18.4996 4.24968ZM18.4996 14.75C18.4996 12.6789 16.8207 11 14.7496 11L4.25025 11C2.17918 11 0.500244 12.6789 0.500244 14.75C0.500244 16.8211 2.17918 18.5 4.25024 18.5L14.7496 18.5C16.8207 18.5 18.4996 16.8211 18.4996 14.75Z"
                                            fill="#36C5F0"
                                          />
                                        </svg>
                                      </div>
                                    </div>
                                    <p className="flex-1 text-[#181D27]  font-semibold">
                                      Slack
                                    </p>
                                  </div>
                                  <div className="flex justify-start items-start flex-col gap-2.5">
                                    <div
                                      className="flex justify-end items-center flex-row p-0.5 bg-[#7F56D9] rounded-full w-[36px] h-[20px]"
                                      style={{ width: "36px" }}
                                    >
                                      <div
                                        className="bg-[#FFFFFF] rounded-full shadow-sm w-[16px] h-[16px]"
                                        style={{ width: "16px" }}
                                      ></div>
                                    </div>
                                  </div>
                                </div>
                                <p className="self-stretch text-[#535862] text-sm ">
                                  Send notifications to channels and create
                                  projects.
                                </p>
                              </div>
                            </div>
                          </div>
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
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
