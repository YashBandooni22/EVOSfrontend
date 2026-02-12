import React from "react";

const reviews = [
  {
    name: "Bang Upin",
    role: "Pedagang Asongan",
    quote:
      "Terimakasih banyak, kini ruanganku menjadi lebih mewah dan terlihat mahal",
    avatar: "https://i.pravatar.cc/80?img=12",
    image: "https://images.unsplash.com/photo-1618220179428-22790b461013",
  },
  {
    name: "Ibuk Sukijan",
    role: "Ibu Rumah Tangga",
    quote:
      "Makasih Panto, aku sekarang berasa tinggal di apartment karena barang-barang yang terlihat mewah",
    avatar: "https://i.pravatar.cc/80?img=32",
    image: "https://images.unsplash.com/photo-1615874959474-d609969a20ed",
  },
  {
    name: "Mpok Ina",
    role: "Karyawan Swasta",
    quote:
      "Sangat terjangkau untuk kantong saya yang tidak terlalu banyak",
    avatar: "https://i.pravatar.cc/80?img=47",
    image: "https://images.unsplash.com/photo-1615874694520-474822394e73",
  },
];

const ReviewCard = ({ data }) => {
  return (
    <div className="relative w-[300px] overflow-hidden ">
      {/* Background Image */}
      <img
        src={data.image}
        alt=""
        className="h-[340px] w-full object-cover"
      />

      {/* Bottom Overlay */}
      <div className="absolute inset-x-6 bottom-6 rounded-xl bg-white px-6 pt-10 pb-3 shadow-lg">
        {/* Avatar */}
        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
          <img
            src={data.avatar}
            alt={data.name}
            className="h-16 w-16 rounded-full border-4 border-white object-cover"
          />
        </div>

        <h3 className="text-center text-md font-semibold text-black">
          {data.name}
        </h3>
        <p className="text-center text-xs text-gray-500">
          {data.role}
        </p>

        <p className="text-center text-xs leading-relaxed text-gray-400">
          “{data.quote}”
        </p>
      </div>
    </div>
  );
};


const ClientReviewSection = () => {
  return (
    <section className="max-w-7xl mx-auto px-8 bg-[#F0F0F0] py-10">
      
        {/* Header */}
        <div className="mx-auto pb-10 px-5">
          <h2 className="text-3xl font-normal uppercase tracking-widest text-red-500">
            Our Client Review
          </h2>
          <p className="mt-1 max-w-2xl text-lg text-black">
            A glimpse into the recognitions that have quietly shaped our journey.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-3 gap-6 justify-items-center ">
          {reviews.map((review, index) => (
            <ReviewCard key={index} data={review} />
          ))}
        </div>
    </section>
  );
};

export default ClientReviewSection;
