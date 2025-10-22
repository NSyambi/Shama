"use client";
import React from "react";

export default function HeroSection() {
  return (
    <section 
    id="hero"
    className="relative flex items-center justify-center w-full h-screen overflow-hidden text-center">
      {/* Background video */}
      <video
        className="absolute top-0 left-0 object-cover w-full h-full"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src="/videos/hero-bg.mp4" type="video/mp4" />
      </video>

      {/* Overlay */}
      <div className="absolute inset-0 bg-shama-blue/30 backdrop-brightness-75"></div>

      {/* Hero Content */}
      <div className="relative z-10 px-6 text-white">
        <h1 className="mb-6 text-5xl font-bold md:text-7xl">
          Imagine it. <span className="text-shama-green">Build it.</span>{" "}
          <span className="text-shama-terra">Have it.</span>
        </h1>
        <p className="max-w-2xl mx-auto mb-8 text-lg md:text-xl">
          Transforming outdoor spaces into timeless landscapes of beauty and
          sustainability.
        </p>
        <a
          href="/contact"
          className="inline-block px-8 py-4 font-semibold text-white transition-all duration-300 rounded-full shadow-lg bg-shama-green hover:bg-shama-terra hover:shadow-2xl"
        >
          Book an Appointment
        </a>
      </div>
    </section>
  );
}
