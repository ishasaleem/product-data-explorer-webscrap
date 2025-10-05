"use client";

import { useState } from "react";
import useSWR from "swr";

const fetcher = (url: string) => fetch(url).then(res => res.json());

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const { data: products, isLoading, error } = useSWR(
    query ? `/api/search?q=${encodeURIComponent(query)}` : null,
    fetcher
  );

  return (
    <div className="min-h-screen p-4 bg-gray-50">
      <h1 className="mb-4 text-3xl font-bold text-center">Product Search</h1>

      <div className="flex justify-center mb-6">
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Search for a book..."
          className="w-full max-w-md p-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <button
          onClick={() => {}}
          className="px-4 text-white bg-indigo-600 rounded-r-md hover:bg-indigo-700"
        >
          Search
        </button>
      </div>

      {isLoading && <p className="text-center">Loading...</p>}
      {error && <p className="text-center text-red-500">Failed to fetch products</p>}

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {products &&
          products.map((p: any) => (
            <div key={p.source_id} className="p-4 transition bg-white rounded shadow hover:shadow-lg">
              <img src={p.image_url} alt={p.title} className="object-cover w-full h-48 mb-2 rounded" />
              <h2 className="mb-1 text-lg font-semibold">{p.title}</h2>
              <p className="font-bold text-indigo-600">{p.price}</p>
              <a
                href={p.source_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-2 text-sm text-gray-500 underline"
              >
                View on World of Books
              </a>
            </div>
          ))}
      </div>

      {!isLoading && products && products.length === 0 && query && (
        <p className="mt-6 text-center text-gray-500">No products found</p>
      )}
    </div>
  );
}
