import React from "react";

const MainTakeawaysSection = () => {
  return (
    <section className="bg-[#f5f5f5] px-6 py-5 md:px-10 md:py-5">
      <div className="max-w-4xl">
        {/* Section Title */}
        <h2 className="text-2xl tracking-widest uppercase text-black mb-6">
          Main Takeaways
        </h2>

        {/* Bullet Points */}
        <ul className="list-disc pl-5 space-y-4 text-[15px] leading-relaxed text-gray-700">
          <li>
            Unlisted UI Refined is a complete redesign of the unlisted App Pro
            Mode homepage, built to give you more control, clarity, and
            personalization.
          </li>
          <li>
            Over the past 8 years, you’ve traded $125 trillion in digital assets
            on Binance, earned and saved $5 billion through Binance Earn, and
            sent and spent nearly $230 billion using Binance Pay.
          </li>
          <li>
            Your trust has made these milestones possible. We’ll keep building
            the best global crypto platform to serve your needs.
          </li>
        </ul>

        {/* Paragraph Content */}
        <div className="mt-10 space-y-6 text-[15px] leading-relaxed text-gray-700">
          <p>
            Binance is turning eight. In the traditional corporate world, that
            may seem like a blink – but it is a lifetime in the crypto space. As
            we reflect on this journey, it is clear that everything we have
            achieved is only possible because of you.
          </p>

          <p>
            The scale and impact of Binance are extraordinary. But every big
            number is the sum of the stories of millions of users around the
            world who placed their trust in us. This is a moment to thank you –
            and to recognize the brilliant Binance team who continue to push
            forward, overcome challenges, and scale new heights. I am incredibly
            proud to be part of this journey with you as we continue to chart
            the future together.
          </p>
        </div>
      </div>
    </section>
  );
};

export default MainTakeawaysSection;
