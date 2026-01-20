"use client";

import { useState } from "react";
import { HeroSearch } from "@/components/hero-search";
import { MapPin, DollarSign, Wallet, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type {
  SearchResult,
  SearchParams,
  SearchResponse,
  SearchError,
} from "@/types/search";

export default function Home() {
  const [loading, setLoading] = useState<boolean>(false);
  const [results, setResults] = useState<SearchResult[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (
    e: React.FormEvent,
    isCompany: boolean,
    formData: { firstName: string; lastName: string; companyName: string },
  ) => {
    // Prevent default if strictly needed, though HeroSearch handles it too
    // e.preventDefault();

    setError(null);
    setError(null);

    // Construct search parameters based on search type
    const searchData: SearchParams = isCompany
      ? { companyName: formData.companyName || "" }
      : {
          firstName: formData.firstName || "",
          lastName: formData.lastName || "",
        };

    // Validation
    if (isCompany && !formData.companyName) {
      setError("Please provide a company name.");
      return;
    }
    if (!isCompany && (!formData.firstName || !formData.lastName)) {
      setError("Please provide both first and last names.");
      return;
    }

    setLoading(true);
    setResults([]); // Clear previous results while loading

    try {
      const response = await fetch("/api/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(searchData),
      });

      if (!response.ok) {
        const errorData: SearchError = await response.json();
        throw new Error(errorData.error || "Search failed. Please try again.");
      }

      const data: SearchResponse = await response.json();
      setResults(data.results || []);
      if (data.results.length === 0) setError("No results found.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen pb-12 bg-slate-50 dark:bg-slate-950">
      <HeroSearch onSearch={handleSearch} loading={loading} />

      {/* Stats Bar (Replaces Sidebar) */}
      <div className="bg-primaryBlue text-white py-8 shadow-inner">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm uppercase tracking-wide opacity-80 mb-2">
            Total Unclaimed Money Available
          </p>
          <div className="text-4xl md:text-5xl font-bold font-mono tracking-tighter">
            $490,769,168.36
          </div>
          <p className="mt-4 text-sm opacity-70 max-w-2xl mx-auto">
            We collaborate with Australian & New Zealand Government databases to
            help you find money owed to you.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Error State */}
        {error && (
          <div className="max-w-2xl mx-auto mt-8 p-6 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-900 rounded-xl text-center animate-in fade-in slide-in-from-bottom-4">
            <h3 className="text-lg font-semibold text-red-600 dark:text-red-400 mb-2">
              Search Result
            </h3>
            {error === "No results found." ? (
              <p className="text-slate-600 dark:text-slate-300">
                This name doesn&apos;t exist in our database. Please try another
                name search or check your spelling.
              </p>
            ) : (
              <p className="text-red-500">{error}</p>
            )}
          </div>
        )}

        {/* Results Grid */}
        {results.length > 0 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="flex items-center justify-between border-b pb-4">
              <h3 className="text-2xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                <Wallet className="w-6 h-6 text-primaryBlue" />
                Search Results
                <span className="text-sm font-normal text-slate-500 ml-2 bg-slate-100 px-3 py-1 rounded-full">
                  {results.length} found
                </span>
              </h3>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {results.map((result, idx) => (
                <div
                  key={idx}
                  className="group bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-primaryYellow/10 to-transparent rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-150" />

                  <div className="relative z-10 space-y-4">
                    <div>
                      <h3 className="font-bold text-lg text-primaryBlue line-clamp-2 min-h-[3.5rem] mb-1">
                        {result.name}
                      </h3>
                      <div className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                        {result.type}
                      </div>
                    </div>

                    <div className="py-3 border-t border-b border-slate-100 dark:border-slate-800">
                      <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">
                        Amount Available
                      </p>
                      <p className="text-2xl font-bold text-primaryYellow flex items-center gap-1">
                        <DollarSign className="w-5 h-5" />
                        {result.amount.toFixed(2)}
                      </p>
                    </div>

                    {result.address && (
                      <div className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300">
                        <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-slate-400" />
                        <span className="line-clamp-2">{result.address}</span>
                      </div>
                    )}

                    <Button className="w-full bg-slate-900 dark:bg-slate-800 text-white hover:bg-primaryBlue transition-colors group-hover:shadow-lg mt-2">
                      Claim This Money <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
