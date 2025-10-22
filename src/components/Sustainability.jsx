"use client";
import React from "react";

export default function Sustainability() {
  return (
    <section className="bg-white text-shama-black">
      {/* Hero Section */}
      <div className="relative h-[60vh] flex items-center justify-center bg-shama-green/10">
        <div className="px-6 text-center">
          <h1 className="mb-4 text-5xl font-extrabold md:text-6xl text-shama-green">
            Sustainability & Innovation
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-shama-black/80">
            We design for a future where every landscape thrives — balancing
            ecology, technology, and human experience.
          </p>
        </div>
      </div>

      {/* Philosophy */}
      <div className="max-w-6xl px-6 py-20 mx-auto">
        <h2 className="mb-6 text-3xl font-bold text-shama-blue">
          Our Sustainability Philosophy
        </h2>
        <p className="mb-8 text-lg leading-relaxed text-shama-black/80">
          At Shama Landscape Architects, sustainability is not an afterthought —
          it’s the foundation of our design process. Each project is a
          collaboration with the environment, celebrating natural systems while
          reducing ecological footprints. Our aim is to design landscapes that
          regenerate, restore, and inspire.
        </p>
        <p className="text-lg leading-relaxed text-shama-black/80">
          We integrate local materials, water-wise planting, and renewable
          technologies to ensure our projects evolve gracefully over time. From
          urban courtyards to ecological parks, we approach every design as a
          living system — responsive, resilient, and deeply rooted in place.
        </p>
      </div>

      {/* Pillars of Sustainability */}
      <div className="py-20 bg-shama-clay/30">
        <div className="max-w-6xl px-6 mx-auto text-center">
          <h2 className="mb-10 text-3xl font-bold text-shama-green">
            Our Pillars of Sustainable Design
          </h2>
          <div className="grid gap-10 md:grid-cols-3">
            {[
              {
                title: "Ecological Design",
                desc: "Restoring native vegetation, preserving habitats, and supporting biodiversity through thoughtful landscape planning.",
              },
              {
                title: "Water Conservation",
                desc: "Implementing efficient irrigation, rainwater harvesting, and permeable surfaces to promote responsible water use.",
              },
              {
                title: "Material Innovation",
                desc: "Using locally sourced, low-carbon, and recyclable materials that reduce construction waste and enhance resilience.",
              },
              {
                title: "Community Engagement",
                desc: "Designing spaces that empower local communities and support inclusive, socially responsible development.",
              },
              {
                title: "Smart Green Technologies",
                desc: "Integrating design tools like BIM, solar integration, and environmental sensors for data-driven landscape performance.",
              },
              {
                title: "Climate Responsiveness",
                desc: "Adapting design strategies to local microclimates to ensure comfort, shading, and long-term environmental balance.",
              },
            ].map((pillar) => (
              <div
                key={pillar.title}
                className="p-8 transition bg-white shadow rounded-2xl hover:shadow-lg"
              >
                <h3 className="mb-3 text-xl font-bold text-shama-blue">
                  {pillar.title}
                </h3>
                <p className="text-shama-black/80">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Innovation Section */}
      <div className="max-w-6xl px-6 py-20 mx-auto">
        <h2 className="mb-6 text-3xl font-bold text-shama-blue">
          Innovation in Practice
        </h2>
        <p className="mb-10 text-lg leading-relaxed text-shama-black/80">
          Our design studio blends traditional landscape wisdom with emerging
          technologies. We use digital visualization, 3D modeling, and
          performance simulation tools to test ideas before implementation.
          Through innovation, we bring precision, creativity, and efficiency to
          every project.
        </p>

        <div className="grid gap-10 text-center md:grid-cols-3">
          {[
            {
              title: "Digital Design Tools",
              desc: "We use Twinmotion, ArchiCAD, and GIS mapping to visualize projects in real-world context and improve decision-making.",
            },
            {
              title: "Sustainable Planting",
              desc: "Our plant palettes favor indigenous and drought-tolerant species to reduce maintenance and enhance biodiversity.",
            },
            {
              title: "Adaptive Construction",
              desc: "We experiment with bamboo, recycled aggregates, and modular detailing to achieve sustainability through innovation.",
            },
          ].map((innovation) => (
            <div
              key={innovation.title}
              className="p-8 transition bg-white shadow rounded-2xl hover:bg-shama-clay/20"
            >
              <h3 className="mb-3 text-xl font-bold text-shama-green">
                {innovation.title}
              </h3>
              <p className="text-shama-black/80">{innovation.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Call to Action */}
      <div className="py-16 text-center text-white bg-shama-green">
        <h2 className="mb-4 text-3xl font-bold">
          Let’s Design for the Future
        </h2>
        <p className="max-w-2xl mx-auto mb-8 text-lg">
          Together, we can create landscapes that are not just beautiful but
          regenerative — enriching communities and restoring nature’s balance.
        </p>
        <a
          href="/contact"
          className="inline-flex items-center px-8 py-4 font-semibold transition bg-white rounded-full text-shama-black hover:bg-shama-terra hover:text-white"
        >
          Start a Sustainable Project
        </a>
      </div>
    </section>
  );
}
