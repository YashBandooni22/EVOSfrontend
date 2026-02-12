import React, { useState, useCallback, useEffect } from "react";
import Navbar from "../layout/components/Navbar";
import CommuncationHeader from "../components/Communication/CommunicationHeader";
import VideoCarosal from "../components/Communication/video/VideoCarosal";
import VideoGrid from "../components/Communication/video/VideoGrid";
import ImageGrid from "../components/Communication/image/ImageGrid";
import ImageCarosal from "../components/Communication/image/ImageCarosal";
import SocialCarosal from "../components/Communication/social/SocialCarosal";
import SocialGrid from "../components/Communication/social/SocialGrid";
import BlogGrid from "../components/Communication/blog/BlogSection";
import ProfileCarosal from "../components/Communication/profile/ProfileCarosal";
import ProfileGrid from "../components/Communication/profile/ProfileGrid";

// 👉 Create placeholder components for now
// Replace these with real components later

const PressReleaseSection = React.memo(() => {
    return (
        <>
        <ProfileCarosal />
        <ProfileGrid />
        </>
    );
});

const ImageSection = React.memo(() => {
    return (
        <>
            <ImageCarosal />
            <ImageGrid />
        </>
    );
});

const SocialSection = React.memo(() => {
    return (
        <>
            <SocialCarosal />
            <SocialGrid />
        </>
    );
});

// ✅ Video Section grouped properly
const VideoSection = React.memo(() => {
    return (
        <>
            <VideoCarosal />
            <VideoGrid />
        </>
    );
});


const BlogSection = React.memo(() => {
    return (
        <>
            <BlogGrid />
        </>
    );
});

const Communication = () => {
    // ✅ Default tab = Press Release
    const [activeTab, setActiveTab] = useState("press");

    // Prevent unnecessary re-renders
    const handleTabChange = useCallback((tab) => {
        setActiveTab(tab);
    }, []);

    // Optional: scroll to top when switching tabs
    useEffect(() => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    }, [activeTab]);

    const renderSection = () => {
        switch (activeTab) {
            case "press":
                return <PressReleaseSection />;
            case "image":
                return <ImageSection />;
            case "video":
                return <VideoSection />;
            case "social":
                return <SocialSection />;
            case "blog":
                return <BlogSection />;
            default:
                return <PressReleaseSection />;
        }
    };

    return (
        <>
            {/* ================= HEADER SECTION ================= */}
            <div className="min-h-screen">
                <Navbar />
                <CommuncationHeader />

                {/* ================= TABS ================= */}
                <div className="border-b">
                    <div className="container mx-auto flex gap-8 py-4 text-sm font-medium">

                        <button
                            onClick={() => handleTabChange("press")}
                            className={`pb-2 transition-all ${activeTab === "press"
                                ? "text-red-600 border-b-2 border-red-600"
                                : "text-gray-500 hover:text-black"
                                }`}
                        >
                            Press Release
                        </button>

                        <button
                            onClick={() => handleTabChange("image")}
                            className={`pb-2 transition-all ${activeTab === "image"
                                ? "text-red-600 border-b-2 border-red-600"
                                : "text-gray-500 hover:text-black"
                                }`}
                        >
                            Image
                        </button>

                        <button
                            onClick={() => handleTabChange("video")}
                            className={`pb-2 transition-all ${activeTab === "video"
                                ? "text-red-600 border-b-2 border-red-600"
                                : "text-gray-500 hover:text-black"
                                }`}
                        >
                            Video
                        </button>

                        <button
                            onClick={() => handleTabChange("social")}
                            className={`pb-2 transition-all ${activeTab === "social"
                                ? "text-red-600 border-b-2 border-red-600"
                                : "text-gray-500 hover:text-black"
                                }`}
                        >
                            Social
                        </button>

                        <button
                            onClick={() => handleTabChange("blog")}
                            className={`pb-2 transition-all ${activeTab === "blog"
                                ? "text-red-600 border-b-2 border-red-600"
                                : "text-gray-500 hover:text-black"
                                }`}
                        >
                            Blog
                        </button>

                    </div>
                </div>
            </div>

            {/* ================= ACTIVE SECTION ================= */}
            <main>
                {renderSection()}
            </main>
        </>
    );
};

export default Communication;
