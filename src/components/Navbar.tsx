"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-green-700 text-white p-4 flex justify-between items-center">
      <div className="text-2xl font-bold">
        <Link href="/">Ethio Marketplace</Link>
      </div>
      <ul className="flex gap-6">
        <li><Link href="/clothes">Clothes</Link></li>
        <li><Link href="/coffee">Coffee</Link></li>
        <li><Link href="/sculptures">Sculptures</Link></li>
        <li><Link href="/food">Food</Link></li>
        <li><Link href="/investment">Investment</Link></li>
        <li><Link href="/admin/dashboard">Admin</Link></li> {/* Admin Link */}
        <li><Link href="/admin/add-product">Add Product</Link></li>

      </ul>
    </nav>
  );
}
