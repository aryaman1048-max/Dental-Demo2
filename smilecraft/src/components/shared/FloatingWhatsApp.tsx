"use client";

import { CLINIC_INFO } from "@/lib/constants";

export default function FloatingWhatsApp() {
  const handleClick = () => {
    window.open(`https://wa.me/${CLINIC_INFO.whatsapp}`, "_blank");
  };

  return (
    <div className="fixed bottom-6 right-6 z-50" style={{ marginBottom: "env(safe-area-inset-bottom)" }}>
      {/* Pulse rings */}
      <span
        className="absolute inset-0 rounded-full bg-[#25D366] animate-pulse-ring"
        aria-hidden="true"
      />
      <span
        className="absolute inset-0 rounded-full bg-[#25D366] animate-pulse-ring"
        style={{ animationDelay: "0.7s" }}
        aria-hidden="true"
      />

      <button
        onClick={handleClick}
        aria-label="Chat with us on WhatsApp"
        title="Chat with us on WhatsApp"
        className="relative w-14 h-14 sm:w-15 sm:h-15 rounded-full bg-[#25D366] flex items-center justify-center shadow-lg hover:bg-[#20c55b] hover:scale-110 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-white focus-visible:outline-offset-2 group"
        style={{ width: "56px", height: "56px" }}
      >
        {/* Tooltip */}
        <span className="absolute right-[calc(100%+12px)] top-1/2 -translate-y-1/2 bg-[#0D1B2A] text-white text-xs font-medium px-2.5 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          Chat with us on WhatsApp
          <span className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-full border-4 border-transparent border-l-[#0D1B2A]" />
        </span>

        {/* WhatsApp SVG Icon */}
        <svg
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-7 h-7"
          aria-hidden="true"
        >
          <path
            d="M16 2C8.268 2 2 8.268 2 16c0 2.444.635 4.741 1.746 6.73L2 30l7.481-1.715A13.918 13.918 0 0016 30c7.732 0 14-6.268 14-14S23.732 2 16 2z"
            fill="white"
          />
          <path
            d="M22.5 19.355c-.315-.157-1.861-.918-2.15-1.022-.288-.104-.498-.157-.708.157-.21.315-.813.813-.996 1.022-.183.21-.367.236-.682.079-.315-.157-1.33-.49-2.533-1.563-.936-.836-1.568-1.867-1.751-2.182-.183-.315-.02-.486.137-.643.14-.14.315-.367.472-.55.157-.183.21-.315.315-.524.105-.21.052-.394-.026-.55-.079-.157-.708-1.706-.97-2.337-.256-.614-.516-.53-.708-.54-.183-.01-.394-.012-.603-.012-.21 0-.55.079-.838.394-.288.315-1.1 1.075-1.1 2.624 0 1.549 1.126 3.046 1.283 3.256.157.21 2.217 3.383 5.374 4.742 2.472 1.056 2.979.847 3.518.794.538-.052 1.738-.71 1.985-1.396.246-.686.246-1.274.172-1.397-.073-.12-.262-.194-.577-.35z"
            fill="#25D366"
          />
        </svg>
      </button>
    </div>
  );
}
