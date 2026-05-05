"use client";

import { useState } from "react";
import { X, Zap } from "lucide-react";

export default function PromoBanner() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="bg-gray-900 text-white py-2.5 px-4 relative">
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-sm">
        <Zap className="w-4 h-4 text-orange-400 shrink-0" />
        <p className="text-center">
          <span className="font-bold text-orange-400">Flash Sale!</span>
          {" "}Extra 10% off sitewide today only &mdash; use code{" "}
          <span className="font-extrabold bg-orange-500 text-white px-2 py-0.5 rounded text-xs tracking-wider">FLASH10</span>
        </p>
      </div>
      <button
        onClick={() => setVisible(false)}
        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
        aria-label="Dismiss banner"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
