import { useEffect } from "react";
import { AiOutlineClose } from "react-icons/ai";
import { FiBriefcase, FiMapPin, FiClock } from "react-icons/fi";

const JobApplicationModal = ({ onClose }) => {
  /* Lock background scroll */
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    // API integration goes here
    console.log("Form submitted");
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
      role="dialog"
      aria-modal="true"
    >
      {/* Modal */}
      <div className="w-full max-w-5xl h-[85vh] bg-white shadow-xl overflow-hidden">
        
        {/* Header */}
        <div className="relative bg-gradient-to-r from-red-600 to-red-500 text-white px-6 py-5">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-4">
              <div className="bg-white/20 p-2 rounded-md">
                <FiBriefcase size={22} />
              </div>

              <div>
                <h2 className="text-sm font-semibold">Job Application</h2>
                <p className="text-xs opacity-90">
                  EVOS Buildcon Careers
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="text-white hover:opacity-80"
              aria-label="Close modal"
            >
              <AiOutlineClose size={22} />
            </button>
          </div>

          {/* Applying For */}
          <div className="mt-5 bg-white/15 rounded-md px-4 py-2">
            <p className="text-xs opacity-90">Applying for</p>
            <h3 className="text-lg font-semibold mt-1">
              Project Manager
            </h3>

            <div className="flex items-center gap-4 mt-2 text-xs opacity-90">
              <span className="flex items-center gap-1">
                <FiMapPin /> Delhi
              </span>
              <span className="flex items-center gap-1">
                <FiClock /> 7–10 years
              </span>
            </div>
          </div>
        </div>

        {/* Scrollable Body */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col h-[calc(85vh-190px)]"
        >
          <div className="flex-1 overflow-y-auto px-6 py-6">
            
            {/* Section 1 */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-red-100 text-red-600 text-sm font-semibold px-2 py-0.5 rounded">
                  1
                </span>
                <h3 className="text-md font-semibold">
                  Personal Information
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
                <Input
                  label="Full Name *"
                  placeholder="Enter your full name"
                  required
                />
                <Input
                  label="Email Address *"
                  placeholder="Enter your email address"
                  required
                />
                <Input
                  label="Phone Number *"
                  placeholder="Enter your phone number"
                  required
                />
                <Input
                  label="LinkedIn Profile (Optional)"
                  placeholder="https://linkedin.com/in/yourprofile"
                />
              </div>
            </div>

            {/* Divider */}
            <div className="h-px bg-gray-200 my-6" />

            {/* Section 2 */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-red-100 text-red-600 text-sm font-semibold px-2 py-0.5 rounded">
                  2
                </span>
                <h3 className="text-md font-semibold">
                  Application Details
                </h3>
              </div>

              <label className="block text-sm font-medium mb-2">
                Cover Letter *
              </label>

              <textarea
                rows={6}
                required
                minLength={50}
                className="w-full border border-gray-300 rounded-md px-4 py-3 text-xs focus:outline-none focus:ring-2 focus:ring-red-500"
                placeholder="Tell us why you're a great fit for this role... (minimum 50 characters)"
              />

              <p className="text-xs text-gray-500 mt-2">
                Minimum 50 characters required
              </p>
            </div>
          </div>

          {/* Footer (Fixed visually) */}
          <div className="border-t bg-white px-6 py-2 text-xs flex items-center justify-between">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 border border-gray-300 rounded-md font-medium text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-6 py-2 bg-red-600 text-white rounded-md font-medium hover:bg-red-700"
            >
              Submit Application
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default JobApplicationModal;

/* Reusable Input */
const Input = ({ label, placeholder, required = false }) => (
  <div>
    <label className="block text-xs font-medium mb-2">
      {label}
    </label>
    <input
      type="text"
      required={required}
      placeholder={placeholder}
      className="w-full border border-gray-300 rounded-md px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
    />
  </div>
);
