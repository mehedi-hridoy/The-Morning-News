import React from "react";

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-10 border-t border-base-300 py-6 text-center text-sm text-base-content/70">
      <p>
        © {year} The Morning News — All rights reserved by Mehedi Hasan Hridoy
      </p>
    </footer>
  );
};

export default Footer;
