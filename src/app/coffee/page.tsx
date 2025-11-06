import ProductCard from "../../components/ProductCard";

export default function CoffeePage() {
  const coffeeProducts = [
    {
      title: "Yirgacheffe Coffee Beans",
      description: "Premium Ethiopian Yirgacheffe coffee beans",
      company: "Ethiopian Coffee Co.",
      contact: "coffee@ethiopia.com",
      image: "/images/coffee1.jpg",
      price: "ETB 500/250g",
    },
    {
      title: "Sidamo Coffee Powder",
      description: "Freshly ground Sidamo coffee",
      company: "Sidamo Roasters",
      contact: "info@sidamoroasters.com",
      image: "/images/coffee2.jpg",
      price: "ETB 450/250g",
    },
  ];

  return (
    <div className="container mx-auto">
      <h1 className="text-3xl font-bold mb-6">Ethiopian Coffee</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {coffeeProducts.map((product, index) => (
          <ProductCard key={index} {...product} />
        ))}
      </div>
    </div>
  )
}
