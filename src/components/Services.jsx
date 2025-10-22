"use client";
import React from "react";

export default function Services() {
  return (
    <section className="bg-white text-shama-black">
      {/* Header Section */}
      <div className="relative h-[60vh] flex items-center justify-center bg-shama-blue/20">
        <div className="px-6 text-center">
          <h1 className="mb-4 text-5xl font-extrabold md:text-6xl text-shama-green">
            Our Services
          </h1>
          <p className="max-w-3xl mx-auto text-lg text-shama-black/80">
            We design landscapes that inspire, sustain, and belong — grounded in
            creativity, craftsmanship, and ecological intelligence.
          </p>
        </div>
      </div>

      {/* Intro */}
      <div className="max-w-6xl px-6 py-20 mx-auto">
        <h2 className="mb-6 text-3xl font-bold text-shama-blue">
          What We Do
        </h2>
        <p className="mb-6 text-lg leading-relaxed text-shama-black/80">
          At Shama Landscape Architects, our work spans the full cycle of design
          — from concept to completion. Whether creating serene gardens or
          large-scale masterplans, we deliver solutions that merge beauty with
          purpose. Each project reflects our commitment to sustainability,
          community, and timeless design.
        </p>
      </div>

      {/* Core Services */}
      <div className="py-20 bg-shama-clay/10">
        <div className="grid max-w-6xl gap-12 px-6 mx-auto md:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: "Landscape Architecture",
              desc: "Comprehensive design of outdoor environments — blending form, ecology, and functionality. We shape spaces that enhance everyday life and strengthen the relationship between people and place.",
              img: "/assets/services/landscape-architecture.jpg",
            },
            {
              title: "Environmental Planning",
              desc: "We integrate environmental principles into design, balancing development and conservation. Our work includes site analysis, ecological restoration, and sustainable land-use planning.",
              img: "/assets/services/environmental-planning.jpg",
            },
            {
              title: "Horticultural Design",
              desc: "Native planting design, seasonal palettes, and habitat creation that celebrate biodiversity and beauty — connecting color, texture, and rhythm through nature.",
              img: "/assets/services/horticultural-design.jpg",
            },
            {
              title: "Urban Design & Public Spaces",
              desc: "Designing human-centered urban environments — parks, plazas, and streetscapes that foster community engagement, accessibility, and cultural identity.",
              img: "/assets/services/urban-design.jpg",
            },
            {
              title: "Irrigation & Water Management",
              desc: "Water-wise design systems, rain harvesting, and sustainable irrigation strategies — ensuring resilience and long-term landscape health.",
              img: "/assets/services/water-management.jpg",
            },
            {
              title: "Project Implementation",
              desc: "From concept to completion, we provide site supervision, materials sourcing, and project coordination to guarantee design integrity and build quality.",
              img: "/assets/services/project-implementation.jpeg",
            },
          ].map((service) => (
            <div
              key={service.title}
              className="overflow-hidden transition bg-white shadow rounded-2xl hover:shadow-xl"
            >
              <img
                src={service.img}
                alt={service.title}
                className="object-cover w-full h-56"
              />
              <div className="p-6">
                <h3 className="mb-3 text-xl font-bold text-shama-green">
                  {service.title}
                </h3>
                <p className="text-shama-black/70">{service.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Process Section */}
      <div className="max-w-6xl px-6 py-20 mx-auto text-center">
        <h2 className="mb-10 text-3xl font-bold text-shama-blue">
          Our Design Process
        </h2>
        <p className="max-w-3xl mx-auto mb-16 text-lg text-shama-black/80">
          Each Shama project follows a transparent, collaborative design
          process — ensuring the client’s vision aligns with the site’s
          potential and environmental performance.
        </p>

        <div className="grid gap-10 md:grid-cols-4">
          {[
            { num: "01", title: "Site Understanding", text: "We begin with site visits, analysis, and community input to understand natural and cultural context." },
            { num: "02", title: "Concept Design", text: "We translate ideas into visuals — sketches, models, and renderings that communicate intent clearly." },
            { num: "03", title: "Detailed Design", text: "Technical drawings, material specifications, and planting plans to guide accurate implementation." },
            { num: "04", title: "Execution", text: "On-site supervision, collaboration with contractors, and review to maintain design integrity." },
          ].map((step) => (
            <div
              key={step.num}
              className="p-8 transition bg-white shadow rounded-2xl hover:bg-shama-clay/10"
            >
              <h3 className="mb-4 text-5xl font-extrabold text-shama-green">
                {step.num}
              </h3>
              <h4 className="mb-2 text-xl font-bold text-shama-blue">
                {step.title}
              </h4>
              <p className="text-shama-black/70">{step.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="py-16 text-center text-white bg-shama-blue">
        <h2 className="mb-4 text-3xl font-bold">
          Ready to Bring Your Vision to Life?
        </h2>
        <p className="max-w-2xl mx-auto mb-8 text-lg">
          Let’s collaborate to craft outdoor spaces that reflect identity,
          culture, and sustainability.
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
