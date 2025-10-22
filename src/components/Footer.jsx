"use client";
import React from "react";

export default function Footer() {
  return (
    <footer className="pt-16 pb-10 mt-20 bg-shama-clay/40 text-shama-black">
      <div className="grid gap-10 px-6 mx-auto max-w-7xl md:grid-cols-4">
        {/* Brand Section */}
        <div>
          <img
            src="/assets/logo.png"
            alt="Shama Landscape Architects Logo"
            className="w-auto h-12 mb-4"
          />
          <p className="mb-3 text-sm font-medium text-shama-black/80">
            Imagine it. <span className="text-shama-green">Build it.</span>{" "}
            <span className="text-shama-terra">Have it.</span>
          </p>
          <p className="text-sm leading-relaxed text-shama-black/70">
            We craft sustainable and beautiful outdoor spaces that harmonize
            people, architecture, and nature.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-4 text-lg font-semibold text-shama-green">
            Quick Links
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="/" className="transition hover:text-shama-blue">
                Home
              </a>
            </li>
            <li>
              <a href="/about" className="transition hover:text-shama-blue">
                About Us
              </a>
            </li>
            <li>
              <a href="/services" className="transition hover:text-shama-blue">
                Services
              </a>
            </li>
            <li>
              <a
                href="/sustainability"
                className="transition hover:text-shama-blue"
              >
                Sustainability
              </a>
            </li>
            <li>
              <a
                href="/company-profile"
                className="transition hover:text-shama-blue"
              >
                Company Profile
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="mb-4 text-lg font-semibold text-shama-green">
            Contact Us
          </h3>
          <ul className="space-y-3 text-sm">
            <li>
              📍 Ambwere Plaza, 1st Floor, Kakamega, Kenya
            </li>
            <li>
              📞{" "}
              <a
                href="tel:+254735184292"
                className="transition hover:text-shama-green"
              >
                +254735184292
              </a>
            </li>
            <li>
              ✉️{" "}
              <a
                href="mailto:info@shamalandscapes.co.ke"
                className="transition hover:text-shama-green"
              >
                info@shamalandscapes.co.ke
              </a>
            </li>
          </ul>
        </div>

        {/* Social Links */}
        <div>
          <h3 className="mb-4 text-lg font-semibold text-shama-green">
            Follow Us
          </h3>
          <div className="flex space-x-5">
            <a
              href="https://www.linkedin.com/company/shama-landscape-architects"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-shama-blue"
            >
              <i className="text-2xl fab fa-linkedin"></i>
            </a>
            <a
              href="https://www.instagram.com/shamalandscape"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-shama-terra"
            >
              <i className="text-2xl fab fa-instagram"></i>
            </a>
            <a
              href="https://www.facebook.com/shamalandscape"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-shama-green"
            >
              <i className="text-2xl fab fa-facebook"></i>
            </a>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="pt-6 mt-12 text-sm text-center border-t border-shama-black/20 text-shama-black/70">
        © {new Date().getFullYear()} Shama Landscape Architects. All rights
        reserved.
      </div>
    </footer>
  );
}
