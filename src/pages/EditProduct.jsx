import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import apiClient from "../api/client";

export default function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    quantity: "",
    imageUrl: "",
  });

  // ✅ FETCH PRODUCT
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await apiClient.get(`/products/${id}`);
        setForm(res.data);
      } catch (err) {
        alert("Failed to load product");
      }
    };

    fetchProduct();
  }, [id]);

  // ✅ HANDLE CHANGE
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]:
        name === "price" || name === "quantity"
          ? Number(value)
          : value,
    });
  };

  // ✅ HANDLE UPDATE
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const { id: _, ...cleanForm } = form; // remove id

      await apiClient.put(`/products/update/${id}`, cleanForm);

      alert("Product updated successfully!");
      navigate("/products");

    } catch (err) {
      console.log(err);
      alert("Update failed");
    }
  };

  return (
    <div className="p-10">
      <h1 className="text-2xl mb-6">Edit Product</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input name="name" value={form.name || ""} onChange={handleChange} className="border p-2 w-full" />
        <input name="description" value={form.description || ""} onChange={handleChange} className="border p-2 w-full" />
        <input name="price" value={form.price || ""} onChange={handleChange} className="border p-2 w-full" />
        <input name="quantity" value={form.quantity || ""} onChange={handleChange} className="border p-2 w-full" />
        <input name="imageUrl" value={form.imageUrl || ""} onChange={handleChange} className="border p-2 w-full" />

        <button type="submit" className="bg-yellow-600 text-white px-4 py-2 rounded">
          Update Product
        </button>
      </form>
    </div>
  );
}