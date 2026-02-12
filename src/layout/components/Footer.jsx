import React from "react";
import { HiOutlineLocationMarker, HiOutlineMail } from "react-icons/hi";
import footerBg from "../../../public/img.png";
import img2 from "../../../public/Group (1).png"

const Footer = () => {
  return (
    <footer
      className="relative text-white"
      style={{
        backgroundImage: `url(${footerBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/0" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-20 ">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-10">
          
          <div>
            <h3 className="font-semibold text-sm mb-4">Product</h3>
            <ul className="space-y-2 text-xs">
              <li>Landing Page</li>
              <li>Popup Builder</li>
              <li>Web-design</li>
              <li>Content</li>
              <li>Integrations</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-sm mb-4">Use Cases</h3>
            <ul className="space-y-2 text-xs">
              <li>Web-designers</li>
              <li>Marketers</li>
              <li>Small Business</li>
              <li>Website Builder</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-sm mb-4">Resources</h3>
            <ul className="space-y-2 text-xs">
              <li>Academy</li>
              <li>Blog</li>
              <li>Themes</li>
              <li>Hosting</li>
              <li>Developers</li>
              <li>Support</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-sm mb-4">Company</h3>
            <ul className="space-y-2 text-xs">
              <li>About Us</li>
              <li>Careers</li>
              <li>FAQs</li>
              <li>Teams</li>
              <li>Contact Us</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-3 text-xs">
              <li className="flex items-start gap-2">
                <HiOutlineLocationMarker className="mt-1" />
                <span>
                  Wisconsin Ave, Suite 700 <br />
                  Chevy Chase, Maryland 20815
                </span>
              </li>
              <li className="flex items-center gap-2">
                <HiOutlineMail />
                <span>support@figma.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex justify-end mb-10">
          <img src={img2} alt="EVOS Logo" className="w-80  h-64 object-contain" />
        </div>

        {/* Bottom Section */}
        <div className=" flex flex-col md:flex-row items-center justify-between text-xs">
          <span>© 2026 All Rights Reserved</span>

          <div className="mt-6 md:mt-0 flex gap-4 flex-wrap text-white/70">
            <span>Privacy Policy</span>
            <span>Terms of Use</span>
            <span>Sales and Refunds</span>
            <span>Legal</span>
            <span>Site Map</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
