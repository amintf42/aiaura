import React, { useState } from "react";
import Calender2 from "./Calender2";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";

import GoogleMeetIcon from "../assets/icons/googleMeet.png";

const Calender = () => {
  const [page, setPage] = useState("weekView");

  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const style = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: 500,
    bgcolor: "background.paper",
    // border: "2px solid #000",
    boxShadow: 24,
    p: 4,
    borderRadius: "16px",
  };

  return (
    <div>
      <div className="flex justify-start items-start flex-row">
        <div className="flex flex-1 justify-start items-start flex-col pt-2">
          <div className="flex self-stretch justify-start items-start flex-col gap-8  pb-[48px] ">
            <div className="flex self-stretch justify-start items-start flex-col gap-6">
              <div className="flex self-stretch justify-start items-start flex-col gap-5 px-[32px]">
                <div className="flex self-stretch justify-start items-start flex-col gap-5">
                  <div className="flex flex-wrap self-stretch justify-start items-start flex-row gap-y-5 gap-x-4">
                    <div className="min-w-[320px] flex flex-1 justify-start items-start flex-col gap-1">
                      <p className="self-stretch text-[#181D27] text-2xl  font-semibold">
                        Calendar
                      </p>
                      <p className="self-stretch text-[#535862] ">
                        Here is a complete overview of your jobs.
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
                            d="M17.5 8.33268H2.5M13.3333 1.66602V4.99935M6.66667 1.66602V4.99935M6.5 18.3327H13.5C14.9001 18.3327 15.6002 18.3327 16.135 18.0602C16.6054 17.8205 16.9878 17.4381 17.2275 16.9677C17.5 16.4329 17.5 15.7328 17.5 14.3327V7.33268C17.5 5.93255 17.5 5.23249 17.2275 4.69771C16.9878 4.2273 16.6054 3.84485 16.135 3.60517C15.6002 3.33268 14.9001 3.33268 13.5 3.33268H6.5C5.09987 3.33268 4.3998 3.33268 3.86502 3.60517C3.39462 3.84485 3.01217 4.2273 2.77248 4.69771C2.5 5.23249 2.5 5.93255 2.5 7.33268V14.3327C2.5 15.7328 2.5 16.4329 2.77248 16.9677C3.01217 17.4381 3.39462 17.8205 3.86502 18.0602C4.3998 18.3327 5.09987 18.3327 6.5 18.3327Z"
                            stroke="#414651"
                            strokeWidth="1.66667"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        <div className="flex justify-center items-center flex-row px-0.5">
                          <span className="text-[#414651] text-sm  font-semibold">
                            Filter
                          </span>
                        </div>
                      </div>
                      <div
                        onClick={handleOpen}
                        className="flex justify-center items-center flex-row gap-1 py-2.5 px-3.5 bg-[#19BFB7] border-solid border-[undefined] border-2 rounded-lg shadow-[_0px_1px_2px_0px_rgba(10,13,18,0.05),inset_0px_-2px_0px_0px_rgba(10,13,18,0.05),inset_0px_0px_0px_1px_rgba(10,13,18,0.18)]"
                      >
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 20 20"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M9.99996 4.16602V15.8327M4.16663 9.99935H15.8333"
                            stroke="white"
                            strokeWidth="1.66667"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        <div className="flex justify-center items-center flex-row px-0.5">
                          <span className="text-[#FFFFFF] text-sm  font-semibold">
                            Add
                          </span>
                        </div>
                      </div>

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
                            component="h3"
                            sx={{
                              color: "gray.700",
                              fontSize: "1rem",
                              fontWeight: "600",
                            }}
                          >
                            {/* <h3 className="text-gray-700 font-semibold text-[16px]"> */}
                            Schedule Interview
                            {/* </h3> */}
                          </Typography>
                          <Typography
                            id="modal-modal-description"
                            sx={{
                              color: "gray",
                              fontSize: ".75rem",
                              paddingBottom: "1rem",
                            }}
                          >
                            Please enter the details below to add invitees
                          </Typography>
                          <Typography variant="div" component="div">
                            <div className="flex w-full flex-col items-center gap-5 border-t border-gray-300 pt-1 justify-center">
                              <div className="text-gray-700 flex items-center gap-4 py-4 w-full ">
                                <div>
                                  <img src={GoogleMeetIcon} />
                                </div>
                                <input
                                  type="text"
                                  placeholder="Add meeting link"
                                  className="p-2 border border-gray-300 rounded-lg w-full outline-none"
                                />
                              </div>
                              <div className="w-full text-gray-700    flex flex-col gap-3 justify-between items-start cursor-pointer">
                                <h5 className="text-gray-700 text-sm font-semibold ">
                                  Date & Time
                                </h5>
                                <div className="flex gap-2 items-center">
                                  <input
                                    type="date"
                                    className="border border-gray-300 p-2 w-full rounded-lg outline-none"
                                  />
                                  <input
                                    type="time"
                                    placeholder="From"
                                    className="border border-gray-300 p-2 w-full rounded-lg outline-none"
                                  />
                                  <input
                                    type="time"
                                    placeholder="To"
                                    className="border border-gray-300 p-2 w-full rounded-lg outline-none"
                                  />
                                </div>
                              </div>
                              <div className="w-full flex flex-col gap-2 cursor-pointer">
                                <h5 className="text-gray-700 font-semibold ">
                                  Title
                                </h5>
                                <input
                                  type="text"
                                  placeholder="Meeting title"
                                  className="text-gray-700 w-full border-gray-300 border rounded-lg outline-none p-2"
                                />
                              </div>

                              <div className="w-full flex flex-col gap-2 cursor-pointer">
                                <h5 className="text-gray-700 font-semibold ">
                                  Description
                                </h5>
                                <textarea
                                  placeholder="Enter description"
                                  className="text-gray-700 resize-none h-20  w-full border-gray-300 border rounded-lg outline-none p-2"
                                />
                              </div>

                              <div className="w-full flex flex-col gap-2 cursor-pointer">
                                <h5 className="text-gray-700 font-semibold ">
                                  Candidate
                                </h5>
                                <div className="border border-gray-300 rounded-lg p-2 ">
                                  <select className="text-gray-700  mr-2 w-full">
                                    <option>Choose candidate</option>
                                  </select>
                                </div>
                              </div>

                              <div className="w-full flex flex-col gap-2 cursor-pointer">
                                <h5 className="text-gray-700 font-semibold ">
                                  Interviewer
                                </h5>
                                <div className="border border-gray-300 rounded-lg p-2 ">
                                  <select className="text-gray-700  mr-2 w-full">
                                    <option>Choose interviewer</option>
                                  </select>
                                </div>
                                <p className="text-[#009C97] text-sm font-semibold cursor-pointer">
                                  + Add More
                                </p>
                              </div>
                            </div>
                          </Typography>
                          <Typography component="div">
                            <div className="flex gap-5 items-center w-full mt-4">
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
            <div className="flex self-stretch justify-start items-start flex-row gap-6">
              <div className="flex flex-1 justify-start items-start flex-row gap-4 px-[32px]">
                <div className="flex flex-1 justify-start items-start flex-col bg-[#FFFFFF] border-solid border-[#E9EAEB] border rounded-xl shadow-[_0px_1px_2px_0px_rgba(10,13,18,0.05)] h-[912px]">
                  <div className="flex self-stretch justify-start items-start flex-col gap-5 bg-[#FFFFFF] border-solid border-[#E9EAEB] border-b">
                    <div className="flex self-stretch justify-start items-start flex-row gap-4 py-[20px] px-[24px]">
                      <div className="flex flex-1 justify-start items-start flex-row gap-3">
                        <div
                          className="flex justify-start items-center flex-col bg-[#FFFFFF] border-solid border-[#E9EAEB] border rounded-lg w-[64px]"
                          style={{ width: "64px" }}
                        >
                          <div className="flex self-stretch justify-center items-center flex-row pt-1 pb-0.5 px-2 bg-[#FAFAFA]">
                            <span className="text-[#717680] text-xs  font-semibold">
                              JAN
                            </span>
                          </div>
                          <div className="flex self-stretch justify-center items-center flex-col pt-[1px] pb-[3px] px-2">
                            <span className="text-[#009C97] text-lg  font-bold">
                              10
                            </span>
                          </div>
                        </div>
                        <div className="flex flex-1 justify-center items-start flex-col gap-0.5">
                          <div className="flex justify-start items-center flex-row gap-2">
                            <span className="text-[#181D27] text-lg  font-semibold">
                              January 2025
                            </span>
                            <div className="flex justify-start items-center flex-row py-0.5 px-1.5 bg-[#FFFFFF] border-solid border-[#D5D7DA] border rounded-md shadow-[_0px_1px_2px_0px_rgba(10,13,18,0.05)]">
                              <span className="text-[#414651] text-xs  text-center font-medium">
                                Week 1
                              </span>
                            </div>
                          </div>
                          <p className="self-stretch text-[#535862] text-sm ">
                            Jan 1, 2025 – Jan 31, 2025
                          </p>
                        </div>
                      </div>
                      <div className="flex justify-start items-center flex-row gap-3">
                        <div className="flex justify-center items-center flex-row p-2.5 rounded-lg">
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 20 20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M17.5 17.5L13.875 13.875M15.8333 9.16667C15.8333 12.8486 12.8486 15.8333 9.16667 15.8333C5.48477 15.8333 2.5 12.8486 2.5 9.16667C2.5 5.48477 5.48477 2.5 9.16667 2.5C12.8486 2.5 15.8333 5.48477 15.8333 9.16667Z"
                              stroke="#535862"
                              strokeWidth="1.66667"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </div>
                        <div className="flex justify-start items-start flex-row border-solid border-[#D5D7DA] border rounded-lg shadow-[_0px_1px_2px_0px_rgba(10,13,18,0.05),inset_0px_-2px_0px_0px_rgba(10,13,18,0.05),inset_0px_0px_0px_1px_rgba(10,13,18,0.18)]">
                          <div className="min-h-[40px] flex justify-center items-center flex-row gap-2 py-2 px-3 bg-[#FFFFFF] border-solid border-[#D5D7DA] border-r">
                            <svg
                              width="20"
                              height="20"
                              viewBox="0 0 20 20"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                d="M15.8333 9.99935H4.16663M4.16663 9.99935L9.99996 15.8327M4.16663 9.99935L9.99996 4.16602"
                                stroke="#414651"
                                strokeWidth="1.66667"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </div>
                          <div className="min-h-[40px] flex justify-center items-center flex-row gap-2 py-2 px-3 bg-[#FFFFFF] border-solid border-[#D5D7DA] border-r">
                            <svg
                              width="20"
                              height="20"
                              viewBox="0 0 20 20"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                d="M9.99996 4.16602V15.8327M4.16663 9.99935H15.8333"
                                stroke="#414651"
                                strokeWidth="1.66667"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </div>
                          <div className="min-h-[40px] flex justify-center items-center flex-row gap-2 py-2 px-3 bg-[#FFFFFF] border-solid border-[#D5D7DA] border-r">
                            <svg
                              width="20"
                              height="20"
                              viewBox="0 0 20 20"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                d="M4.16663 9.99935H15.8333M15.8333 9.99935L9.99996 4.16602M15.8333 9.99935L9.99996 15.8327"
                                stroke="#414651"
                                strokeWidth="1.66667"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </div>
                        </div>
                        <div className="flex justify-start items-start flex-col">
                          <div className="flex justify-start items-start flex-col">
                            <div className="flex justify-between items-center text-gray-700 text-sm py-1 px-2 bg-white border border-gray-300  rounded-lg ">
                              {/* <div className="flex justify-center items-center flex-row px-0.5">
                                <span className="text-[#414651] text-sm  font-semibold">
                                  Week view
                                </span>
                              </div>
                              <svg
                                width="20"
                                height="20"
                                viewBox="0 0 20 20"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                              >
                                <path
                                  d="M5 7.5L10 12.5L15 7.5"
                                  stroke="#414651"
                                  strokeWidth="1.66667"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg> */}
                              <select
                                className="w-full outline-none"
                                onChange={(e) => setPage(e.target.value)}
                              >
                                <option value="weekView">Week view</option>
                                <option value="dayview">Day view</option>
                              </select>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  {page === "weekView" ? (
                    <div className="flex self-stretch flex-1 justify-start items-start flex-col relative">
                      <div
                        className="flex justify-start items-center flex-row shadow-sm absolute w-[1116px]"
                        style={{
                          top: "0px",
                          height: "40px",
                          left: "0px",
                          right: "0px",
                          width: "calc(100% - 0px - 0px)",
                        }}
                      >
                        <div
                          className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF] border-solid border-[#E9EAEB] border-b border-r w-[72px]"
                          style={{ width: "72px" }}
                        ></div>
                        <div className="flex flex-1 justify-center items-center flex-row gap-1 p-2 bg-[#FFFFFF] border-solid border-[#E9EAEB] border-b border-r">
                          <span className="text-[#717680] text-xs  font-medium">
                            Mon
                          </span>
                          <div className="flex justify-center items-center flex-col rounded-full h-[24px]">
                            <p className="self-stretch text-[#414651] text-xs  font-semibold">
                              6
                            </p>
                          </div>
                        </div>
                        <div className="flex flex-1 justify-center items-center flex-row gap-1 p-2 bg-[#FFFFFF] border-solid border-[#E9EAEB] border-b border-r">
                          <span className="text-[#717680] text-xs  font-medium">
                            Tue
                          </span>
                          <div className="flex justify-center items-center flex-col rounded-full h-[24px]">
                            <p className="self-stretch text-[#414651] text-xs  font-semibold">
                              7
                            </p>
                          </div>
                        </div>
                        <div className="flex flex-1 justify-center items-center flex-row gap-1 p-2 bg-[#FFFFFF] border-solid border-[#E9EAEB] border-b border-r">
                          <span className="text-[#717680] text-xs  font-medium">
                            Wed
                          </span>
                          <div className="flex justify-center items-center flex-col rounded-full h-[24px]">
                            <p className="self-stretch text-[#414651] text-xs  font-semibold">
                              8
                            </p>
                          </div>
                        </div>
                        <div className="flex flex-1 justify-center items-center flex-row gap-1 p-2 bg-[#FFFFFF] border-solid border-[#E9EAEB] border-b border-r">
                          <span className="text-[#717680] text-xs  font-medium">
                            Thur
                          </span>
                          <div className="flex justify-center items-center flex-col rounded-full h-[24px]">
                            <p className="self-stretch text-[#414651] text-xs  font-semibold">
                              9
                            </p>
                          </div>
                        </div>
                        <div className="flex flex-1 justify-center items-center flex-row gap-2 p-2 bg-[#FFFFFF] border-solid border-[#E9EAEB] border-b border-r">
                          <span className="text-[#717680] text-xs  font-medium">
                            Fri
                          </span>
                          <div
                            className="flex justify-center items-center flex-col bg-[#009C97] rounded-full w-[24px] h-[24px]"
                            style={{ width: "24px" }}
                          >
                            <p className="self-stretch text-[#FFFFFF] text-xs  text-center font-semibold">
                              10
                            </p>
                          </div>
                        </div>
                        <div className="flex flex-1 justify-center items-center flex-row gap-1 p-2 bg-[#FFFFFF] border-solid border-[#E9EAEB] border-b border-r">
                          <span className="text-[#717680] text-xs  font-medium">
                            Sat
                          </span>
                          <div className="flex justify-center items-center flex-col rounded-full h-[24px]">
                            <p className="self-stretch text-[#414651] text-xs  font-semibold">
                              11
                            </p>
                          </div>
                        </div>
                        <div className="flex flex-1 justify-center items-center flex-row gap-1 p-2 bg-[#FFFFFF] border-solid border-[#E9EAEB] border-b border-r">
                          <span className="text-[#717680] text-xs  font-medium">
                            Sun
                          </span>
                          <div className="flex justify-center items-center flex-col rounded-full h-[24px]">
                            <p className="self-stretch text-[#414651] text-xs  font-semibold">
                              12
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="flex self-stretch flex-1 justify-start items-start flex-row pt-2 relative">
                        <div className="flex justify-start items-start flex-col">
                          <div
                            className="flex justify-start items-start flex-col bg-[#FDFDFD] border-solid border-[#E9EAEB] border-r w-[72px] h-[96px] relative"
                            style={{ width: "72px" }}
                          >
                            <span
                              className="text-[#717680] text-xs  text-right font-medium absolute"
                              style={{
                                right: "8px",
                                width: "30px",
                                top: "-8px",
                                height: "18px",
                              }}
                            >
                              8 AM
                            </span>
                          </div>
                          <div
                            className="flex justify-start items-start flex-col bg-[#FDFDFD] border-solid border-[#E9EAEB] border-r w-[72px] h-[96px] relative"
                            style={{ width: "72px" }}
                          >
                            <span
                              className="text-[#717680] text-xs  text-right font-medium absolute"
                              style={{
                                right: "8px",
                                width: "30px",
                                top: "-8px",
                                height: "18px",
                              }}
                            >
                              9 AM
                            </span>
                          </div>
                          <div
                            className="flex justify-start items-start flex-col bg-[#FDFDFD] border-solid border-[#E9EAEB] border-r w-[72px] h-[96px] relative"
                            style={{ width: "72px" }}
                          >
                            <span
                              className="text-[#717680] text-xs  text-right font-medium absolute"
                              style={{
                                right: "8px",
                                width: "36px",
                                top: "-8px",
                                height: "18px",
                              }}
                            >
                              10 AM
                            </span>
                          </div>
                          <div
                            className="flex justify-start items-start flex-col bg-[#FDFDFD] border-solid border-[#E9EAEB] border-r w-[72px] h-[96px] relative"
                            style={{ width: "72px" }}
                          >
                            <span
                              className="text-[#717680] text-xs  text-right font-medium absolute"
                              style={{
                                right: "8px",
                                width: "34px",
                                top: "-8px",
                                height: "18px",
                              }}
                            >
                              11 AM
                            </span>
                          </div>
                          <div
                            className="flex justify-start items-start flex-col bg-[#FDFDFD] border-solid border-[#E9EAEB] border-r w-[72px] h-[96px] relative"
                            style={{ width: "72px" }}
                          >
                            <span
                              className="text-[#717680] text-xs  text-right font-medium absolute"
                              style={{
                                right: "8px",
                                width: "35px",
                                top: "-8px",
                                height: "18px",
                              }}
                            >
                              12 PM
                            </span>
                          </div>
                          <div
                            className="flex justify-start items-start flex-col bg-[#FDFDFD] border-solid border-[#E9EAEB] border-r w-[72px] h-[96px] relative"
                            style={{ width: "72px" }}
                          >
                            <span
                              className="text-[#717680] text-xs  text-right font-medium absolute"
                              style={{
                                right: "8px",
                                width: "28px",
                                top: "-8px",
                                height: "18px",
                              }}
                            >
                              1 PM
                            </span>
                          </div>
                          <div
                            className="flex justify-start items-start flex-col bg-[#FDFDFD] border-solid border-[#E9EAEB] border-r w-[72px] h-[96px] relative"
                            style={{ width: "72px" }}
                          >
                            <span
                              className="text-[#717680] text-xs  text-right font-medium absolute"
                              style={{
                                right: "8px",
                                width: "29px",
                                top: "-8px",
                                height: "18px",
                              }}
                            >
                              2 PM
                            </span>
                          </div>
                          <div
                            className="flex justify-start items-start flex-col bg-[#FDFDFD] border-solid border-[#E9EAEB] border-r w-[72px] h-[96px] relative"
                            style={{ width: "72px" }}
                          >
                            <span
                              className="text-[#717680] text-xs  text-right font-medium absolute"
                              style={{
                                right: "8px",
                                width: "30px",
                                top: "-8px",
                                height: "18px",
                              }}
                            >
                              3 PM
                            </span>
                          </div>
                          <div
                            className="flex justify-start items-start flex-col bg-[#FDFDFD] border-solid border-[#E9EAEB] border-r w-[72px] h-[96px] relative"
                            style={{ width: "72px" }}
                          >
                            <span
                              className="text-[#717680] text-xs  text-right font-medium absolute"
                              style={{
                                right: "8px",
                                width: "30px",
                                top: "-8px",
                                height: "18px",
                              }}
                            >
                              4 PM
                            </span>
                          </div>
                          <div
                            className="flex justify-start items-start flex-col bg-[#FDFDFD] border-solid border-[#E9EAEB] border-r w-[72px] h-[96px] relative"
                            style={{ width: "72px" }}
                          >
                            <span
                              className="text-[#717680] text-xs  text-right font-medium absolute"
                              style={{
                                right: "8px",
                                width: "30px",
                                top: "-8px",
                                height: "18px",
                              }}
                            >
                              5 PM
                            </span>
                          </div>
                        </div>
                        <div className="flex flex-1 justify-start items-start flex-col">
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF] relative">
                            <div
                              className="flex justify-start items-start flex-col p-1.5 absolute w-[149px] h-[48px]"
                              style={{
                                top: "0px",
                                bottom: "0px",
                                height: "calc(100% - 0px - 0px)",
                                left: "0px",
                                right: "0.14px",
                                width: "calc(100% - 0px - 0.14px)",
                              }}
                            >
                              <div className="flex self-stretch flex-1 justify-start items-start flex-row gap-1 py-1.5 px-2 bg-[#FAFAFA] border-solid border-[#E9EAEB] border rounded-md">
                                <div className="flex flex-1 justify-start items-start flex-col gap-0.5">
                                  <div className="flex self-stretch justify-start items-start flex-row gap-0.5">
                                    <p className="flex-1 text-[#414651] text-xs  font-semibold">
                                      Monday standup
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF] relative">
                            <div
                              className="flex justify-start items-start flex-col p-1.5 absolute w-[149px] h-[96px]"
                              style={{
                                top: "0px",
                                bottom: "0px",
                                height: "calc(100% - 0px - 0px)",
                                left: "0px",
                                right: "0.14px",
                                width: "calc(100% - 0px - 0.14px)",
                              }}
                            >
                              <div className="flex self-stretch flex-1 justify-start items-start flex-row gap-1 py-1.5 px-2 bg-[#EFF8FF] border-solid border-[#B2DDFF] border rounded-md">
                                <div className="flex flex-1 justify-start items-start flex-col gap-0.5">
                                  <div className="flex self-stretch justify-start items-start flex-row gap-0.5">
                                    <p className="flex-1 text-[#175CD3] text-xs  font-semibold">
                                      Monday standup
                                    </p>
                                  </div>
                                  <p className="self-stretch text-[#1570EF] text-xs ">
                                    9:00 AM
                                  </p>
                                </div>
                              </div>
                            </div>
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                        </div>
                        <div className="flex flex-1 justify-start items-start flex-col">
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF] relative">
                            <div
                              className="flex justify-start items-start flex-col p-1.5 absolute w-[149px] h-[96px]"
                              style={{
                                top: "0px",
                                bottom: "0px",
                                height: "calc(100% - 0px - 0px)",
                                left: "0px",
                                right: "0.14px",
                                width: "calc(100% - 0px - 0.14px)",
                              }}
                            >
                              <div className="flex self-stretch flex-1 justify-start items-start flex-row gap-1 py-1.5 px-2 bg-[#FDF2FA] border-solid border-[#FCCEEE] border rounded-md">
                                <div className="flex flex-1 justify-start items-start flex-col gap-0.5">
                                  <div className="flex self-stretch justify-start items-start flex-row gap-0.5">
                                    <p className="flex-1 text-[#C11574] text-xs  font-semibold">
                                      Monday standup
                                    </p>
                                  </div>
                                  <p className="self-stretch text-[#DD2590] text-xs ">
                                    9:00 AM
                                  </p>
                                </div>
                              </div>
                            </div>
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF] relative">
                            <div
                              className="flex justify-start items-start flex-col p-1.5 absolute w-[149px] h-[144px]"
                              style={{
                                top: "0px",
                                bottom: "0px",
                                height: "calc(100% - 0px - 0px)",
                                left: "0px",
                                right: "0.14px",
                                width: "calc(100% - 0px - 0.14px)",
                              }}
                            >
                              <div className="flex self-stretch flex-1 justify-start items-start flex-row gap-1 py-1.5 px-2 bg-[#F5FFF8] border-solid border-[#D7FEE7] border rounded-md">
                                <div className="flex flex-1 justify-start items-start flex-col gap-0.5">
                                  <div className="flex self-stretch justify-start items-start flex-row gap-0.5">
                                    <p className="flex-1 text-[#009C97] text-xs  font-semibold">
                                      Monday standup
                                    </p>
                                  </div>
                                  <p className="self-stretch text-[#009C97] text-xs ">
                                    9:00 AM
                                  </p>
                                </div>
                              </div>
                            </div>
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                        </div>
                        <div className="flex flex-1 justify-start items-start flex-col">
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF] relative">
                            <div
                              className="flex justify-start items-start flex-col p-1.5 absolute w-[149px] h-[144px]"
                              style={{
                                top: "0px",
                                bottom: "0px",
                                height: "calc(100% - 0px - 0px)",
                                left: "0px",
                                right: "0.14px",
                                width: "calc(100% - 0px - 0.14px)",
                              }}
                            >
                              <div className="flex self-stretch flex-1 justify-start items-start flex-row gap-1 py-1.5 px-2 bg-[#EFF8FF] border-solid border-[#B2DDFF] border rounded-md">
                                <div className="flex flex-1 justify-start items-start flex-col gap-0.5">
                                  <div className="flex self-stretch justify-start items-start flex-row gap-0.5">
                                    <p className="flex-1 text-[#175CD3] text-xs  font-semibold">
                                      Monday standup
                                    </p>
                                  </div>
                                  <p className="self-stretch text-[#1570EF] text-xs ">
                                    9:00 AM
                                  </p>
                                </div>
                              </div>
                            </div>
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF] relative">
                            <div
                              className="flex justify-start items-start flex-col p-1.5 absolute w-[149px] h-[96px]"
                              style={{
                                top: "0px",
                                bottom: "0px",
                                height: "calc(100% - 0px - 0px)",
                                left: "0px",
                                right: "0.14px",
                                width: "calc(100% - 0px - 0.14px)",
                              }}
                            >
                              <div className="flex self-stretch flex-1 justify-start items-start flex-row gap-1 py-1.5 px-2 bg-[#EEF4FF] border-solid border-[#C7D7FE] border rounded-md">
                                <div className="flex flex-1 justify-start items-start flex-col gap-0.5">
                                  <div className="flex self-stretch justify-start items-start flex-row gap-0.5">
                                    <p className="flex-1 text-[#3538CD] text-xs  font-semibold">
                                      Monday standup
                                    </p>
                                  </div>
                                  <p className="self-stretch text-[#444CE7] text-xs ">
                                    9:00 AM
                                  </p>
                                </div>
                              </div>
                            </div>
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF] relative">
                            <div
                              className="flex justify-start items-start flex-col p-1.5 absolute w-[149px] h-[96px]"
                              style={{
                                top: "0px",
                                bottom: "0px",
                                height: "calc(100% - 0px - 0px)",
                                left: "0px",
                                right: "0.14px",
                                width: "calc(100% - 0px - 0.14px)",
                              }}
                            >
                              <div className="flex self-stretch flex-1 justify-start items-start flex-row gap-1 py-1.5 px-2 bg-[#FAFAFA] border-solid border-[#E9EAEB] border rounded-md">
                                <div className="flex flex-1 justify-start items-start flex-col gap-0.5">
                                  <div className="flex self-stretch justify-start items-start flex-row gap-0.5">
                                    <p className="flex-1 text-[#414651] text-xs  font-semibold">
                                      Monday standup
                                    </p>
                                  </div>
                                  <p className="self-stretch text-[#535862] text-xs ">
                                    9:00 AM
                                  </p>
                                </div>
                              </div>
                            </div>
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF] relative">
                            <div
                              className="flex justify-center items-start flex-col p-1.5 absolute w-[149px] h-[192px]"
                              style={{
                                top: "0px",
                                bottom: "0px",
                                height: "calc(100% - 0px - 0px)",
                                left: "0px",
                                right: "0.14px",
                                width: "calc(100% - 0px - 0.14px)",
                              }}
                            >
                              <div className="flex self-stretch flex-1 justify-start items-start flex-row gap-1 py-1.5 px-2 bg-[#FEF6EE] border-solid border-[#F9DBAF] border rounded-md">
                                <div className="flex flex-1 justify-start items-start flex-col gap-0.5">
                                  <div className="flex self-stretch justify-start items-start flex-row gap-0.5">
                                    <p className="flex-1 text-[#B93815] text-xs  font-semibold">
                                      Monday standup
                                    </p>
                                  </div>
                                  <p className="self-stretch text-[#E04F16] text-xs ">
                                    9:00 AM
                                  </p>
                                </div>
                              </div>
                            </div>
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#ffffff]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#ffffff]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                        </div>
                        <div className="flex flex-1 justify-start items-start flex-col">
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#ffffff]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF] relative">
                            <div
                              className="flex justify-start items-start flex-col p-1.5 absolute w-[149px] h-[96px]"
                              style={{
                                top: "0px",
                                bottom: "0px",
                                height: "calc(100% - 0px - 0px)",
                                left: "0px",
                                right: "0.14px",
                                width: "calc(100% - 0px - 0.14px)",
                              }}
                            >
                              <div className="flex self-stretch flex-1 justify-start items-start flex-row gap-1 py-1.5 px-2 bg-[#EDFCF2] border-solid border-[#AAF0C4] border rounded-md">
                                <div className="flex flex-1 justify-start items-start flex-col gap-0.5">
                                  <div className="flex self-stretch justify-start items-start flex-row gap-0.5">
                                    <p className="flex-1 text-[#087443] text-xs  font-semibold">
                                      Monday standup
                                    </p>
                                  </div>
                                  <p className="self-stretch text-[#099250] text-xs ">
                                    9:00 AM
                                  </p>
                                </div>
                              </div>
                            </div>
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                        </div>
                        <div className="flex flex-1 justify-start items-start flex-col">
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF] relative">
                            <div
                              className="flex justify-start items-start flex-col p-1.5 absolute w-[149px] h-[48px]"
                              style={{
                                top: "0px",
                                bottom: "0px",
                                height: "calc(100% - 0px - 0px)",
                                left: "0px",
                                right: "0.14px",
                                width: "calc(100% - 0px - 0.14px)",
                              }}
                            >
                              <div className="flex self-stretch flex-1 justify-start items-start flex-row gap-1 py-1.5 px-2 bg-[#FAFAFA] border-solid border-[#E9EAEB] border rounded-md">
                                <div className="flex flex-1 justify-start items-start flex-col gap-0.5">
                                  <div className="flex self-stretch justify-start items-start flex-row gap-0.5">
                                    <p className="flex-1 text-[#414651] text-xs  font-semibold">
                                      Friday standup
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF] relative">
                            <div
                              className="flex justify-start items-start flex-col p-1.5 absolute w-[149px] h-[96px]"
                              style={{
                                top: "0px",
                                bottom: "0px",
                                height: "calc(100% - 0px - 0px)",
                                left: "0px",
                                right: "0.14px",
                                width: "calc(100% - 0px - 0.14px)",
                              }}
                            >
                              <div className="flex self-stretch flex-1 justify-start items-start flex-row gap-1 py-1.5 px-2 bg-[#F4F3FF] border-solid border-[#D9D6FE] border rounded-md">
                                <div className="flex flex-1 justify-start items-start flex-col gap-0.5">
                                  <div className="flex self-stretch justify-start items-start flex-row gap-0.5">
                                    <p className="flex-1 text-[#5925DC] text-xs  font-semibold">
                                      Monday standup
                                    </p>
                                  </div>
                                  <p className="self-stretch text-[#6938EF] text-xs ">
                                    9:00 AM
                                  </p>
                                </div>
                              </div>
                            </div>
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#ffffff]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF] relative">
                            <div
                              className="flex justify-center items-start flex-col p-1.5 absolute w-[149px] h-[192px]"
                              style={{
                                top: "0px",
                                bottom: "0px",
                                height: "calc(100% - 0px - 0px)",
                                left: "0px",
                                right: "0.14px",
                                width: "calc(100% - 0px - 0.14px)",
                              }}
                            >
                              <div className="flex self-stretch flex-1 justify-start items-start flex-row gap-1 py-1.5 px-2 bg-[#EEF4FF] border-solid border-[#C7D7FE] border rounded-md">
                                <div className="flex flex-1 justify-start items-start flex-col gap-0.5">
                                  <div className="flex self-stretch justify-start items-start flex-row gap-0.5">
                                    <p className="flex-1 text-[#3538CD] text-xs  font-semibold">
                                      Monday standup
                                    </p>
                                  </div>
                                  <p className="self-stretch text-[#444CE7] text-xs ">
                                    9:00 AM
                                  </p>
                                </div>
                              </div>
                            </div>
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                        </div>
                        <div className="flex flex-1 justify-start items-start flex-col">
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF] relative">
                            <div
                              className="flex justify-start items-start flex-col p-1.5 absolute w-[149px] h-[48px]"
                              style={{
                                top: "0px",
                                bottom: "0px",
                                height: "calc(100% - 0px - 0px)",
                                left: "0px",
                                right: "0.14px",
                                width: "calc(100% - 0px - 0.14px)",
                              }}
                            >
                              <div className="flex self-stretch flex-1 justify-start items-start flex-row gap-1 py-1.5 px-2 bg-[#FAFAFA] border-solid border-[#E9EAEB] border rounded-md">
                                <div className="flex flex-1 justify-start items-start flex-col gap-0.5">
                                  <div className="flex self-stretch justify-start items-start flex-row gap-0.5">
                                    <p className="flex-1 text-[#414651] text-xs  font-semibold">
                                      Monday standup
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                        </div>
                        <div className="flex flex-1 justify-start items-start flex-col">
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF] relative">
                            <div
                              className="flex justify-start items-start flex-col p-1.5 absolute w-[149px] h-[96px]"
                              style={{
                                top: "0px",
                                bottom: "0px",
                                height: "calc(100% - 0px - 0px)",
                                left: "0px",
                                right: "0.14px",
                                width: "calc(100% - 0px - 0.14px)",
                              }}
                            >
                              <div className="flex self-stretch flex-1 justify-start items-start flex-row gap-1 py-1.5 px-2 bg-[#FEFBE8] border-solid border-[#FEEE95] border rounded-md">
                                <div className="flex flex-1 justify-start items-start flex-col gap-0.5">
                                  <div className="flex self-stretch justify-start items-start flex-row gap-0.5">
                                    <p className="flex-1 text-[#A15C07] text-xs  font-semibold">
                                      Monday standup
                                    </p>
                                  </div>
                                  <p className="self-stretch text-[#CA8504] text-xs ">
                                    9:00 AM
                                  </p>
                                </div>
                              </div>
                            </div>
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b border-r h-[48px]"></div>
                          </div>
                        </div>
                        <div
                          className="absolute"
                          style={{
                            right: "0px",
                            width: "16px",
                            top: "40px",
                            bottom: "0px",
                            height: "calc(100% - 40px - 0px)",
                          }}
                        >
                          <svg
                            width="16"
                            height="776"
                            viewBox="0 0 16 776"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              opacity="0.15"
                              d="M8 3.5C5.51472 3.5 3.5 5.51473 3.5 8.00001V412C3.5 414.485 5.51472 416.5 8 416.5C10.4853 416.5 12.5 414.485 12.5 412V8C12.5 5.51472 10.4853 3.5 8 3.5Z"
                              fill="black"
                              stroke="white"
                            />
                          </svg>
                        </div>
                        <div
                          className="flex justify-start items-center flex-row gap-1 absolute w-[1116px]"
                          style={{
                            top: "604px",
                            height: "18px",
                            left: "0px",
                            right: "0px",
                            width: "calc(100% - 0px - 0px)",
                          }}
                        >
                          <p className="text-[#009C97] text-xs  text-right font-medium">
                            2:20 PM
                          </p>
                          <svg
                            width="1048"
                            height="8"
                            viewBox="0 0 1048 8"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <circle cx="4" cy="4" r="4" fill="#009C97" />
                            <path
                              fillRule="evenodd"
                              clipRule="evenodd"
                              d="M1048 4C1048 4.27614 1047.78 4.5 1047.5 4.5H6.5C6.22386 4.5 6 4.27614 6 4C6 3.72386 6.22383 3.5 6.49997 3.5H1047.5C1047.78 3.5 1048 3.72386 1048 4Z"
                              fill="#009C97"
                            />
                          </svg>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="flex self-stretch flex-1 justify-start items-start flex-col relative">
                      <div className="flex self-stretch flex-1 justify-start items-start flex-row pt-2 relative">
                        <div className="flex justify-start items-start flex-col">
                          <div
                            className="flex justify-start items-start flex-col bg-[#FDFDFD] border-solid border-[#E9EAEB]  w-[72px] h-[96px] relative"
                            style={{ width: "72px" }}
                          >
                            <span
                              className="text-[#717680] text-xs font-['Inter'] text-right font-medium absolute"
                              style={{
                                right: "8px",
                                width: "30px",
                                top: "-8px",
                                height: "18px",
                              }}
                            >
                              8 AM
                            </span>
                          </div>
                          <div
                            className="flex justify-start items-start flex-col bg-[#FDFDFD] border-solid border-[#E9EAEB] border-r  w-[72px] h-[96px] relative"
                            style={{ width: "72px" }}
                          >
                            <span
                              className="text-[#717680] text-xs font-['Inter'] text-right font-medium absolute"
                              style={{
                                right: "8px",
                                width: "30px",
                                top: "-8px",
                                height: "18px",
                              }}
                            >
                              9 AM
                            </span>
                          </div>
                          <div
                            className="flex justify-start items-start flex-col bg-[#FDFDFD] border-solid border-[#E9EAEB] border-r w-[72px] h-[96px] relative"
                            style={{ width: "72px" }}
                          >
                            <span
                              className="text-[#717680] text-xs font-['Inter'] text-right font-medium absolute"
                              style={{
                                right: "8px",
                                width: "36px",
                                top: "-8px",
                                height: "18px",
                              }}
                            >
                              10 AM
                            </span>
                          </div>
                          <div
                            className="flex justify-start items-start flex-col bg-[#FDFDFD] border-solid border-[#E9EAEB] border-r w-[72px] h-[96px] relative"
                            style={{ width: "72px" }}
                          >
                            <span
                              className="text-[#717680] text-xs font-['Inter'] text-right font-medium absolute"
                              style={{
                                right: "8px",
                                width: "34px",
                                top: "-8px",
                                height: "18px",
                              }}
                            >
                              11 AM
                            </span>
                          </div>
                          <div
                            className="flex justify-start items-start flex-col bg-[#FDFDFD] border-solid border-[#E9EAEB] border-r w-[72px] h-[96px] relative"
                            style={{ width: "72px" }}
                          >
                            <span
                              className="text-[#717680] text-xs font-['Inter'] text-right font-medium absolute"
                              style={{
                                right: "8px",
                                width: "35px",
                                top: "-8px",
                                height: "18px",
                              }}
                            >
                              12 PM
                            </span>
                          </div>
                          <div
                            className="flex justify-start items-start flex-col bg-[#FDFDFD] border-solid border-[#E9EAEB] border-r w-[72px] h-[96px] relative"
                            style={{ width: "72px" }}
                          >
                            <span
                              className="text-[#717680] text-xs font-['Inter'] text-right font-medium absolute"
                              style={{
                                right: "8px",
                                width: "28px",
                                top: "-8px",
                                height: "18px",
                              }}
                            >
                              1 PM
                            </span>
                          </div>
                          <div
                            className="flex justify-start items-start flex-col bg-[#FDFDFD] border-solid border-[#E9EAEB] border-r w-[72px] h-[96px] relative"
                            style={{ width: "72px" }}
                          >
                            <span
                              className="text-[#717680] text-xs font-['Inter'] text-right font-medium absolute"
                              style={{
                                right: "8px",
                                width: "29px",
                                top: "-8px",
                                height: "18px",
                              }}
                            >
                              2 PM
                            </span>
                          </div>
                          <div
                            className="flex justify-start items-start flex-col bg-[#FDFDFD] border-solid border-[#E9EAEB] border-r w-[72px] h-[96px] relative"
                            style={{ width: "72px" }}
                          >
                            <span
                              className="text-[#717680] text-xs font-['Inter'] text-right font-medium absolute"
                              style={{
                                right: "8px",
                                width: "30px",
                                top: "-8px",
                                height: "18px",
                              }}
                            >
                              3 PM
                            </span>
                          </div>
                          <div
                            className="flex justify-start items-start flex-col bg-[#FDFDFD] border-solid border-[#E9EAEB] border-r w-[72px] h-[96px] relative"
                            style={{ width: "72px" }}
                          >
                            <span
                              className="text-[#717680] text-xs font-['Inter'] text-right font-medium absolute"
                              style={{
                                right: "8px",
                                width: "30px",
                                top: "-8px",
                                height: "18px",
                              }}
                            >
                              4 PM
                            </span>
                          </div>
                          <div
                            className="flex justify-start items-start flex-col bg-[#FDFDFD] border-solid border-[#E9EAEB] border-r w-[72px] h-[96px] relative"
                            style={{ width: "72px" }}
                          >
                            <span
                              className="text-[#717680] text-xs font-['Inter'] text-right font-medium absolute"
                              style={{
                                right: "8px",
                                width: "30px",
                                top: "-8px",
                                height: "18px",
                              }}
                            >
                              5 PM
                            </span>
                          </div>
                        </div>
                        <div className="flex flex-1 justify-start items-start flex-col">
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF] relative">
                            <div
                              className="flex justify-start items-start flex-col p-1.5 absolute w-[149px] h-[48px]"
                              style={{
                                top: "0px",
                                bottom: "0px",
                                height: "calc(100% - 0px - 0px)",
                                left: "0px",
                                right: "0.14px",
                                width: "calc(100% - 0px - 0.14px)",
                              }}
                            >
                              <div className="flex self-stretch flex-1 justify-start items-start flex-row gap-1 py-1.5 px-2 bg-[#FAFAFA] border-solid border-[#E9EAEB] border rounded-md">
                                <div className="flex flex-1 justify-start items-start flex-col gap-0.5">
                                  <div className="flex self-stretch justify-start items-start flex-row gap-0.5">
                                    <p className="flex-1 text-[#414651] text-xs font-['Inter'] font-semibold">
                                      Monday standup
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF] relative">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                        </div>
                        <div className="flex flex-1 justify-start items-start flex-col">
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF] relative">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF] relative">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                        </div>
                        <div className="flex flex-1 justify-start items-start flex-col">
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF] relative">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF] relative">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF] relative">
                            <div
                              className="flex justify-start items-start flex-col p-1.5 absolute w-[149px] h-[96px]"
                              style={{
                                top: "0px",
                                bottom: "0px",
                                height: "calc(100% - 0px - 0px)",
                                left: "0px",
                                right: "0.14px",
                                width: "calc(100% - 0px - 0.14px)",
                              }}
                            >
                              <div className="flex self-stretch flex-1 justify-start items-start flex-row gap-1 py-1.5 px-2 bg-[#FAFAFA] border-solid border-[#E9EAEB] border rounded-md">
                                <div className="flex flex-1 justify-start items-start flex-col gap-0.5">
                                  <div className="flex self-stretch justify-start items-start flex-row gap-0.5">
                                    <p className="flex-1 text-[#414651] text-xs font-['Inter'] font-semibold">
                                      Monday standup
                                    </p>
                                  </div>
                                  <p className="self-stretch text-[#535862] text-xs font-['Inter']">
                                    9:00 AM
                                  </p>
                                </div>
                              </div>
                            </div>
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF] relative">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                        </div>
                        <div className="flex flex-1 justify-start items-start flex-col">
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF] relative">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                        </div>
                        <div className="flex flex-1 justify-start items-start flex-col">
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF] relative">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF] relative">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF] relative">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                        </div>
                        <div className="flex flex-1 justify-start items-start flex-col">
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF] relative">
                            <div
                              className="flex justify-start items-start flex-col p-1.5 absolute w-[149px] h-[48px]"
                              style={{
                                top: "0px",
                                bottom: "0px",
                                height: "calc(100% - 0px - 0px)",
                                left: "0px",
                                right: "0.14px",
                                width: "calc(100% - 0px - 0.14px)",
                              }}
                            >
                              <div className="flex self-stretch flex-1 justify-start items-start flex-row gap-1 py-1.5 px-2 bg-[#FAFAFA] border-solid border-[#E9EAEB] border rounded-md">
                                <div className="flex flex-1 justify-start items-start flex-col gap-0.5">
                                  <div className="flex self-stretch justify-start items-start flex-row gap-0.5">
                                    <p className="flex-1 text-[#414651] text-xs font-['Inter'] font-semibold">
                                      Monday standup
                                    </p>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                        </div>
                        <div className="flex flex-1 justify-start items-start flex-col">
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>

                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF] relative">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                          <div className="flex self-stretch justify-start items-start flex-col bg-[#FFFFFF]">
                            <div className="flex self-stretch justify-start items-start flex-col p-2 border-solid border-[#E9EAEB] border-b  h-[48px]"></div>
                          </div>
                        </div>
                        <div
                          className="absolute"
                          style={{
                            right: "0px",
                            width: "16px",
                            top: "40px",
                            bottom: "0px",
                            height: "calc(100% - 40px - 0px)",
                          }}
                        >
                          <svg
                            width="16"
                            height="776"
                            viewBox="0 0 16 776"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              opacity="0.15"
                              d="M8 3.5C5.51472 3.5 3.5 5.51473 3.5 8.00001V412C3.5 414.485 5.51472 416.5 8 416.5C10.4853 416.5 12.5 414.485 12.5 412V8C12.5 5.51472 10.4853 3.5 8 3.5Z"
                              fill="black"
                              stroke="white"
                            />
                          </svg>
                        </div>
                        <div
                          className="flex justify-start items-center flex-row gap-1 absolute w-[1116px]"
                          style={{
                            top: "604px",
                            height: "18px",
                            left: "0px",
                            right: "0px",
                            width: "calc(100% - 0px - 0px)",
                          }}
                        >
                          <p className="text-[#009C97] text-xs font-['Inter'] text-right font-medium">
                            2:20 PM
                          </p>
                          <svg
                            width="1048"
                            height="8"
                            viewBox="0 0 1048 8"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <circle cx="4" cy="4" r="4" fill="#009C97" />
                            <path
                              fillRule="evenodd"
                              clipRule="evenodd"
                              d="M1048 4C1048 4.27614 1047.78 4.5 1047.5 4.5H6.5C6.22386 4.5 6 4.27614 6 4C6 3.72386 6.22383 3.5 6.49997 3.5H1047.5C1047.78 3.5 1048 3.72386 1048 4Z"
                              fill="#009C97"
                            />
                          </svg>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      ;
    </div>
  );
};

export default Calender;
