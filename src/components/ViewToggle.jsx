import React from "react";

export default function ViewToggle({ viewMode, setViewMode }) {
  return (
    <div className="flex gap-2">
      <button className={`px-3 py- border rounded  ${viewMode === "list" ? "bg-gray-300" : ""}`} onClick={() => setViewMode("list")}>List View</button>
      <button className={`px-3 py-1 border rounded ${viewMode === "card" ? "bg-gray-300" : ""}`} onClick={() => setViewMode("card")}>Card View</button>
    </div>
  );
}