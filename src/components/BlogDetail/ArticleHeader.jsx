import React from "react";

const ArticleHeader = () => {
    return (
        <header className="bg-[#f5f5f5] px-6 py-4 md:px-10 md:py-4">
            <img src="/Container.png" alt="" />
            <div className="max-w-4xl">
                <h1 className="text-[22px] md:text-[26px] mt-5 tracking-wide uppercase text-black leading-snug">
                    FROM OUR CEO: 8 YEARS OF THE COMMUNITY THAT BUILT BINANCE
                </h1>

                <p className="mt-3 text-sm text-gray-500">
                    2026-09-01
                </p>
            </div>
        </header>
    );
};

export default ArticleHeader;
