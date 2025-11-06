"use client";

import { useState } from "react";
import { useProductContext, Product } from "../../context/ProductContext";

export default function AddProductPage() {
  const { addPendingProduct } = useProductContext();

  const [formData, setFormData] = useState({
    company: "",
    productType: "",
    category: "",
    description: "",
    email: "",
    phone: "",
    price: "",
    image: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.company || !formData.productType || !formData.description) {
      alert("Please fill all required fields.");
      return;
    }

    const newProduct: Omit<Product, "id"> = {
      company: formData.company,
      productType: formData.productType.toLowerCase(),
      category: formData.category || undefined,
      description: formData.description,
      email: formData.email || undefined,
      phone: formData.phone || undefined,
      price: formData.price ? parseFloat(formData.price) : undefined,
      image: formData.image || undefined,
    };

    addPendingProduct(newProduct);
    alert("Product submitted for admin approval!");

    setFormData({ company: "", productType: "", category: "", description: "", email: "", phone: "", price: "", image: "" });
  };

  return (
    <div className="container mx-auto py-10">
      <h1 className="text-3xl font-bold text-center mb-8">Submit Product for Approval</h1>
      <form onSubmit={handleSubmit} className="max-w-xl mx-auto bg-white p-8 rounded-lg shadow-lg space-y-4">
        <input name="company" placeholder="Company Name *" value={formData.company} onChange={handleChange} className="w-full p-2 border rounded" required />
        <input name="productType" placeholder="Product Type * (cloth, food, sculpture)" value={formData.productType} onChange={handleChange} className="w-full p-2 border rounded" required />
        <input name="category" placeholder="Category" value={formData.category} onChange={handleChange} className="w-full p-2 border rounded" />
        <textarea name="description" placeholder="Description *" value={formData.description} onChange={handleChange} className="w-full p-2 border rounded" required />
        <input name="email" placeholder="Email" value={formData.email} onChange={handleChange} className="w-full p-2 border rounded" />
        <input name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange} className="w-full p-2 border rounded" />
        <input name="price" type="number" placeholder="Price" value={formData.price} onChange={handleChange} className="w-full p-2 border rounded" />
        <input name="image" placeholder="Image URL" value={formData.image} onChange={handleChange} className="w-full p-2 border rounded" />
        <button type="submit" className="w-full bg-green-700 text-white py-2 rounded hover:bg-green-800">Submit for Approval</button>
      </form>
    </div>
  );
}
