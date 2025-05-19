import { useRef, useState } from "react";
import Avatar2 from "../../../assets/Avatar7.png";
import { useNavigate } from "react-router-dom";

function AddUserManagement() {
  const [notificationSettings, setNotificationSettings] = useState({
    schedule: false,
    timeTracking: false,
    notes: false,
    jobCosting: false,
    requests: false,
    jobs: false,
    reports: false,
  });

  const initialSections = [
    {
      id: "schedule",
      label: "Schedule",
      enabled: true,
      options: [
        "View their own schedule",
        "View and complete their own schedule",
        "Edit their own schedule",
        "Edit everyone's schedule",
        "Edit and delete everyone's schedule",
      ],
      selectedIndex: 2,
    },
    {
      id: "timeTracking",
      label: "Time tracking and timesheets",
      enabled: true,
      options: [
        "View and record their own",
        "View, record, and edit their own",
        "View, record, and edit everyone's",
      ],
      selectedIndex: 0,
    },
    {
      id: "Notes",
      label: "Notes",
      description:
        "Includes all notes across Jobber. You can hide notes for a feature by turning off permissions for that feature.",
      enabled: true,
      options: [
        "View notes on jobs and visits only",
        "View all notes",
        "View and edit all",
        "View, edit, and delete all",
      ],
      selectedIndex: 0,
    },
    {
      id: "JobCosting",
      label: "Job costing",
      description:
        "Show job profit by tracking revenue and costs from line items, labor, and expenses.",
      p: "Turn on show pricing, timesheets, expenses, and jobs to give access to job costing.",
      enabled: true,
      selectedIndex: 0,
    },
    {
      id: "Requests",
      label: "Requests",
      enabled: true,
      description: "Includes access to all client custom fields",
      options: [
        "View only",
        "View, create, and edit",
        "View, create, edit, and delete",
      ],
      selectedIndex: 0,
    },
    {
      id: "Jobs",
      label: "Jobs",
      enabled: true,
      options: [
        "View only",
        "View, create, and edit",
        "View, create, edit, and delete",
      ],
      selectedIndex: 0,
    },
    {
      id: "Reports",
      label: "Reports",
      enabled: true,
      description:
        "Users will only be able to see reports available to them based on their other permissions.",
      selectedIndex: 0,
    },
  ];

  const [sections, setSections] = useState(initialSections);
  const navigate = useNavigate();

  const toggleSection = (id) => {
    setSections((prev) =>
      prev.map((s) => (s.id === id ? { ...s, enabled: !s.enabled } : s))
    );
  };

  const handleOptionChange = (sectionId, optionIndex) => {
    setSections((prev) =>
      prev.map((s) =>
        s.id === sectionId ? { ...s, selectedIndex: optionIndex } : s
      )
    );
  };

  const fileInputRef = useRef(null);
  const handleDivClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };
  return (
    <div>
      <div className="mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">
              User Management
            </h1>
            <p className="mt-1 text-sm text-gray-600">
              Here is a complete overview of your users.
            </p>
          </div>
          <button
            // onClick={() => navigate("/create_jobs")}
            className="px-4 py-2 flex items-center cursor-pointer gap-2 text-white bg-[#19bfb7] rounded-lg hover:bg-[#18ada6]"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 6v6m0 0v6m0-6h6m-6 0H6"
              />
            </svg>
            Save User
          </button>
        </div>
      </div>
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
            <div className="flex justify-start items-start flex-col gap-1.5 w-full">
              <div className="flex justify-start items-start flex-row gap-0.5">
                <span className="text-[#414651] text-sm  font-medium">
                  Email
                </span>
                <span className="text-[#009C97] text-sm  font-medium">*</span>
              </div>
              <div className="flex self-stretch justify-start items-center flex-row gap-2 py-2.5 px-3.5 bg-[#FFFFFF] border-solid border-[#D5D7DA] border rounded-lg shadow-[_0px_1px_2px_0px_rgba(10,13,18,0.05)]">
                <input
                  type="email"
                  placeholder="Email address.."
                  className=" outline-none w-full text-gray-600"
                />
              </div>
            </div>
            <div className="flex justify-start items-start flex-col gap-1.5 w-full">
              <div className="flex justify-start items-start flex-row gap-0.5">
                <span className="text-[#414651] text-sm  font-medium">
                  Loacatiion
                </span>
                <span className="text-[#009C97] text-sm  font-medium">*</span>
              </div>
              <div className="flex self-stretch justify-start items-center flex-row gap-2 py-2.5 px-3.5 bg-[#FFFFFF] border-solid border-[#D5D7DA] border rounded-lg shadow-[_0px_1px_2px_0px_rgba(10,13,18,0.05)]">
                <input
                  type="text"
                  placeholder="Enter your address.."
                  className=" outline-none w-full text-gray-600"
                />
              </div>
            </div>
            <div className="flex self-stretch justify-start items-start flex-col gap-1.5">
              <div className="flex self-stretch justify-start items-start flex-col gap-1.5">
                <div className="flex justify-start items-start flex-row gap-0.5">
                  <span className="text-[#414651] text-sm  font-medium">
                    Phone Number
                  </span>
                  <span className="text-[#009C97] text-sm  font-medium">*</span>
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
      <div className="self-stretch bg-[#E9EAEB] h-px my-10"></div>

      <div className="flex flex-wrap self-stretch justify-start items-start flex-row gap-y-4 gap-x-8">
        <div className="min-w-[200px] max-w-[280px] flex flex-1 justify-start items-start flex-col">
          <div className="flex justify-start items-center flex-row gap-0.5">
            <span className="text-[#414651] text-sm  font-semibold">
              Permissions
            </span>
          </div>
          <p className="self-stretch text-[#535862] text-sm ">
            Manage what this user can do on the platform
          </p>
        </div>
        <div className="min-w-[320px] max-w-[720px] flex flex-1 justify-start items-start flex-col bg-[#FFFFFF] border-solid border-[#E9EAEB] border rounded-xl shadow-[_0px_1px_2px_0px_rgba(10,13,18,0.05)]">
          <div className="flex self-stretch justify-start items-start flex-col gap-6 p-[24px]">
            <form action="" className="w-full flex items-start gap-5 flex-col">
              <div className=" w-full flex flex-col gap-5">
                {/* <div className="flex  justify-start items-start flex-col gap-1.5">
                  <div className="flex justify-between items-center w-full ">
                    <h2 className="text-gray-800 text-lg font-semibold">
                      Schedule
                    </h2>
                    <div
                      onClick={() =>
                        setNotificationSettings((prev) => ({
                          Schedule: !prev.Schedule,
                        }))
                      }
                      className={`w-10 h-5 rounded-full shadow-sm relative transition-colors duration-300 ease-in-out ${
                        notificationSettings.Schedule
                          ? "bg-[#19BFB7]"
                          : "bg-gray-100"
                      } px-[3px] cursor-pointer`}
                    >
                      <span
                        className={`rounded-full w-3 h-3 transition-transform duration-200 bg-white ${
                          notificationSettings.Schedule
                            ? "translate-x-5"
                            : "translate-x-0"
                        } shadow-sm absolute -translate-y-1/2 top-1/2`}
                      ></span>
                    </div>
                  </div>
                  <div className="flex gap-2 items-center justify-start">
                    <div
                      className={`w-5 h-5 flex items-center justify-center bg-red-500 border border-gray-200 rounded-full cursor-pointer `}
                    >
                      <span className="bg-white w-2 h-2 rounded-full"></span>
                    </div>
                    <p className="text-gray-800">View their own schedule</p>
                    <br />
                  </div>
                </div> */}

                {sections.map((section) => (
                  <div
                    key={section.id}
                    className=" flex flex-col gap-2 border-b border-gray-200 pb-4 last:border-b-0"
                  >
                    <div className="flex justify-between items-center w-full ">
                      <label className="text-gray-800 text-lg font-semibold">
                        {section.label}
                      </label>
                      {/* <input
                        type="checkbox"
                        checked={section.enabled}
                        onChange={() => toggleSection(section.id)}
                      /> */}
                      <div
                        onClick={() =>
                          setNotificationSettings((prev) => ({
                            ...prev,
                            [section.id]: !prev[section.id],
                          }))
                        }
                        onChange={() => toggleSection(section.id)}
                        className={`w-10 h-5 rounded-full shadow-sm relative transition-colors duration-300 ease-in-out ${
                          notificationSettings[section.id]
                            ? "bg-[#19BFB7]"
                            : "bg-gray-100"
                        } px-[3px] cursor-pointer`}
                      >
                        <span
                          className={`rounded-full w-3 h-3 transition-transform duration-200 bg-white ${
                            notificationSettings[section.id]
                              ? "translate-x-5"
                              : "translate-x-0"
                          } shadow-sm absolute -translate-y-1/2 top-1/2`}
                        ></span>
                      </div>
                    </div>

                    {section.description && (
                      <p className="text-gray-500 font-semibold text-sm">
                        {section.description}
                      </p>
                    )}
                    {section.p && (
                      <p className="text-gray-400 font-semibold text-sm">
                        {section.p}
                      </p>
                    )}

                    {section.enabled && (
                      <div style={{ marginTop: "8px" }}>
                        {section.options?.map((option, index) => (
                          <label
                            key={index}
                            className="text-gray-800 flex items-center gap-2"
                          >
                            <input
                              type="radio"
                              name={section.id}
                              checked={section.selectedIndex === index}
                              onChange={() =>
                                handleOptionChange(section.id, index)
                              }
                            />
                            {option}
                          </label>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </form>
          </div>
          <div className="flex self-stretch justify-start items-center flex-col gap-4 pb-4 border-t border-gray-200 pt-4">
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
    </div>
  );
}

export default AddUserManagement;
