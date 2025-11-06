"use client";

import React, { createContext, useContext, useState } from "react";

export type Product = {
  id: string;
  company: string;
  productType: string; // e.g., "cloth", "food", "sculpture"
  category?: string;
  description: string;
  email?: string;
  phone?: string;
  price?: number;
  image?: string;
};

type ProductContextType = {
  pendingProducts: Product[];
  approvedProducts: Product[];
  addPendingProduct: (product: Omit<Product, "id">) => void;
  approveProduct: (id: string) => void;
};

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export const ProductProvider = ({ children }: { children: React.ReactNode }) => {
  const [pendingProducts, setPendingProducts] = useState<Product[]>([]);
  const [approvedProducts, setApprovedProducts] = useState<Product[]>([]);

  // Add a new product to pending
  const addPendingProduct = (product: Omit<Product, "id">) => {
    const newProduct: Product = { ...product, id: Math.random().toString(36).slice(2) };
    setPendingProducts(prev => [...prev, newProduct]);
  };

  // Approve product
  const approveProduct = (id: string) => {
    const product = pendingProducts.find(p => p.id === id);
    if (!product) return;

    setApprovedProducts(prev => [...prev, product]);
    setPendingProducts(prev => prev.filter(p => p.id !== id));
  };

  return (
    <ProductContext.Provider value={{ pendingProducts, approvedProducts, addPendingProduct, approveProduct }}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProductContext = () => {
  const context = useContext(ProductContext);
  if (!context) throw new Error("useProductContext must be used within ProductProvider");
  return context;
};
