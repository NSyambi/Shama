"use client";
import React from "react";

export default function CompanyProfile() {
  return (
    <section className="bg-white text-shama-black">
      {/* Hero Banner */}
      <div className="relative h-[60vh] flex items-center justify-center bg-shama-blue/10">
        <div className="px-6 text-center">
          <h1 className="mb-4 text-5xl font-extrabold md:text-6xl text-shama-green">
            Company Profile
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-shama-black/80">
            Crafting sustainable, inspiring landscapes that harmonize people,
            place, and the planet.
          </p>
        </div>
      </div>

      {/* About Shama */}
      <div className="max-w-6xl px-6 py-20 mx-auto">
        <h2 className="mb-6 text-3xl font-bold text-shama-blue">
          Who We Are
        </h2>
        <p className="mb-8 text-lg leading-relaxed text-shama-black/80">
          <strong>Shama Landscape Architects Ltd</strong> is a Kenyan-based
          design practice driven by a passion for crafting beautiful and
          functional outdoor spaces. We combine architecture, ecology, and
          artistry to produce spaces that connect people to nature while
          enhancing environmental resilience. Our portfolio spans residential,
          institutional, and public projects across Kenya and East Africa.
        </p>
        <p className="text-lg leading-relaxed text-shama-black/80">
          With a multidisciplinary team of landscape architects, horticulturists,
          and designers, we take pride in our hands-on approach — from concept
          development to site implementation — ensuring every project is both
          visionary and practical.
        </p>
      </div>

      {/* Vision & Mission */}
      <div className="py-20 bg-shama-clay/30">
        <div className="grid max-w-6xl gap-12 px-6 mx-auto md:grid-cols-2">
          <div>
            <h2 className="mb-4 text-3xl font-bold text-shama-blue">
              Our Vision
            </h2>
            <p className="text-lg leading-relaxed text-shama-black/80">
              To redefine the built environment through landscape architecture
              that inspires, restores, and sustains life for generations.
            </p>
          </div>
          <div>
            <h2 className="mb-4 text-3xl font-bold text-shama-blue">
              Our Mission
            </h2>
            <p className="text-lg leading-relaxed text-shama-black/80">
              To design and deliver innovative, sustainable, and culturally
              relevant landscape solutions that celebrate nature, community, and
              creativity.
            </p>
          </div>
        </div>
      </div>

      {/* Core Values */}
      <div className="max-w-6xl px-6 py-20 mx-auto text-center">
        <h2 className="mb-10 text-3xl font-bold text-shama-green">
          Our Core Values
        </h2>
        <div className="grid gap-10 md:grid-cols-3">
          {[
            {
              title: "Integrity",
              desc: "We build trust through honesty, transparency, and accountability in all our projects.",
            },
            {
              title: "Creativity",
              desc: "Every space is a canvas for innovation, blending art, ecology, and human experience.",
            },
            {
              title: "Sustainability",
              desc: "We prioritize environmentally conscious designs that promote long-term balance and resilience.",
            },
            {
              title: "Collaboration",
              desc: "We engage clients, communities, and professionals to co-create meaningful, inclusive spaces.",
            },
            {
              title: "Quality",
              desc: "We uphold design excellence and detail — ensuring every project meets the highest standards.",
            },
            {
              title: "Impact",
              desc: "Our work goes beyond aesthetics — shaping spaces that nurture life, identity, and belonging.",
            },
          ].map((value) => (
            <div
              key={value.title}
              className="p-8 transition bg-white shadow rounded-2xl hover:shadow-lg"
            >
              <h3 className="mb-3 text-xl font-bold text-shama-blue">
                {value.title}
              </h3>
              <p className="text-shama-black/80">{value.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Experience / Expertise */}
      <div className="py-20 bg-shama-green/10">
        <div className="max-w-6xl px-6 mx-auto text-center">
          <h2 className="mb-6 text-3xl font-bold text-shama-blue">
            Our Expertise
          </h2>
          <p className="max-w-3xl mx-auto mb-12 text-lg text-shama-black/80">
            Our work extends across residential, institutional, and civic
            landscapes — from intimate gardens to large-scale developments.
            Every project reflects our commitment to design integrity,
            innovation, and sustainability.
          </p>
          <div className="grid gap-10 md:grid-cols-3">
            {[
              "Landscape Master Planning",
              "Environmental Restoration",
              "Urban Design",
              "Garden Design",
              "Irrigation & Water Management",
              "Outdoor Furniture & Lighting",
            ].map((expertise) => (
              <div
                key={expertise}
                className="p-6 transition bg-white shadow rounded-2xl hover:bg-shama-clay/20"
              >
                <p className="font-semibold text-shama-black">{expertise}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="py-16 text-center text-white bg-shama-blue">
        <h2 className="mb-4 text-3xl font-bold">
          Let’s Build Something Beautiful
        </h2>
        <p className="max-w-2xl mx-auto mb-8 text-lg">
          From concept sketches to completed landscapes — we’re passionate about
          bringing design visions to life with purpose and sustainability.
        </p>
        <a
          href="/contact"
          className="inline-flex items-center px-8 py-4 font-semibold transition bg-white rounded-full text-shama-black hover:bg-shama-green hover:text-white"
        >
          Contact Us
        </a>
      </div>
    </section>
  );
}
