import React, { useState } from "react";
import lightIcon from "../../assets/icons/lightIcon.svg";
import ProfileProgress from "../common/ProfileProgress";
import StatCard from "../common/StateCard";

function CandidateDashboard() {
  const [stats, setStats] = useState({
    activeJobs: { count: 2420, change: 40 },
    shortlisted: { count: 1210, change: -10 },
    timeToHire: { count: 64, change: 20 },
  });

  return (
    <section className="flex flex-col gap-10">
      <div className="flex justify-between items-start">
        <div className="flex gap-4 items-center">
          <div>
            <ProfileProgress />
          </div>

          <div className="flex flex-col gap-1 items-start">
            <h2 className="text-gray-800 font-semibold text-2xl">
              Welcome back, Olivia
            </h2>
            <p className="text-gray-400 text-sm font-medium">
              Here is a complete overview of your jobs.
            </p>
            <button className="mt-4 flex items-center gap-2 px-2 py-1.5 border border-gray-300 rounded-md text-gray-500 text-xs font-bold hover:bg-gray-100 transition duration-200 cursor-pointer">
              <img src={lightIcon} alt="lightIcon" className="w-4 h-4" />
              Add your credentials
            </button>
          </div>
        </div>

        <div className="flex gap-3 items-center">
          <butoon className="text-gray-700 px-3 py-2 border text-sm font-semibold border-gray-300 rounded-lg cursor-pointer">
            Edit Profile
          </butoon>
          <butoon className="text-white px-3 py-2 bg-[#19BFB7] text-sm font-semibold rounded-lg cursor-pointer">
            Browse Jobs
          </butoon>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2 gap-6 mb-6">
        <StatCard
          title="Total Jobs Applied"
          count={stats.activeJobs.count}
          change={stats.activeJobs.change}
          trend="M0 45L20 35L40 40L60 30L80 35L100 25L120 30L140 20L160 25L180 15L200 20"
        />
        <StatCard
          title="Active Job Applications"
          count={stats.shortlisted.count}
          change={stats.shortlisted.change}
          trend="M0 20L20 25L40 20L60 25L80 30L100 25L120 30L140 35L160 40L180 45L200 50"
        />
        <StatCard
          title="Response Rate"
          count={
            stats.timeToHire.weeks
              ? `${stats.timeToHire.weeks}`
              : stats.timeToHire.count
          }
          change={stats.timeToHire.change}
          trend="M0 30L20 25L40 35L60 30L80 40L100 35L120 45L140 40L160 50L180 45L200 55"
          suffix="%"
        />
      </div>
    </section>
  );
}

export default CandidateDashboard;
