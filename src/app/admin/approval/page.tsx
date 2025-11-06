"use client";

import { useProductContext } from "../../context/ProductContext";
import ProductCard from "../../../components/ProductCard";

export default function AdminApproval() {
  const { pendingProducts, approvedProducts, approveProduct } = useProductContext();

  return (
    <div className="container mx-auto py-12">
      <h1 className="text-3xl font-bold mb-8 text-center">Admin Approval Dashboard</h1>

      <h2 className="text-2xl mb-4">Pending Products</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {pendingProducts.length === 0 && <p>No pending products</p>}
        {pendingProducts.map(p => (
          <div key={p.id} className="bg-white p-4 rounded-lg shadow">
            <h2 className="font-bold">{p.company}</h2>
            <p>Type: {p.productType}</p>
            <p>Category: {p.category || "N/A"}</p>
            <p>Description: {p.description}</p>
            {p.price && <p>Price: {p.price} ETB</p>}
            <p>Contact: {p.phone || p.email || "N/A"}</p>
            <button onClick={() => approveProduct(p.id)} className="mt-2 w-full bg-green-700 text-white p-2 rounded hover:bg-green-800">
              Approve
            </button>
          </div>
        ))}
      </div>

      {approvedProducts.length > 0 && (
        <>
          <h2 className="text-2xl mt-12 mb-4">Approved Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {approvedProducts.map(p => (
              <ProductCard
                key={p.id}
                title={p.category}
                description={p.description}
                company={p.company}
                contact={p.phone || p.email || "N/A"}
                image={p.image || ""}
                price={p.price?.toString()}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
