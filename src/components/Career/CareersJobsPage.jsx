import React from "react";
import { FiSearch, FiMapPin, FiFilter } from "react-icons/fi";

const jobs = [
  {
    title: "Senior Architect",
    location: "Mumbai",
    experience: "5–8 years",
    worksite: "On-site",
    orgUnit: "Design & Planning",
    function: "Architecture",
    posted: "2 days ago",
  },
  {
    title: "Project Manager",
    location: "Delhi",
    experience: "7–10 years",
    worksite: "Hybrid",
    orgUnit: "Project Management",
    function: "Construction Management",
    posted: "5 days ago",
  },
  {
    title: "Civil Engineer",
    location: "Bangalore",
    experience: "3–5 years",
    worksite: "On-site",
    orgUnit: "Engineering",
    function: "Civil Engineering",
    posted: "1 week ago",
  },
  {
    title: "Sales Executive",
    location: "Pune",
    experience: "2–4 years",
    worksite: "On-site",
    orgUnit: "Sales & Marketing",
    function: "Sales",
    posted: "3 days ago",
  },
  {
    title: "Interior Designer",
    location: "Hyderabad",
    experience: "4–6 years",
    worksite: "Hybrid",
    orgUnit: "Design & Planning",
    function: "Interior Design",
    posted: "1 day ago",
  },
  {
    title: "HR Manager",
    location: "Mumbai",
    experience: "5–7 years",
    worksite: "On-site",
    orgUnit: "Human Resources",
    function: "Human Resources",
    posted: "4 days ago",
  },
  {
    title: "Financial Analyst",
    location: "Delhi",
    experience: "3–5 years",
    worksite: "Remote",
    orgUnit: "Finance",
    function: "Finance & Accounting",
    posted: "6 days ago",
  },
  {
    title: "Marketing Manager",
    location: "Bangalore",
    experience: "6–9 years",
    worksite: "Hybrid",
    orgUnit: "Sales & Marketing",
    function: "Marketing",
    posted: "2 days ago",
  },
];

const CareersJobsPage = () => {
  return (
    <section className="bg-gray-100 min-h-screen py-12 px-14">
      <div className="max-w-7xl mx-auto  bg-white">

        {/* HEADER */}
        <div className="bg-white p-5  flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 flex items-center justify-center rounded bg-red-100 text-red-600">
              🧰
            </span>
            <h2 className="font-semibold text-gray-900">All Jobs</h2>
          </div>

          <button className="flex items-center gap-2 text-sm text-gray-600 border px-3 py-1.5 rounded">
            <FiFilter />
            Hide Filters
          </button>
        </div>

        {/* SEARCH */}
        <div className="bg-white rounded-md shadow-sm p-5 mb-6">
          <div className="relative">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search jobs by title, location, or keywords..."
              className="w-full pl-10 pr-4 py-2 border rounded text-sm focus:outline-none focus:ring-1 focus:ring-red-500"
            />
          </div>

          {/* FILTERS */}
          <div className="mt-6 border border-gray-200 rounded-md p-4 bg-gray-100">
            <h4 className="text-xs font-semibold text-gray-700 mb-4 ">
              FILTER BY
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input className="border p-2 text-sm rounded" placeholder="Min Exp (Years)" />
              <input className="border p-2 text-sm rounded" placeholder="Max Exp (Years)" />
              <input className="border p-2 text-sm rounded" placeholder="Worksite" />
              <input className="border p-2 text-sm rounded" placeholder="Org Unit" />
              <input className="border p-2 text-sm rounded" placeholder="Functional Area" />

              <div className="flex items-end">
                <button className="ml-auto text-sm border px-4 py-2 rounded text-gray-600">
                  Clear Filters
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* JOB LIST */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {jobs.map((job, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-md p-6 flex flex-col justify-between"
            >
              {/* Top Content */}
              <div>
                {/* Title */}
                <h3 className="text-lg font-semibold text-gray-900">
                  {job.title}
                </h3>

                {/* Location */}
                <div className="flex items-center gap-2 text-sm text-gray-500 mt-2">
                  <FiMapPin className="text-gray-400" />
                  <span>{job.location}</span>
                </div>

                {/* Job Meta */}
                <div className="mt-6 space-y-3 text-sm text-gray-700">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Experience:</span>
                    <span className="font-medium">{job.experience}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-500">Worksite:</span>
                    <span className="font-medium">{job.worksite}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-500">Org Unit:</span>
                    <span className="font-medium">{job.orgUnit}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-gray-500">Function:</span>
                    <span className="font-medium">{job.function}</span>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="mt-6 pt-4 border-t border-gray-200 flex items-center justify-between">
                <span className="text-sm text-gray-400">{job.posted}</span>

                <button className="bg-red-600 hover:bg-red-700 text-white text-sm px-5 py-2 rounded">
                  Apply Now
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default CareersJobsPage;
