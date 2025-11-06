import ProductCard from "../../components/ProductCard";

export default function InvestmentPage() {
  const investmentIdeas = [
    {
      title: "Coffee Export Business",
      description: "Invest in premium Ethiopian coffee exports to global markets",
      company: "Ethiopian Coffee Exporters",
      contact: "invest@coffeeexport.com",
      image: "/images/investment1.jpg",
    },
    {
      title: "Handicraft E-commerce",
      description: "Support local artisans and sell traditional crafts online",
      company: "EthioCraft Ventures",
      contact: "info@ethiocraft.com",
      image: "/images/investment2.jpg",
    },
    {
      title: "Eco-Tourism Lodges",
      description: "Develop eco-friendly lodges in Ethiopia’s scenic regions",
      company: "Green Travel Ethiopia",
      contact: "contact@greentravel.com",
      image: "/images/investment3.jpg",
    },
  ];

  return (
    <div className="container mx-auto">
      <h1 className="text-3xl font-bold mb-6">Investment Ideas in Ethiopia</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {investmentIdeas.map((idea, index) => (
          <ProductCard key={index} {...idea} />
        ))}
      </div>
    </div>
  )
}
