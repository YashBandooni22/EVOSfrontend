import React, { useState } from "react";
import Navbar from "../layout/components/Navbar";
import CHannelPartnerHero from "../components/ChannelPartner/CHannelPartnerHero";

import AwardandWinners from "../components/ChannelPartner/AwardandWinners";
import ChannelPartnerMeet from "../components/ChannelPartner/ChannelPartnerMeet";
import ChannelPartnerTestimonials from "../components/ChannelPartner/ChannelPartnerTestimonials";
import RegisterChannelPartner from "../components/ChannelPartner/RegisterChannelPartner";
import ChannelPartnerLeadForm from "../components/ChannelPartner/ChannelPartnerLeadForm";

const TABS = {
  AWARDS: "awards",
  MEET: "meet",
  TESTIMONIALS: "testimonials",
  REGISTER: "register",
  LEAD_FORM: "leadForm",
};

const ChannelPartner = () => {
  const [activeTab, setActiveTab] = useState(TABS.AWARDS); 

  const renderContent = () => {
    switch (activeTab) {
      case TABS.MEET:
        return <ChannelPartnerMeet />;
      case TABS.TESTIMONIALS:
        return <ChannelPartnerTestimonials />;
      case TABS.REGISTER:
        return <RegisterChannelPartner />;
      case TABS.LEAD_FORM:
        return <ChannelPartnerLeadForm />;
      case TABS.AWARDS:
      default:
        return <AwardandWinners />;
    }
  };

  const tabClass = (tab) =>
    `pb-3 cursor-pointer ${
      activeTab === tab
        ? "border-b-2 border-red-500 text-red-500"
        : "text-gray-600"
    }`;

  return (
    <>
      <div className="relative h-screen">
        <Navbar />
        <CHannelPartnerHero />
      </div>

      {/* Tabs */}
      <div className="max-w-7xl mx-auto px-15 pt-6">
        <nav className="flex gap-8 text-xs font-medium border-b border-gray-200">
          <span
            className={tabClass(TABS.AWARDS)}
            onClick={() => setActiveTab(TABS.AWARDS)}
          >
            CHANNEL PARTNER AWARDS & HONOURS
          </span>

          <span
            className={tabClass(TABS.MEET)}
            onClick={() => setActiveTab(TABS.MEET)}
          >
            CHANNEL PARTNER MEET
          </span>

          <span
            className={tabClass(TABS.TESTIMONIALS)}
            onClick={() => setActiveTab(TABS.TESTIMONIALS)}
          >
            CHANNEL PARTNER TESTIMONIALS
          </span>

          <span
            className={tabClass(TABS.REGISTER)}
            onClick={() => setActiveTab(TABS.REGISTER)}
          >
            REGISTER AS A CHANNEL PARTNER
          </span>

          <span
            className={tabClass(TABS.LEAD_FORM)}
            onClick={() => setActiveTab(TABS.LEAD_FORM)}
          >
            Channel Partner Lead Registration Form
          </span>
        </nav>
      </div>

      {/* Page Content */}
      {renderContent()}
    </>
  );
};

export default ChannelPartner;
