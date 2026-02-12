import React from "react";

const EvosHighlights = () => {
  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-15">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* CARD 1 */}
          <div className="border border-gray-200 rounded-md overflow-hidden shadow-sm bg-white">
            <div className="w-full h-64">
              <img
                src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
                alt="Building Happy Homes"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Building Happy Homes
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Creating cherished spaces for families to build their dreams
                and memories.
              </p>
            </div>
          </div>

          {/* CARD 2 */}
          <div className="border border-gray-200 rounded-md overflow-hidden shadow-sm bg-white">
            <div className="w-full h-64">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c"
                alt="Our Amazing Team"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Our Amazing Team
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Talented individuals working together towards a common
                vision of excellence.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default EvosHighlights;
