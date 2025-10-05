import { fetcher } from "../../../lib/fetcher";
import useSWR, { mutate } from "swr";
import { useParams } from "next/navigation";
import ProductCard from "../../../components/ProductCard";
import LoadingSkeleton from "../../../components/LoadingSkeleton";

export default function CategoryPage() {
  const params = useParams();
  const slug = params.slug;

  const { data, isLoading, error } = useSWR(`/api/categories/${slug}`, fetcher);

  const refreshCategories = async () => {
    await fetch(`/api/scrape/categories/${slug}`);
    mutate(`/api/categories/${slug}`);
  };

  if (isLoading) return <LoadingSkeleton />;
  if (error) return <div>Error loading categories</div>;

  return (
    <div className="container p-4 mx-auto">
      <h1 className="mb-4 text-2xl font-bold">Category: {slug}</h1>
      <button
        onClick={refreshCategories}
        className="px-4 py-2 mb-4 text-white bg-green-500 rounded hover:bg-green-600"
      >
        Refresh Categories
      </button>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {data?.map((category: any) => (
          <ProductCard
            key={category.slug}
            product={{
              _id: category._id,
              title: category.title,
              image_url: category.image_url || "/placeholder.png",
              price: category.price || 0,
              currency: category.currency || "$",
            }}
          />
        ))}
      </div>
    </div>
  );
}
