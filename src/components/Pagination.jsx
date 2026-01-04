import React from "react";

export default function Pagination({ totalPages, currentPage, onPageChange }) {
  return (
    <div className="mt-4 flex justify-center space-x-2">
      {Array.from({ length: totalPages }, (_, i) => (
        <button
          key={i}
          className={`px-3 py-1 border rounded ${currentPage === i + 1 ? "bg-gray-300" : ""}`}
          onClick={() => onPageChange(i + 1)}
        >
          {i + 1}
        </button>
      ))}
    </div>
  );
}