import React from "react";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

const FindUs = () => {
  return (
    <div>
      <h2 className="font-semibold mb-3">Find Us On</h2>
      <div className="flex flex-col gap-2 *:bg-base-100">
        <a
          href="https://www.facebook.com/mehedi.hridoy101/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Visit Facebook profile"
          className="btn justify-start gap-2"
        >
          <FaFacebook /> <span>Facebook</span>
        </a>
        <a
          href="https://www.instagram.com/mehedi_hasan_.hridoy/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Visit Instagram profile"
          className="btn justify-start gap-2"
        >
          <FaInstagram /> <span>Instagram</span>
        </a>
        <a
          href="https://twitter.com/_Mehedi_Hridoy"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Visit Twitter profile"
          className="btn justify-start gap-2"
        >
          <FaTwitter /> <span>Twitter</span>
        </a>
      </div>
    </div>
  );
};

export default FindUs;
