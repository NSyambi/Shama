"use client";

import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

export default function HeroNavbar() {
  const [open, setOpen] = useState(false);
  const [inHero, setInHero] = useState(true);
  const pathname = usePathname();

  // watch if hero section is visible
  useEffect(() => {
    if (pathname !== "/") return; // only run on homepage

    const hero = document.querySelector("#hero");
    if (!hero) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInHero(entry.isIntersecting),
      { threshold: 0.1 }
    );

    observer.observe(hero);
    return () => observer.disconnect();
  }, [pathname]);

  // prevent background scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";
  }, [open]);

  const isHome = pathname === "/";

  return (
    <header
      className={`fixed top-0 left-0 z-[100] w-full transition-all duration-500 ${
        isHome
          ? inHero
            ? "bg-transparent"
            : "bg-shama-clay shadow-md"
          : "bg-shama-clay shadow-md"
      }`}
    >
      <nav className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* LOGO */}
          <div className="flex items-center gap-3">
            <a href="/" aria-label="Home">
              <img
                src="/assets/logo.png"
                alt="Shama Landscape Architects Logo"
                className="w-auto h-10 transition-opacity hover:opacity-80"
              />
            </a>
          </div>

          {/* DESKTOP LINKS */}
          <div
            className={`hidden md:flex items-center space-x-6 text-sm font-medium transition-colors duration-500 ${
              isHome && inHero ? "text-white" : "text-shama-black"
            }`}
          >
            <a href="/" className="hover:text-shama-blue">Home</a>
            <a href="/about" className="hover:text-shama-blue">About Us</a>
            <a href="/services" className="hover:text-shama-green">Services</a>
            <a href="/company-profile" className="hover:text-shama-blue">Company Profile</a>
            <a href="/sustainability" className="hover:text-shama-green">Sustainability</a>
            <a href="/blog" className="hover:text-shama-blue">Blog</a>
            <a href="/contact" className="hover:text-shama-green">Contact</a>
            <a
              href="/contact"
              className="inline-flex items-center px-4 py-2 ml-2 text-white rounded-2xl bg-shama-green hover:bg-shama-terra"
            >
              Book an Appointment
            </a>
          </div>

          {/* MOBILE MENU BUTTON */}
          <div className="md:hidden">
            <button
              onClick={() => setOpen((prev) => !prev)}
              aria-label="Toggle menu"
              className={`p-2 focus:outline-none ${
                isHome && inHero ? "text-white" : "text-shama-black"
              }`}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {open ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* MOBILE MENU */}
      <div
        className={`md:hidden fixed left-0 top-16 w-full bg-shama-clay/95 backdrop-blur-md shadow-lg transform transition-all duration-500 ease-in-out z-[200] ${
          open
            ? "translate-y-0 opacity-100 visible"
            : "-translate-y-full opacity-0 invisible"
        } will-change-transform`}
      >
        <div className="flex flex-col items-center py-6 space-y-4 font-medium text-shama-black">
          <a href="/" className="hover:text-shama-blue">Home</a>
          <a href="/about" className="hover:text-shama-blue">About Us</a>
          <a href="/services" className="hover:text-shama-green">Services</a>
          <a href="/company-profile" className="hover:text-shama-blue">Company Profile</a>
          <a href="/sustainability" className="hover:text-shama-green">Sustainability</a>
          <a href="/blog" className="hover:text-shama-blue">Blog</a>
          <a href="/contact" className="hover:text-shama-green">Contact</a>
          <a
            href="/contact"
            className="inline-flex items-center px-4 py-2 mt-2 text-white rounded-2xl bg-shama-green hover:bg-shama-terra"
          >
            Book a Appointment
          </a>
        </div>
      </div>
    </header>
  );
}
