import Link from "next/link";

export default function HomePage() {
  const categories = [
    { name: "Clothes", href: "/clothes", image: "/images/clothes.jpg" },
    { name: "Coffee", href: "/coffee", image: "/images/coffee.jpg" },
    { name: "Sculptures", href: "/sculptures", image: "/images/sculpture.jpg" },
    { name: "Food Destinations", href: "/food", image: "/images/food.jpg" },
    { name: "Investment Ideas", href: "/investment", image: "/images/investment.jpg" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-green-100 to-green-200 py-16">
      <h1 className="text-5xl md:text-6xl font-extrabold mb-12 text-center text-green-900 drop-shadow-lg">
        Welcome to Ethio Marketplace
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 px-6">
        {categories.map((cat) => (
          <Link
            key={cat.name}
            href={cat.href}
            className="relative overflow-hidden rounded-3xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-500 group"
          >
            {/* Category Image */}
            {cat.image && (
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-90 object-cover group-hover:scale-110 transition-transform duration-700"
              />
            )}

            {/* Overlay */}
            <div className="absolute inset-0 bg-pink bg-opacity-40 flex items-center justify-center">
              <h2 className="text-3xl md:text-4xl font-bold text-white text-center drop-shadow-lg group-hover:scale-110 transition-transform duration-500">
                {cat.name}
              </h2>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
