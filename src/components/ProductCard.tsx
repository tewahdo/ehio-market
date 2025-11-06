type ProductCardProps = {
  title?: string;
  description: string;
  company: string;
  contact: string;
  image?: string;
  price?: string | number;
};

export default function ProductCard({ title, description, company, contact, image, price }: ProductCardProps) {
  return (
    <div className="bg-white rounded-lg shadow hover:shadow-lg p-4 transition-transform transform hover:scale-105">
      {image && <img src={image} alt={company} className="w-full h-48 object-cover rounded mb-4" />}
      <h2 className="font-bold text-xl mb-1">{title || company}</h2>
      <p className="text-gray-700 mb-2 line-clamp-3">{description}</p>
      {price && <p className="font-semibold text-green-700 mt-2">Price: {price} ETB</p>}
      <p className="text-gray-500 mt-2 text-sm"><span className="font-medium">Contact:</span> {contact}</p>
    </div>
  );
}
