import { fetcher } from "../../../lib/fetcher";
import useSWR, { mutate } from "swr";
import { useParams } from "next/navigation";
import LoadingSkeleton from "../../../components/LoadingSkeleton";

export default function ProductDetailPage() {
  const params = useParams();
  const id = params.id;

  const { data, isLoading, error } = useSWR(`/api/product/${id}`, fetcher);

  const refreshProduct = async () => {
    await fetch(`/api/scrape/product/${id}`);
    mutate(`/api/product/${id}`);
  };

  if (isLoading) return <LoadingSkeleton />;
  if (error) return <div>Error loading product</div>;

  return (
    <div className="container p-4 mx-auto">
      <h1 className="mb-4 text-2xl font-bold">{data.title}</h1>
      <button
        onClick={refreshProduct}
        className="px-4 py-2 mb-4 text-white bg-green-500 rounded hover:bg-green-600"
      >
        Refresh Product
      </button>
      <img
        src={data.image_url}
        alt={data.title}
        className="object-contain w-full mb-4 h-96"
      />
      <p className="mb-2">{data.description}</p>
      <p className="text-lg font-semibold">
        Price: {data.currency} {data.price}
      </p>
      <p>Reviews: {data.reviews_count}</p>
      <p>Rating: {data.ratings_avg}</p>
    </div>
  );
}
