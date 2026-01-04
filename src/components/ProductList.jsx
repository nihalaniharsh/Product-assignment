import React from "react";

export default function ProductList({ products, viewMode, onEdit, onDelete }) {
  if (viewMode === "list") {
    return (
      <table className="w-full border">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-2">Name</th>
            <th className="border p-2">Price</th>
            <th className="border p-2">Category</th>
            <th className="border p-2">Stock</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id} className="text-center">
              <td className="border p-2">{p.name}</td>
              <td className="border p-2">${p.price}</td>
              <td className="border p-2">{p.category}</td>
              <td className="border p-2">{p.stock}</td>
              <td className="border p-2 space-x-2">
                <button className="px-2 py-1 bg-yellow-400 rounded" onClick={() => onEdit(p)}>Edit</button>
                <button className="px-2 py-1 bg-red-500 text-white rounded" onClick={() => onDelete(p.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  } else {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {products.map(p => (
          <div key={p.id} className="border p-4 rounded bg-white shadow">
            <h2 className="font-bold text-lg">{p.name}</h2>
            <p>Price: ${p.price}</p>
            <p>Category: {p.category}</p>
            <p>Stock: {p.stock}</p>
            <p className="text-sm text-gray-600">{p.description}</p>
            <div className="mt-2 space-x-2">
              <button className="px-2 py-1 bg-yellow-400 rounded" onClick={() => onEdit(p)}>Edit</button>
              <button className="px-2 py-1 bg-red-500 text-white rounded" onClick={() => onDelete(p.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    );
  }
}