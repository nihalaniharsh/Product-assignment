
import { useState, useEffect } from "react";
import ProductForm from "./components/ProductForm";
import ProductList from "./components/ProductList";
import Pagination from "./components/Pagination";
import SearchBar from "./components/SearchBar";
import ViewToggle from "./components/ViewToggle";
import initialProducts from "./data/initialProducts.js";



function App() {
  const [products, setProducts] = useState(initialProducts);
  const [editingProduct, setEditingProduct] = useState(null);
  const [searchTerm, setSearchTerm] = useState(""); // immediate input
  const [search, setSearch] = useState("");         // debounced search
  const [viewMode, setViewMode] = useState("list");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 5;

  // --- Debounce search ---
  useEffect(() => {
    const handler = setTimeout(() => {
      setSearch(searchTerm);
      setCurrentPage(1); // reset page on search
    }, 500);

    return () => clearTimeout(handler);
  }, [searchTerm]);

  // --- Filter products by search ---
  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  // --- Pagination calculations ---
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const currentProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // --- Handle add / edit product ---
  const handleSave = (product) => {
    if (editingProduct) {
      // Edit existing product
      setProducts(products.map(p => (p.id === product.id ? product : p)));
      setEditingProduct(null);
    } else {
      // Add new product
      setProducts([...products, { ...product, id: Date.now() }]);
    }
  };

  return (
    <div className="p-4 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Product Management</h1>

      {/* Search bar with debounce */}
      <SearchBar search={searchTerm} setSearch={setSearchTerm} />

      {/* View toggle */}
      <ViewToggle viewMode={viewMode} setViewMode={setViewMode} />

      {/* Add / Edit product form */}
      <ProductForm onSave={handleSave} editingProduct={editingProduct} />

      {/* Product list */}
      <ProductList
        products={currentProducts}
        viewMode={viewMode}
        onEdit={(product) => setEditingProduct(product)}
      />

      {/* Pagination */}
      <Pagination
        totalPages={totalPages}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
      />
    </div>
  );
}

export default App;
