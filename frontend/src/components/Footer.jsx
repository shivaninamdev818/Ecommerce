import React from "react";
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <div className="my-10 mt-40 text-sm">
      {/* top section */}
      <div className="grid gap-14 sm:grid-cols-[3fr_1fr_1fr]">
        {/* left text */}
        <div>
          <img src={assets.logo} className="mb-5 w-32" alt="logo" />
          <p className="w-full md:w-2/3 text-gray-600">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the. Lorem ipsum has been the
            industry's standard dummy text ever since the 1500s when an unknown
            printer took a gallery of type and made a type specimen book.
          </p>
        </div>

        {/* middle links */}
        <div>
          <p className="text-xl mb-5 font-medium">COMPANY</p>
          <ul className="flex flex-col gap-1 text-gray-600">
            <li className="cursor-pointer hover:text-black">Home</li>
            <li className="cursor-pointer hover:text-black">About us</li>
            <li className="cursor-pointer hover:text-black">Delivery</li>
            <li className="cursor-pointer hover:text-black">Privacy Policy</li>
          </ul>
        </div>

        {/* right contact */}
        <div>
          <p className="text-xl mb-5 font-medium">GET IN TOUCH</p>
          <ul className="flex flex-col gap-1 text-gray-600">
            <li>+1-212-456-7890</li>
            <li>contact@foreveryou.com</li>
          </ul>
        </div>
      </div>

      {/* bottom section */}
      <div className="mt-10">
        <hr className="border-gray-300" />
        <p className="py-5 text-sm text-center text-gray-600">
          Copyright 2025 © forever.com - All Rights Reserved
        </p>
      </div>
    </div>
  );
};

export default Footer;
