"use client";
import React, { useState } from "react";

export default function ContactForm() {
  const [step, setStep] = useState(1);
  const [status, setStatus] = useState("idle");

  const handleNext = (e) => {
    e.preventDefault();
    setStep(2);
  };

  const handleBack = (e) => {
    e.preventDefault();
    setStep(1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    const formData = new FormData(e.target);
    const response = await fetch("https://formspree.io/f/xrbywegq", {
      method: "POST",
      body: formData,
      headers: { Accept: "application/json" },
    });

    if (response.ok) {
      setStatus("success");
      e.target.reset();
    } else {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  return (
    <section className="relative py-20 bg-shama-clay text-shama-black">
      <div className="max-w-5xl px-6 mx-auto text-center">
        <h2 className="mb-4 text-4xl font-bold text-shama-green">
          Start Your Project
        </h2>
        <p className="max-w-2xl mx-auto mb-12 text-lg text-shama-black/80">
          Tell us about your vision — step by step. We’ll get back to you with
          creative ideas and a practical plan to make it real.
        </p>

        {/* ✅ Success Screen */}
        {status === "success" ? (
          <div className="max-w-3xl p-10 mx-auto bg-white shadow-xl rounded-2xl animate-fade-in">
            <div className="flex flex-col items-center justify-center space-y-4">
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-shama-green/10 text-shama-green">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-8 h-8"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold text-shama-green">
                Message Sent Successfully!
              </h3>
              <p className="max-w-md text-shama-black/80">
                Thank you for reaching out to Shama Landscape Architects.  
                Our team will review your message and get back to you shortly.
              </p>

              {/* ✅ Buttons */}
              <div className="flex flex-col items-center gap-3 mt-6">
                <a
                  href="/"
                  className="inline-block px-8 py-3 font-semibold text-white transition-all duration-300 rounded-full bg-shama-green hover:bg-shama-terra"
                >
                  ← Back to Home
                </a>

                <a
                  href="https://wa.me/254735184292?text=Hello%20Shama%20Landscape%20Architects!%20I%27d%20like%20to%20discuss%20my%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-6 py-3 font-semibold transition-all duration-300 border-2 rounded-full text-shama-green border-shama-green hover:bg-shama-green hover:text-white"
                >
                  <i className="mr-2 text-xl fab fa-whatsapp"></i>
                  Chat with us on WhatsApp
                </a>
              </div>
            </div>
          </div>
        ) : (
          /* ✅ Multi-step Form */
          <form
            onSubmit={handleSubmit}
            className={`relative overflow-hidden max-w-3xl mx-auto bg-white rounded-2xl shadow-lg transition-all duration-500 ${
              status === "error"
                ? "animate-shake ring-4 ring-red-400 shadow-red-200"
                : ""
            }`}
          >
            {/* Progress Bar */}
            <div className="relative h-2 overflow-hidden bg-shama-clay rounded-t-2xl">
              <div
                className={`absolute top-0 left-0 h-2 bg-shama-green transition-all duration-500 ${
                  step === 1 ? "w-1/2" : "w-full"
                }`}
              ></div>
            </div>

            <p className="py-3 text-sm text-center text-shama-black/60">
              Step {step} of 2
            </p>

            <div
              className="flex transition-transform duration-700 ease-in-out"
              style={{
                transform: step === 1 ? "translateX(0)" : "translateX(-100%)",
              }}
            >
              {/* Step 1 */}
              <div className="flex-shrink-0 w-full p-8 space-y-6">
                <div>
                  <label className="block mb-2 font-medium">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    required
                    className="w-full px-4 py-3 border rounded-lg border-shama-green/30 focus:outline-none focus:ring-2 focus:ring-shama-green"
                  />
                </div>

                <div>
                  <label className="block mb-2 font-medium">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 border rounded-lg border-shama-green/30 focus:outline-none focus:ring-2 focus:ring-shama-green"
                  />
                </div>

                <div>
                  <label className="block mb-2 font-medium">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    className="w-full px-4 py-3 border rounded-lg border-shama-green/30 focus:outline-none focus:ring-2 focus:ring-shama-green"
                  />
                </div>

                <div className="flex justify-end">
                  <button
                    onClick={handleNext}
                    className="px-6 py-3 font-semibold text-white transition-all rounded-lg bg-shama-green hover:bg-shama-terra"
                  >
                    Next →
                  </button>
                </div>
              </div>

              {/* Step 2 */}
              <div className="flex-shrink-0 w-full p-8 space-y-6">
                <div>
                  <label className="block mb-2 font-medium">Type of Project</label>
                  <select
                    name="projectType"
                    required
                    className="w-full px-4 py-3 border rounded-lg border-shama-green/30 focus:outline-none focus:ring-2 focus:ring-shama-green"
                  >
                    <option value="">Select a project type</option>
                    <option value="residential">Residential Landscape</option>
                    <option value="commercial">Commercial / Urban Space</option>
                    <option value="public">Public Park / Institution</option>
                    <option value="restoration">Environmental Restoration</option>
                  </select>
                </div>

                <div>
                  <label className="block mb-2 font-medium">Budget Range (KSh)</label>
                  <select
                    name="budget"
                    required
                    className="w-full px-4 py-3 border rounded-lg border-shama-green/30 focus:outline-none focus:ring-2 focus:ring-shama-green"
                  >
                    <option value="">Select your estimated budget</option>
                    <option value="below-500k">Below 500,000</option>
                    <option value="500k-1m">500,000 - 1 Million</option>
                    <option value="1m-3m">1 Million - 3 Million</option>
                    <option value="above-3m">Above 3 Million</option>
                  </select>
                </div>

                <div>
                  <label className="block mb-2 font-medium">Project Timeline</label>
                  <select
                    name="timeline"
                    required
                    className="w-full px-4 py-3 border rounded-lg border-shama-green/30 focus:outline-none focus:ring-2 focus:ring-shama-green"
                  >
                    <option value="">Select estimated duration</option>
                    <option value="1-month">1 Month</option>
                    <option value="3-months">Up to 3 Months</option>
                    <option value="6-months">Up to 6 Months</option>
                    <option value="flexible">Flexible / Not fixed</option>
                  </select>
                </div>

                <div>
                  <label className="block mb-2 font-medium">Message</label>
                  <textarea
                    name="message"
                    required
                    rows="5"
                    className="w-full px-4 py-3 border rounded-lg border-shama-green/30 focus:outline-none focus:ring-2 focus:ring-shama-green"
                  ></textarea>
                </div>

                <div className="flex justify-between">
                  <button
                    onClick={handleBack}
                    className="px-6 py-3 font-semibold transition-all border rounded-lg text-shama-green border-shama-green hover:bg-shama-green hover:text-white"
                  >
                    ← Back
                  </button>

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className={`px-6 py-3 font-semibold text-white rounded-lg transition-all ${
                      status === "sending"
                        ? "bg-shama-blue cursor-wait"
                        : "bg-shama-green hover:bg-shama-terra"
                    }`}
                  >
                    {status === "sending"
                      ? "Sending..."
                      : status === "error"
                      ? "Error! Try Again"
                      : "Send Message"}
                  </button>
                </div>
              </div>
            </div>
          </form>
        )}

        {/* Contact Info + Map */}
        <div className="mt-16">

          <iframe
            title="Shama Landscape Architects Map"
            src="https://www.google.com/maps?q=Ambwere+Plaza+Kakamega&output=embed"
            className="w-full border-0 shadow-md h-80 rounded-xl"
            allowFullScreen
            loading="lazy"
          ></iframe>
        </div>
      </div>

      {/* Animations */}
      <style jsx>{`
        @keyframes shake {
          10%, 90% { transform: translateX(-1px); }
          20%, 80% { transform: translateX(2px); }
          30%, 50%, 70% { transform: translateX(-4px); }
          40%, 60% { transform: translateX(4px); }
        }
        .animate-shake { animation: shake 0.5s; }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in { animation: fadeIn 0.6s ease-out; }
      `}</style>
    </section>
  );
}
