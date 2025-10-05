import Link from "next/link";

interface ProductCardProps {
  product: {
    _id: string;
    title: string;
    image_url: string;
    price: number;
    currency: string;
  };
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/product/${product._id}`}>
      <div className="p-4 transition border rounded hover:shadow-lg">
        <img
          src={product.image_url}
          alt={product.title}
          className="object-contain w-full h-48 mb-2"
        />
        <h3 className="text-lg font-semibold">{product.title}</h3>
        <p className="text-gray-600">
          {product.currency} {product.price}
        </p>
      </div>
    </Link>
  );
}
