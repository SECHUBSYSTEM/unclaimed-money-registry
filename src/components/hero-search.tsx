"use client";

import { useState } from "react";
import { Search, Building2, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface HeroSearchProps {
  onSearch: (e: React.FormEvent, isCompany: boolean, data: { firstName: string; lastName: string; companyName: string }) => void;
  loading: boolean;
}

export function HeroSearch({ onSearch, loading }: HeroSearchProps) {
  const [activeTab, setActiveTab] = useState<"person" | "company">("person");
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    companyName: "",
  } as { firstName: string; lastName: string; companyName: string });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(e, activeTab === "company", formData);
  };

  return (
    <div className="relative w-full py-16 md:py-24 bg-gradient-to-br from-slate-50 to-blue-50/30 dark:from-slate-950 dark:to-slate-900 border-b">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-primaryBlue/5 rounded-full blur-3xl" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-primaryYellow/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-10 space-y-4">
          <h1 className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primaryBlue to-primaryBlue/80 dark:from-white dark:to-slate-300 tracking-tight leading-[1.1]">
            Find Your Unclaimed Money
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground/90 max-w-2xl mx-auto font-light">
            Search the official registry for Australia & New Zealand. We help
            you recover lost funds from government databases safely and
            securely.
          </p>
        </div>

        <div className="max-w-xl mx-auto bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl rounded-2xl shadow-xl border border-white/20 ring-1 ring-black/5 p-2">
          {/* Tabs */}
          <div className="grid grid-cols-2 p-1 bg-slate-100/50 dark:bg-slate-800/50 rounded-xl mb-6">
            <button
              onClick={() => setActiveTab("person")}
              className={cn(
                "flex items-center justify-center gap-2 py-2.5 text-sm font-medium rounded-lg transition-all duration-200",
                activeTab === "person"
                  ? "bg-white dark:bg-slate-800 text-primaryBlue shadow-sm"
                  : "text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200",
              )}>
              <User className="w-4 h-4" />
              Person Search
            </button>
            <button
              onClick={() => setActiveTab("company")}
              className={cn(
                "flex items-center justify-center gap-2 py-2.5 text-sm font-medium rounded-lg transition-all duration-200",
                activeTab === "company"
                  ? "bg-white dark:bg-slate-800 text-primaryBlue shadow-sm"
                  : "text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200",
              )}>
              <Building2 className="w-4 h-4" />
              Company Search
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="px-4 pb-4 space-y-4">
            {activeTab === "person" ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2 text-left">
                  <Label
                    htmlFor="firstName"
                    className="text-sm font-medium ml-1">
                    First Name
                  </Label>
                  <Input
                    id="firstName"
                    placeholder="e.g. John"
                    value={formData.firstName}
                    onChange={(e) =>
                      setFormData({ ...formData, firstName: e.target.value })
                    }
                    className="bg-white/50 dark:bg-slate-950/50 border-slate-200 dark:border-slate-800 focus:ring-primaryBlue"
                  />
                </div>
                <div className="space-y-2 text-left">
                  <Label
                    htmlFor="lastName"
                    className="text-sm font-medium ml-1">
                    Last Name
                  </Label>
                  <Input
                    id="lastName"
                    placeholder="e.g. Doe"
                    value={formData.lastName}
                    onChange={(e) =>
                      setFormData({ ...formData, lastName: e.target.value })
                    }
                    className="bg-white/50 dark:bg-slate-950/50 border-slate-200 dark:border-slate-800 focus:ring-primaryBlue"
                  />
                </div>
              </div>
            ) : (
              <div className="space-y-2 text-left">
                <Label
                  htmlFor="companyName"
                  className="text-sm font-medium ml-1">
                  Company Name
                </Label>
                <div className="relative">
                  <Building2 className="absolute left-3 top-2.5 h-5 w-5 text-slate-400" />
                  <Input
                    id="companyName"
                    placeholder="e.g. Acme Corp"
                    value={formData.companyName}
                    onChange={(e) =>
                      setFormData({ ...formData, companyName: e.target.value })
                    }
                    className="pl-10 bg-white/50 dark:bg-slate-950/50 border-slate-200 dark:border-slate-800 focus:ring-primaryBlue"
                  />
                </div>
              </div>
            )}

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-primaryYellow hover:bg-yellow-500 text-white font-bold h-12 text-base shadow-lg shadow-yellow-500/20 transition-all duration-200 hover:-translate-y-0.5">
              {loading ? (
                <span className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Searching Registry...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Search className="w-4 h-4" />
                  Search Now
                </span>
              )}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
