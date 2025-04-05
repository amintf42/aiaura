import React from "react";
import FooterFrame from "../assets/ComponentPics/FooterFrame.jpg";
import { FaLinkedin, FaFacebook } from "react-icons/fa";
import { Link } from "react-router-dom";
import { publicRoutes, footerRoutes } from "../config/navigation";

const Footer = () => {
  // Group public routes into three columns
  const column1Routes = publicRoutes.slice(0, 4);
  const column2Routes = publicRoutes.slice(4);

  return (
    <>
      <footer className="bg-[#112D4E] text-white py-10 px-4 rounded-xl mt-20 relative">
        {/* Main Content */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 text-sm relative">
          {/* Left Section */}
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-bold mb-2">AIAURA</h2>
            <p className="leading-relaxed">
              Whether you're a growing startup, an enterprise or recruitment company, AIAURA helps individuals and businesses work smarter, not harder. Elevate your recruitment and HR strategies today!
            </p>
          </div>

          {/* Center Section */}
          <div className="hidden md:flex justify-center items-center">
            <span className="border-t border-white/20 w-2/3"></span>
          </div>

          {/* Right Section */}
          <div className="flex justify-center md:justify-end">
            <div className="grid grid-cols-3 gap-8">
              <ul className="space-y-6 text-center md:text-left">
                {column1Routes.map(route => (
                  <li key={route.path}>
                    <Link to={route.path} className="hover:text-[#A0CFFF] transition-colors">
                      {route.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <ul className="space-y-6 text-center md:text-left">
                {column2Routes.map(route => (
                  <li key={route.path}>
                    <Link to={route.path} className="hover:text-[#A0CFFF] transition-colors">
                      {route.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <ul className="space-y-6 text-center md:text-left">
                <li className="hover:text-[#A0CFFF] transition-colors cursor-pointer flex items-center justify-center md:justify-start">
                  <FaLinkedin className="mr-2" />
                  <a
                    href="https://www.linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#A0CFFF] transition-colors"
                  >
                    LinkedIn
                  </a>
                </li>
                <li className="hover:text-[#A0CFFF] transition-colors cursor-pointer flex items-center justify-center md:justify-start">
                  <FaFacebook className="mr-2" />
                  <a
                    href="https://www.facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#A0CFFF] transition-colors"
                  >
                    Facebook
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Links */}
        <div className="border-t border-white/20 mt-10 pt-5 text-center text-xs text-white/80 relative">
          {footerRoutes.map((route, index) => (
            <React.Fragment key={route.path}>
              <Link
                to={route.path}
                className="hover:text-[#A0CFFF] transition-colors"
              >
                {route.label}
              </Link>
              {index < footerRoutes.length - 1 && <span className="px-2">|</span>}
            </React.Fragment>
          ))}
        </div>
      </footer>

      <div>
        <img
          src={FooterFrame}
          alt="Footer Frame"
          className="w-full h-[150px] object-cover md:object-[center_bottom] mt-[-1px]"
        />
      </div>
    </>
  );
};

export default Footer;
