"use client";

import useSWR, { mutate } from "swr";
import { useState } from "react";
import { fetcher } from "../lib/fetcher";
import NavigationMenu from "../components/NavigationMenu";
import LoadingSkeleton from "../components/LoadingSkeleton";

export default function Home() {
  const { data, error, isValidating } = useSWR("http://localhost:5000/api/navigations", fetcher);
  const [scraping, setScraping] = useState(false);

  const refreshNavigations = async () => {
    setScraping(true);
    await fetch("http://localhost:5000/api/scrape/navigations", { method: "POST" });
    mutate("http://localhost:5000/api/navigations"); // refresh SWR cache
    setScraping(false);
  };

  if (!data && !error) return <LoadingSkeleton />;
  if (error) return <div className="p-4 text-red-600">Error loading navigations: {error.message}</div>;

  return (
    <div className="container p-4 mx-auto">
      <h1 className="mb-4 text-3xl font-bold">Product Data Explorer</h1>
      <button
        onClick={refreshNavigations}
        disabled={scraping || isValidating}
        className="px-4 py-2 mb-6 text-white bg-green-500 rounded hover:bg-green-600 disabled:opacity-50"
      >
        {scraping || isValidating ? "Scraping..." : "Scrape Navigations"}
      </button>

      {data && <NavigationMenu navigations={data} />}
    </div>
  );
}
