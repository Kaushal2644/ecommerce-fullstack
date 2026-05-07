import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import apiClient from "../api/client";
import { getUserRole } from "../utils/auth";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cartMessage, setCartMessage] = useState("");
  const [search, setSearch] = useState("");
  const role = getUserRole();
  const navigate = useNavigate();

  // ✅ FIX: fetch on mount with no search by default
  useEffect(() => {
    fetchProducts("");
  }, []);

  // ✅ FIX: pass search as argument directly — no stale closure
  const fetchProducts = async (searchTerm = "") => {
    setLoading(true);
    try {
      const endpoint = searchTerm
        ? `/products/search?name=${searchTerm}`
        : "/products";
      const response = await apiClient.get(endpoint);
      setProducts(response.data);
      setError("");
    } catch (err) {
      setError("Failed to load products. Is the backend running?");
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    fetchProducts(search);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      await apiClient.delete(`/products/${id}`);
      fetchProducts(search);
    } catch (err) {
      alert("Failed to delete. Admin access required.");
    }
  };

  const addToCart = async (productId) => {
    const token = localStorage.getItem("authToken");

    if (!token || token === "undefined" || token === "null") {
      alert("Please login to add items to cart.");
      navigate("/login");
      return;
    }

    try {
      await apiClient.post("/cart", { productId, quantity: 1 });
      setCartMessage("✓ Added to cart!");
      setTimeout(() => setCartMessage(""), 2500);
    } catch (err) {
      const status = err.response?.status;
      if (status === 401 || status === 403) {
        localStorage.removeItem("authToken");
        localStorage.removeItem("user");
        window.dispatchEvent(new Event("storage"));
        alert("Your session expired. Please login again.");
        navigate("/login");
      } else {
        alert(`Failed to add to cart: ${err.response?.data?.error || err.message}`);
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-2xl text-gray-600">Loading products...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold mb-12">Products</h1>

        {cartMessage && (
          <div className="mb-4 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
            {cartMessage}
          </div>
        )}

        {role === "ADMIN" && (
          <div className="mb-6">
            <Link to="/add-product" className="bg-green-600 text-white px-4 py-2 rounded-lg">
              + Add Product
            </Link>
          </div>
        )}

        {/* Search */}
        <div className="mb-8">
          <label className="block text-gray-700 font-medium mb-2">Search</label>
          <div className="flex gap-2 max-w-md">
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={handleSearch}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
            >
              Search
            </button>
            {search && (
              <button
                onClick={() => { setSearch(""); fetchProducts(""); }}
                className="bg-gray-400 text-white px-4 py-2 rounded-lg hover:bg-gray-500"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
            {error}
          </div>
        )}

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden flex flex-col"
            >
              <Link to={`/products/${product.id}`} className="flex-grow">
                <div className="bg-gray-200 h-48 flex items-center justify-center overflow-hidden">
                  {product.imageUrl ? (
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <span className="text-gray-400 text-sm">No Image</span>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-800 mb-1">{product.name}</h3>
                  <p className="text-gray-500 text-sm mb-3 line-clamp-2">{product.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-blue-600">₹{product.price}</span>
                    <span
                      className={`px-2 py-1 rounded text-xs text-white font-medium ${
                        product.quantity > 0 ? "bg-green-500" : "bg-red-500"
                      }`}
                    >
                      {product.quantity > 0 ? "In Stock" : "Out of Stock"}
                    </span>
                  </div>
                </div>
              </Link>

              <div className="px-4 pb-4 flex flex-col gap-2">
                {product.quantity > 0 && (
                  <button
                    onClick={() => addToCart(product.id)}
                    className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition font-medium"
                  >
                    Add to Cart
                  </button>
                )}
                {role === "ADMIN" && (
                  <div className="flex gap-2">
                    <button
                      onClick={() => navigate(`/edit-product/${product.id}`)}
                      className="flex-1 bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600 text-sm"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(product.id)}
                      className="flex-1 bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700 text-sm"
                    >
                      Delete
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {products.length === 0 && !error && (
          <div className="text-center py-16 text-gray-500 text-xl">
            No products found.
          </div>
        )}
      </div>
    </div>
  );
}