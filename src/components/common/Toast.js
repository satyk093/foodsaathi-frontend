import React, { useEffect } from "react";

function Toast({ message, type = "success", onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const bgColor = {
    success: "bg-green-50 border-green-200 text-green-800",
    error: "bg-red-50 border-red-200 text-red-800",
    info: "bg-blue-50 border-blue-200 text-blue-800",
    warning: "bg-yellow-50 border-yellow-200 text-yellow-800"
  }[type] || "bg-green-50 border-green-200 text-green-800";

  const iconEmoji = {
    success: "✓",
    error: "✕",
    info: "ℹ",
    warning: "⚠"
  }[type] || "✓";

  return (
    <div className={`fixed top-4 right-4 flex items-center gap-3 px-6 py-3 rounded-lg border ${bgColor} shadow-lg animate-slide-in z-50`}>
      <span className="text-xl font-bold">{iconEmoji}</span>
      <span className="font-semibold">{message}</span>
      <button
        onClick={onClose}
        className="ml-2 text-lg opacity-70 hover:opacity-100 transition"
      >
        ×
      </button>
    </div>
  );
}

export default Toast;
