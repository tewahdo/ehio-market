"use client";

import { useProductContext } from "../context/ProductContext";
import ProductCard from "../../components/ProductCard";

export default function ClothesPage() {
  const { approvedProducts } = useProductContext();
  const clothes = approvedProducts.filter(p => p.productType.toLowerCase() === "cloth");

  return (
    <div className="container mx-auto py-12">
      <h1 className="text-3xl font-bold mb-6">Traditional Clothes</h1>
      {clothes.length === 0 ? (
        <p className="text-gray-500">No approved clothes yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {clothes.map(p => (
            <ProductCard
              key={p.id}
              title={p.category || ""}
              description={p.description}
              company={p.company}
              contact={p.phone || p.email || "N/A"}
              image={p.image || ""}
              price={p.price?.toString()}
            />
          ))}
        </div>
      )}
    </div>
  );
}
