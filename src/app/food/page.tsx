import ProductCard from "../../components/ProductCard";

export default function FoodPage() {
  const foodDestinations = [
    {
      title: "Bunna Ceremony in Jimma",
      description: "Traditional coffee ceremony and local delicacies in Jimma",
      company: "Jimma Cultural Tours",
      contact: "info@jimmaculturaltours.com",
      image: "/images/food1.jpg",
    },
    {
      title: "Injera & Doro Wat in Addis",
      description: "Experience authentic Ethiopian cuisine in Addis Ababa",
      company: "Addis Food Tours",
      contact: "contact@addisfoodtours.com",
      image: "/images/food2.jpg",
    },
    {
      title: "Kitfo & Tej in Mekelle",
      description: "Taste traditional Tigray dishes and honey wine",
      company: "Mekelle Culinary",
      contact: "info@mekelleculinary.com",
      image: "/images/food3.jpg",
    },
  ];

  return (
    <div className="container mx-auto">
      <h1 className="text-3xl font-bold mb-6">Ethiopian Food Destinations</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {foodDestinations.map((destination, index) => (
          <ProductCard key={index} {...destination} />
        ))}
      </div>
    </div>
  )
}
