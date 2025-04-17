import React, { useState } from "react";
import { AiOutlinePlus } from "react-icons/ai";

function CandidateEditNotfication() {
  const options = ["Push", "Email", "SMS"];
  const [notificationSettings, setNotificationSettings] = useState({
    PushStatus: false,
    EmailStatus: false,
    SmsStattus: false,

    PushAlert: false,
    EmailAlert: false,
    SmsAlert: false,

    PushChat: false,
    EmailChat: false,
    SmsChat: false,
  });

  return (
    <div className="flex flex-wrap self-stretch justify-start items-start flex-row gap-y-4 gap-x-8">
      <div className="min-w-[200px] max-w-[280px] flex flex-1 justify-start items-start flex-col">
        <div className="flex justify-start items-center flex-row gap-0.5">
          <span className="text-[#414651] text-sm  font-semibold">
            Notification settings
          </span>
        </div>
        <p className="self-stretch text-[#535862] text-sm ">
          We may still send you important notifications about your account
          outside of your notification settings.
        </p>
      </div>
      <div className="min-w-[560px] max-w-[720px] flex flex-1 justify-start items-start flex-col bg-[#FFFFFF] border-solid border-[#E9EAEB] border rounded-xl shadow-[_0px_1px_2px_0px_rgba(10,13,18,0.05)]">
        <div className="flex self-stretch justify-start items-start flex-col gap-6 p-[24px]">
          <form action="" className="w-full flex items-start gap-5 flex-col">
            <div className="flex items-start w-full border border-b-gray-200 pb-6">
              <h2 className="text-gray-800 text-sm font-semibold w-2/3 ">
                Job Status
              </h2>
              <div className="flex flex-col items-start gap-4">
                {options.map((option) => {
                  const key = `${option}Status`;
                  return (
                    <div key={key} className="flex items-center gap-3">
                      <div
                        onClick={() =>
                          setNotificationSettings((prev) => ({
                            ...prev,
                            [key]: !prev[key],
                          }))
                        }
                        className={`w-10 h-5 rounded-full shadow-sm relative transition-colors duration-300 ease-in-out ${
                          notificationSettings[key]
                            ? "bg-[#19BFB7]"
                            : "bg-gray-100"
                        } px-[3px] cursor-pointer`}
                      >
                        <span
                          className={`rounded-full w-3 h-3 transition-transform duration-200 bg-white ${
                            notificationSettings[key]
                              ? "translate-x-5"
                              : "translate-x-0"
                          } shadow-sm absolute -translate-y-1/2 top-1/2`}
                        ></span>
                      </div>
                      <p className="text-gray-800 text-sm font-semibold">
                        {option}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/*  */}

            <div className="flex items-start w-full border border-b-gray-200 pb-6">
              <h2 className="text-gray-800 text-sm font-semibold w-2/3 ">
                Job Alert
              </h2>
              <div className="flex flex-col items-start gap-4">
                {options.map((option) => {
                  const key = `${option}Alert`;
                  return (
                    <div key={key} className="flex items-center gap-3">
                      <div
                        onClick={() =>
                          setNotificationSettings((prev) => ({
                            ...prev,
                            [key]: !prev[key],
                          }))
                        }
                        className={`w-10 h-5 rounded-full shadow-sm relative transition-colors duration-300 ease-in-out ${
                          notificationSettings[key]
                            ? "bg-[#19BFB7]"
                            : "bg-gray-100"
                        } px-[3px] cursor-pointer`}
                      >
                        <span
                          className={`rounded-full w-3 h-3 transition-transform duration-200 bg-white ${
                            notificationSettings[key]
                              ? "translate-x-5"
                              : "translate-x-0"
                          } shadow-sm absolute -translate-y-1/2 top-1/2`}
                        ></span>
                      </div>
                      <p className="text-gray-800 text-sm font-semibold">
                        {option}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/*  */}

            <div className="flex items-start w-full ">
              <h2 className="text-gray-800 text-sm font-semibold w-2/3 ">
                Chat
              </h2>
              <div className="flex flex-col items-start gap-4">
                {options.map((option) => {
                  const key = `${option}Chat`;
                  return (
                    <div key={key} className="flex items-center gap-3">
                      <div
                        onClick={() =>
                          setNotificationSettings((prev) => ({
                            ...prev,
                            [key]: !prev[key],
                          }))
                        }
                        className={`w-10 h-5 rounded-full shadow-sm relative transition-colors duration-300 ease-in-out ${
                          notificationSettings[key]
                            ? "bg-[#19BFB7]"
                            : "bg-gray-100"
                        } px-[3px] cursor-pointer`}
                      >
                        <span
                          className={`rounded-full w-3 h-3 transition-transform duration-200 bg-white ${
                            notificationSettings[key]
                              ? "translate-x-5"
                              : "translate-x-0"
                          } shadow-sm absolute -translate-y-1/2 top-1/2`}
                        ></span>
                      </div>
                      <p className="text-gray-800 text-sm font-semibold">
                        {option}
                      </p>
                    </div>
                  );
                })}
              </div>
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
          <div className="flex items-center justify-end w-full gap-3 px-6">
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
  );
}

export default CandidateEditNotfication;
