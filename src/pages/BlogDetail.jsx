import React from "react";
import ArticleHeader from "../components/BlogDetail/ArticleHeader";
import MainTakeawaysSection from "../components/BlogDetail/MainTakeawaysSection";
import CryptoAdoptionSection from "../components/BlogDetail/CryptoAdoptionSection";
import ValueForAllSection from "../components/BlogDetail/ValueForAllSection";
import InnovationThatServesYouSection from "../components/BlogDetail/InnovationThatServesYouSection";
import ArticleSidebar from "../components/BlogDetail/ArticleSidebar";
import Navbar from "../layout/components/Navbar";

const BlogDetail = () => {
  return (
    <div className="bg-[#f5f5f5]">
      <div className="mx-auto max-w-7xl px-4 py-">
        {/* Layout */}
        <div className="flex flex-col gap-2 lg:flex-row">
          {/* Main Content */}
          <Navbar/>
          <main className=" mt-15 w-full lg:w-3/4">
            <ArticleHeader />
            <MainTakeawaysSection />
            <CryptoAdoptionSection />
            <ValueForAllSection />
            <InnovationThatServesYouSection />
          </main>

          {/* Sidebar */}
          <aside className="w-full lg:w-1/4 mt-15">
            <ArticleSidebar />
          </aside>
        </div>
      </div>
    </div>
  );
};

export default BlogDetail;
