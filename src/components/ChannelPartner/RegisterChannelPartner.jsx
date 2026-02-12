import React from "react";

const RegisterChannelPartner = () => {
  return (
    <section className="py-10 bg-white">
      <div className="max-w-6xl mx-auto px-16">
        {/* Header */}
        <div className="mb-12">
          <h2 className="text-2xl  text-gray-900 uppercase tracking-wide">
            To Become a Channel Partner
          </h2>
          <p className="mt-3 text-xs text-gray-600 max-w-3xl">
            We simplify vendor onboarding with Channel Partners and ensure that
            they don’t face unnecessary roadblocks. Our policy enables quick
            payouts and attractive schemes for a mutually rewarding relationship.
          </p>
        </div>

        {/* Form */}
        <form className="grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-10">
          {/* Row 1 */}
          <Input label="Full Name*" />
          <Input label="Company Head Name*" />
          <Input label="Country Code*" prefix="+91" />

          {/* Row 2 */}
          <Input label="Email ID*" />
          <Input label="Company Website" />
          <Input label="Company RERA No*" />

          {/* Row 3 */}
          <Input label="Company GST No." />
          <Input label="Company PAN Card No.*" />
          <Input label="Team Strength*" />

          {/* Row 4 */}
          <FileUpload label="GST Certificate" />
          <FileUpload label="PAN Card*" />
          <FileUpload label="RERA Certificate*" />

          {/* Row 5 */}
          <Input label="Full Name*" />
          <Input label="City*" />
          <Select label="Select Region*" />

          {/* Row 6 */}
          <Input label="Search RM Name*" />
          <Input label="Real Visibility" />
          <Input label="Pin Code*" />
        </form>

        {/* Active Media */}
        <div className="mt-12">
          <h4 className="text-2xl  text-gray-800 mb-4 uppercase">
            Active Media
          </h4>
          <div className="flex flex-wrap gap-8 text-xs text-gray-700">
            {["Offline", "Portals", "Social Media", "Reference", "Digital"].map(
              (item) => (
                <label key={item} className="flex items-center gap-2">
                  <input type="checkbox" className="accent-red-600" />
                  {item}
                </label>
              )
            )}
          </div>
        </div>

        {/* Submit */}
        <div className="mt-8">
          <button
            type="submit"
            className="w-full py-2 text-xs text-white font-semibold uppercase tracking-wide
                       bg-gradient-to-r from-red-600 to-orange-500
                       hover:opacity-90 transition"
          >
            Submit Application
          </button>
        </div>
      </div>
    </section>
  );
};

/* ================= Reusable Components ================= */

const Input = ({ label, prefix }) => (
  <div>
    <label className="text-xs text-gray-500 uppercase">{label}</label>
    <div className="flex items-center border-b border-gray-400 mt-2">
      {prefix && (
        <span className="text-xs text-gray-700 mr-2 whitespace-nowrap">
          🇮🇳 {prefix}
        </span>
      )}
      <input
        type="text"
        className="w-full py-1 text-xs outline-none bg-transparent"
      />
    </div>
  </div>
);

const FileUpload = ({ label }) => (
  <div>
    <label className="text-xs text-gray-500 uppercase block mb-2">
      {label}
    </label>
    <label className="inline-flex items-center px-4 py-2 border border-gray-400 bg-gray-300 text-xs cursor-pointer hover:bg-gray-50">
      <span className="mr-2">📎</span>
      Add Attachment File
      <input type="file" className="hidden" />
    </label>
  </div>
);

const Select = ({ label }) => (
  <div>
    <label className="text-xs text-gray-500 uppercase">{label}</label>
    <select className="w-full mt-2 py-1 border-b border-gray-400 bg-transparent text-xs outline-none">
      <option>Select Region</option>
      <option>North</option>
      <option>South</option>
      <option>East</option>
      <option>West</option>
    </select>
  </div>
);

export default RegisterChannelPartner;
