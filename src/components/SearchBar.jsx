import React from "react";

export default function SearchBar({ search, setSearch }) {
  return (
    <input
      type="text"
      placeholder="Search by name..."
      value={search}
      onChange={e => setSearch(e.target.value)}
      className="p-2 border rounded flex-1 mb-2 md:mb-0"
    />
  );
}