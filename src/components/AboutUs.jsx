"use client";
import React from "react";

export default function AboutUs() {
  return (
    <section className="bg-white text-shama-black">
      {/* Hero Banner */}
      <div className="relative h-[65vh] flex items-center justify-center bg-shama-blue/20">
        <div className="px-6 text-center">
          <h1 className="mb-4 text-5xl font-extrabold md:text-6xl text-shama-green">
            About Us
          </h1>
          <p className="max-w-3xl mx-auto text-lg text-shama-black/80">
            Rooted in Kenya, inspired by nature — shaping living spaces that
            connect people, landscape, and legacy.
          </p>
        </div>
      </div>

      {/* Intro */}
      <div className="max-w-6xl px-6 py-20 mx-auto">
        <h2 className="mb-6 text-3xl font-bold text-shama-blue">
          We Design for Connection
        </h2>
        <p className="mb-6 text-lg leading-relaxed text-shama-black/80">
          Shama Landscape Architects is a multidisciplinary practice based in
          Kenya, offering landscape design, environmental planning, and project
          implementation services across the East African region.
        </p>
        <p className="mb-6 text-lg leading-relaxed text-shama-black/80">
          Our approach integrates art and ecology — transforming land into
          meaningful places that balance aesthetics, function, and sustainability.
          Each project begins with understanding: the character of the site, the
          needs of its users, and the story the landscape should tell. We believe
          design is a dialogue between people and place — and every space can
          become a living expression of that relationship.
        </p>
        <p className="text-lg leading-relaxed text-shama-black/80">
          With experience spanning hospitality, residential, institutional, and
          civic projects, our work reflects innovation and environmental
          stewardship. From intimate courtyards to urban-scale planning, we
          collaborate with architects, engineers, and communities to create
          landscapes that endure and inspire.
        </p>
      </div>

      {/* Design Philosophy */}
      <div className="py-20 bg-shama-clay/20">
        <div className="grid items-center max-w-6xl gap-12 px-6 mx-auto md:grid-cols-2">
          <div>
            <h2 className="mb-6 text-3xl font-bold text-shama-green">
              Our Design Philosophy
            </h2>
            <p className="mb-4 text-lg leading-relaxed text-shama-black/80">
              Landscape architecture, for us, is not decoration — it’s experience.
              We design with soil, water, light, and air as our medium. We look
              for quiet intelligence in materials, native plantings, and the
              subtle ways people inhabit outdoor space.
            </p>
            <p className="text-lg leading-relaxed text-shama-black/80">
              Our philosophy centers on regeneration — working with the land’s
              natural patterns, not against them. Every path, courtyard, and
              garden tells a story of care, culture, and coexistence.
            </p>
          </div>
          <div>
            <img
              src="/assets/about-philosophy.jpg"
              alt="Design Philosophy"
              className="rounded-2xl shadow-lg object-cover w-full h-[400px]"
            />
          </div>
        </div>
      </div>

      {/* The Shama Promise */}
      <div className="max-w-6xl px-6 py-20 mx-auto text-center">
        <h2 className="mb-8 text-3xl font-bold text-shama-blue">
          The Shama Promise
        </h2>
        <p className="max-w-4xl mx-auto mb-12 text-lg leading-relaxed text-shama-black/80">
          “Shama” — meaning light — reflects our promise to illuminate outdoor
          spaces through creativity, environmental care, and timeless design.
          Our team blends technical mastery with cultural sensitivity, ensuring
          each project enhances both nature and community.
        </p>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { title: "Sustainability", desc: "Designs that conserve water, soil, and biodiversity." },
            { title: "Innovation", desc: "Creative use of materials and local craftsmanship." },
            { title: "Integrity", desc: "Transparent processes, honest partnerships." },
            { title: "Impact", desc: "Landscapes that enrich daily life and environment." },
          ].map((value) => (
            <div
              key={value.title}
              className="p-6 transition bg-white shadow rounded-xl hover:shadow-lg"
            >
              <h3 className="mb-3 text-xl font-semibold text-shama-green">
                {value.title}
              </h3>
              <p className="text-shama-black/70">{value.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Team Section */}
      <div className="py-20 bg-shama-blue/10">
        <div className="max-w-6xl px-6 mx-auto text-center">
          <h2 className="mb-10 text-3xl font-bold text-shama-green">
            Our Team
          </h2>
          <p className="max-w-3xl mx-auto mb-12 text-lg text-shama-black/80">
            Our strength lies in collaboration. The Shama team includes landscape
            architects, horticulturists, engineers, and visual artists — each
            bringing unique expertise to every project. Together, we translate
            ideas into environments that speak to people and planet.
          </p>
          <div className="grid gap-10 md:grid-cols-3">
            {[
              {
                name: "Lead Landscape Architect",
                role: "Creative Director & Design Strategist",
                img: "/assets/team/lead-architect.jpg",
              },
              {
                name: "Project Coordinator",
                role: "Site Planning & Implementation",
                img: "/assets/team/project-coordinator.jpg",
              },
              {
                name: "Environmental Consultant",
                role: "Sustainability & Ecology Integration",
                img: "/assets/team/ecologist.jpg",
              },
            ].map((member) => (
              <div
                key={member.name}
                className="p-6 transition bg-white shadow rounded-2xl hover:shadow-xl"
              >
                <img
                  src={member.img}
                  alt={member.name}
                  className="object-cover w-full h-64 mb-4 rounded-xl"
                />
                <h3 className="text-xl font-bold text-shama-blue">
                  {member.name}
                </h3>
                <p className="font-medium text-shama-green">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Closing Statement */}
      <div className="py-16 text-center bg-shama-clay/10">
        <p className="max-w-4xl mx-auto text-lg italic text-shama-black/80">
          “At Shama Landscape Architects, every design begins with listening — to
          the site, to the client, and to the land itself. We don’t just design
          spaces. We design relationships — between people and their environment.”
        </p>
      </div>
    </section>
  );
}
