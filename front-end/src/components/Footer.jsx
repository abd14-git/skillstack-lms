import React from "react";
import { Link } from "react-router-dom";
import { FaInstagram, FaLinkedin } from "react-icons/fa";
import { FaTelegram } from "react-icons/fa6";
import devdojo from "../assets/DevDojo.png";
import siteConfig from "../config/siteConfig";

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 gap-8 md:grid-cols-3">
        <div className="flex flex-col items-center md:items-start">
          <Link to="/" className="flex items-center gap-3">
            <img className="h-14 w-14 object-contain" src={devdojo} alt={siteConfig.brandName} />
            <div>
              <p className="text-2xl font-bold text-white">{siteConfig.brandName}</p>
              <p className="text-sm text-blue-400">{siteConfig.owner.fullName}</p>
            </div>
          </Link>
          <p className="mt-3 text-center text-sm text-gray-400 md:text-left">
            {siteConfig.tagline}
          </p>
          <div className="mt-4 space-y-1 text-center text-sm text-gray-400 md:text-left">
            <p>{siteConfig.owner.email}</p>
            <p>{siteConfig.owner.phone}</p>
            <p>{siteConfig.owner.address}</p>
          </div>
        </div>

        <div className="text-center md:text-left">
          <h3 className="text-lg font-semibold text-white">Quick Links</h3>
          <ul className="mt-3 space-y-2">
            <li>
              <Link to="/courses" className="transition duration-300 hover:text-blue-400">
                Courses
              </Link>
            </li>
            <li>
              <Link to="/about-us" className="transition duration-300 hover:text-blue-400">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/contact" className="transition duration-300 hover:text-blue-400">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div className="text-center md:text-left">
          <h3 className="text-lg font-semibold text-white">Connect With Me</h3>
          <div className="mt-3 flex justify-center space-x-4 md:justify-start">
            <a
              href={siteConfig.owner.linkedin}
              target="_blank"
              rel="noreferrer"
              className="transition duration-300 hover:text-blue-600"
            >
              <FaLinkedin size={28} />
            </a>
            {siteConfig.owner.instagram && (
              <a
                href={siteConfig.owner.instagram}
                target="_blank"
                rel="noreferrer"
                className="transition duration-300 hover:text-pink-500"
              >
                <FaInstagram size={28} />
              </a>
            )}
            {siteConfig.owner.telegram && (
              <a
                href={siteConfig.owner.telegram}
                target="_blank"
                rel="noreferrer"
                className="transition duration-300 hover:text-sky-400"
              >
                <FaTelegram size={28} />
              </a>
            )}
          </div>
          <p className="mt-4 text-sm text-gray-400">
            Personal platform by {siteConfig.owner.fullName}.
          </p>
        </div>
      </div>

      <div className="mt-8 border-t border-gray-700 pt-4 text-center text-sm">
        &copy; {new Date().getFullYear()} <span className="font-semibold text-blue-400">{siteConfig.brandName}</span>. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
