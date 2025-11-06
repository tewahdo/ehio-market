import ProductCard from "../../components/ProductCard";

export default function SculpturesPage() {
  const sculptureProducts = [
    {
      title: "Gonder Castle Miniature",
      description: "Handcrafted miniature of the famous Gonder castles",
      company: "Ethiopian Artisans",
      contact: "info@ethiopianart.com",
      image: "/images/sculpture1.jpg",
      price: "ETB 3,500",
    },
    {
      title: "Oromo Carving",
      description: "Traditional wooden carving from the Oromo region",
      company: "Oromo Crafts",
      contact: "contact@oromocrafts.com",
      image: "/images/sculpture2.jpg",
      price: "ETB 2,200",
    },
  ];

  return (
    <div className="container mx-auto">
      <h1 className="text-3xl font-bold mb-6">Traditional Sculptures & Artifacts</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {sculptureProducts.map((product, index) => (
          <ProductCard key={index} {...product} />
        ))}
      </div>
    </div>
  )
}
