"use client";
import React, { useState, useEffect } from "react";
import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  const [showText, setShowText] = useState(false);

  // Show "Chat with us!" after a short delay
  useEffect(() => {
    const timer = setTimeout(() => setShowText(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-[9999] flex items-center space-x-2">
      {/* Tooltip / Text bubble */}
      {showText && (
        <div className="px-3 py-2 mr-2 text-sm font-medium bg-white shadow-lg animate-fade-in text-shama-black rounded-xl">
          💬 Chat with us!
        </div>
      )}

      {/* WhatsApp Button */}
      <a
        href="https://wa.me/+254735184292?text=Hello%20Shama%20Landscape%20Architects%2C%20I%27d%20like%20to%20make%20an%20inquiry."
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center text-white transition-all transform bg-green-500 rounded-full shadow-lg w-14 h-14 hover:bg-green-600 hover:scale-110"
      >
        <MessageCircle size={28} />
      </a>
    </div>
  );
}
