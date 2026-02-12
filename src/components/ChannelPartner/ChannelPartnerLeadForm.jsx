import React from "react";

const ChannelPartnerLeadForm = () => {
  return (
    <section className="relative min-h-screen flex items-center py-10 px-15 justify-center">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1522202176988-66273c2fd55f)",
        }}
      />
      <div className="absolute inset-0 bg-black/60" />

      {/* Form Container */}
      <div className="relative z-10 w-full max-w-6xl shadow-xl">
        {/* Header */}
        <div className="border-b px-15 py-6 bg-white mb-10">
          <h2 className="text-lg font-semibold uppercase text-gray-900">
            Channel Partner Lead Registration Form
          </h2>
          <p className="mt-2 text-sm text-gray-600 max-w-4xl">
            We deeply value our equation with Channel Partners and make sure that they don't have to face any roadblocks. Our policy is to roll out quick payouts and offer attractive schemes to have a mutually rewarding relationship.
          </p>
        </div>

        {/* Form */}
        <form className="p-4 bg-white">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-2">
            {/* Row 1 */}
            <Input label="Customer Name*" />
            <Input label="Company Head Name*" />
            <Input label="Mobile Number*" prefix="+91" />

            {/* Row 2 */}
            <Input label="Email Id*" />
            <Input label="Company Website" />
            <Input label="Company RERA No*" />

            {/* Row 3 */}
            <Input label="Company GST No." />
            <Input label="Company PAN Card No.*" />
            <Input label="Team Strength*" />

            {/* Row 4 */}
            <Input label="Full Name*" />
            <Input label="City*" />
            <Select label="Select Region*" />

            {/* Row 5 */}
            <Input label="Search RM Name*" />
            <Input label="Real Validity" />
            <Input label="Pin Code*" />
          </div>

          {/* Submit */}
          <div className="mt-14">
            <button
              type="submit"
              className="w-full py-3 text-xs font-semibold text-white uppercase tracking-wide
                         bg-gradient-to-r from-red-600 via-red-500 to-orange-500
                         hover:opacity-90 transition"
            >
              Submit Application
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

/* ================= Reusable Inputs ================= */

const Input = ({ label, prefix }) => (
  <div>
    <label className="text-xs text-gray-900 uppercase">{label}</label>
    <div className="flex items-center border-b border-gray-400 mt-3">
      {prefix && (
        <span className="mr-2 text-xs text-gray-900 flex items-center gap-1">
          🇮🇳 {prefix}
        </span>
      )}
      <input
        type="text"
        className="w-full py-1 text-xs bg-transparent outline-none"
      />
    </div>
  </div>
);

const Select = ({ label }) => (
  <div>
    <label className="text-xs text-gray-900 uppercase">{label}</label>
    <div className="flex items-center border-b border-gray-400 mt-3">
      <span className="mr-2 text-xs">🇮🇳</span>
      <select className="w-full py-1 text-sm bg-transparent outline-none">
        <option value="">Select Region</option>
        <option>North</option>
        <option>South</option>
        <option>East</option>
        <option>West</option>
      </select>
    </div>
  </div>
);

export default ChannelPartnerLeadForm;
