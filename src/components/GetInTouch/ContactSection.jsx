import React from "react";
import { FiMapPin } from "react-icons/fi";

const ContactSection = () => {
  return (
    <section className="w-full bg-white py-12 md:py-10">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          {/* LEFT CONTENT */}
          <div>
            <h2 className="text-3xl tracking-wide text-black md:text-4xl">
              GET IN TOUCH
            </h2>

            <p className="mt-2 max-w-md text-sm leading-6 text-gray-600">
              In case of any suggestions, complaints or queries, feel free to use
              the form. Our representative will get in touch with you shortly.
            </p>

            {/* Address Card */}
            <div className="mt-4 rounded-md border border-gray-100 bg-white p-3 shadow-sm">
              <div className="flex items-start gap-3">
                <FiMapPin className="mt-1 text-xl text-red-500" />
                <div>
                  <p className="font-semibold text-black">Corporate Office</p>
                  <p className="mt-2 text-sm leading-6 text-gray-600">
                    Plot No. 107, Back Side of Pal Heights,
                    <br />
                    Jaydev Vihar, Bhubaneswar,
                    <br />
                    Odisha – 751013
                  </p>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="mt-6 overflow-hidden rounded-md border">
              <iframe
                title="Office Location"
                src="https://maps.google.com/maps?q=Sector%2063%20Noida&t=&z=13&ie=UTF8&iwloc=&output=embed"
                className="h-64 w-full border-0"
                loading="lazy"
              />
            </div>

            {/* Office Hours */}
            <p className="mt-4 text-sm text-gray-600">
              Office Hours: Monday – Saturday | 10:00 AM – 7:00 PM
            </p>
          </div>

          {/* RIGHT FORM */}
          <div className="rounded-md border border-gray-100 bg-white py-2 px-8 shadow-sm md:py-2 md:px-8">
            <h3 className="text-lg font-semibold text-black">YOUR DETAILS</h3>

            <form className="mt-6 space-y-5">
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div>
                  <label className="text-sm font-medium text-gray-700">
                    First Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="mt-2 w-full rounded bg-gray-100 px-4 py-2 text-sm outline-none focus:border-red-500"
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-700">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    placeholder="Your Email"
                    className="mt-2 w-full rounded bg-gray-100 px-4 py-2 text-sm outline-none focus:border-red-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">
                  Subject <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Subject"
                  className="mt-2 w-full rounded bg-gray-100 px-4 py-2 text-sm outline-none focus:border-red-500"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">
                  Comment / Questions <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows="4"
                  placeholder="Your Message"
                  className="mt-2 w-full rounded bg-gray-100 px-4 py-2 text-sm outline-none focus:border-red-500"
                />
              </div>

              <div className="flex items-start gap-2">
                <input
                  type="checkbox"
                  className="mt-1 h-4 w-4 rounded border-gray-300"
                />
                <p className="text-xs leading-5 text-gray-600">
                  I authorize Evos Buildcon Pvt. Ltd. and its representatives to
                  contact me with updates and notifications via Email, SMS,
                  WhatsApp, and Call. This will override the registry on DND /
                  NDNC.
                </p>
              </div>

              <button
                type="submit"
                className="inline-block rounded bg-red-600 px-6 py-2.5 text-sm font-medium text-white hover:bg-red-700"
              >
                Submit Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
