import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import apiClient from '../api/client'

export default function AddProduct() {
  const [form, setForm] = useState({
    name: '',
    description: '',
    price: '',
    quantity: '',
    imageUrl: ''
  })

  const navigate = useNavigate()

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await apiClient.post("/products", form);

      alert("Product added successfully!"); // ✅ added

      window.location.href = "/products" // redirect
      // window.location.reload()  
    } catch (err) {
      alert("Only admin can add product");
    }
  }

  return (
    <div className="p-10">
      <h1 className="text-2xl mb-6">Add Product</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input name="name" placeholder="Name" onChange={handleChange} className="border p-2 w-full" />
        <input name="description" placeholder="Description" onChange={handleChange} className="border p-2 w-full" />
        <input name="price" placeholder="Price" onChange={handleChange} className="border p-2 w-full" />
        <input name="quantity" placeholder="Quantity" onChange={handleChange} className="border p-2 w-full" />
        <input name="imageUrl" placeholder="Image URL" onChange={handleChange} className="border p-2 w-full" />

        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Add Product
        </button>
      </form>
    </div>
  )
}