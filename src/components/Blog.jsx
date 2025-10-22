"use client";
import React from "react";

export default function Blog() {
  const posts = [
    {
      title: "Designing for Climate Resilience in Kenya",
      category: "Sustainability",
      date: "September 2025",
      excerpt:
        "How thoughtful landscape design can help cities adapt to climate change — from rain gardens to green roofs.",
      image: "/assets/blog1.jpg",
    },
    {
      title: "Bamboo: The Future of Sustainable Construction",
      category: "Innovation",
      date: "August 2025",
      excerpt:
        "Exploring the structural, ecological, and aesthetic potential of bamboo as a renewable design material.",
      image: "/assets/blog2.jpg",
    },
    {
      title: "Transforming Urban Courtyards into Green Sanctuaries",
      category: "Urban Design",
      date: "July 2025",
      excerpt:
        "Reclaiming underused spaces for social connection and biodiversity within the dense fabric of African cities.",
      image: "/assets/blog3.jpg",
    },
  ];

  return (
    <section className="bg-white text-shama-black">
      {/* Hero Section */}
      <div className="relative h-[60vh] flex items-center justify-center bg-shama-blue/10">
        <div className="px-6 text-center">
          <h1 className="mb-4 text-5xl font-extrabold md:text-6xl text-shama-green">
            Blog & Insights
          </h1>
          <p className="max-w-2xl mx-auto text-lg text-shama-black/80">
            Exploring landscape architecture, sustainability, and the art of
            design across East Africa and beyond.
          </p>
        </div>
      </div>

      {/* Blog Grid */}
      <div className="max-w-6xl px-6 py-20 mx-auto">
        <h2 className="mb-12 text-3xl font-bold text-center text-shama-blue">
          Latest Articles
        </h2>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, i) => (
            <article
              key={i}
              className="overflow-hidden transition bg-white shadow rounded-2xl hover:shadow-lg group"
            >
              <div className="h-56 overflow-hidden bg-shama-clay/40">
                {post.image ? (
                  <img
                    src={post.image}
                    alt={post.title}
                    className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex items-center justify-center h-full text-shama-black/50">
                    No Image Available
                  </div>
                )}
              </div>
              <div className="p-6">
                <p className="mb-1 text-sm tracking-wide uppercase text-shama-green">
                  {post.category} • {post.date}
                </p>
                <h3 className="mb-3 text-xl font-bold transition text-shama-black group-hover:text-shama-blue">
                  {post.title}
                </h3>
                <p className="mb-4 text-shama-black/80">{post.excerpt}</p>
                <a
                  href="#"
                  className="font-semibold transition text-shama-green hover:text-shama-terra"
                >
                  Read more →
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Call to Action */}
      <div className="py-16 text-center text-white bg-shama-green">
        <h2 className="mb-4 text-3xl font-bold">
          Want to Collaborate or Feature a Project?
        </h2>
        <p className="max-w-2xl mx-auto mb-8 text-lg">
          We love sharing stories about sustainable landscapes, community design
          projects, and innovative materials.
        </p>
        <a
          href="/contact"
          className="inline-flex items-center px-8 py-4 font-semibold transition bg-white rounded-full text-shama-black hover:bg-shama-terra hover:text-white"
        >
          Get in Touch
        </a>
      </div>
    </section>
  );
}
