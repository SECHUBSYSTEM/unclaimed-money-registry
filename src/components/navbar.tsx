"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

const navigationItems = [
  { href: "/", label: "Home" },
  { href: "/about-us", label: "About Us" },
  { href: "/what-is-unclaimed-money", label: "What is Unclaimed Money" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact-us", label: "Contact Us" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 w-full max-w-[1080px] mx-auto z-50 transition-all duration-300 border-b",
        scrolled
          ? "bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-slate-200 dark:border-slate-800 shadow-sm"
          : "bg-white dark:bg-slate-900 border-transparent",
      )}>
      <div className="mx-auto max-w-5xl px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image
              src="/unclaimed-money-australia.png"
              alt="The Registry of Unclaimed Money"
              width={200}
              height={50}
              className="h-12 w-auto object-contain"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navigationItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "px-4 py-2 text-sm font-medium rounded-full transition-colors",
                  pathname === item.href
                    ? "bg-primaryBlue/10 text-primaryBlue"
                    : "text-slate-600 dark:text-slate-300 hover:text-primaryBlue hover:bg-slate-50 dark:hover:bg-slate-800",
                )}>
                {item.label}
              </Link>
            ))}
            <div className="ml-4 pl-4 border-l border-slate-200 dark:border-slate-700 h-6" />
            <Link href="/">
            <Button
              variant="default"
              className="bg-primaryYellow hover:bg-yellow-500 text-white shadow-md shadow-yellow-500/20 rounded-full px-6">
              Start Search
            </Button>
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div
        className={cn(
          "lg:hidden absolute top-full left-0 w-full bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shadow-xl transition-all duration-300 ease-in-out overflow-hidden",
          isOpen ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0",
        )}>
        <div className="mx-auto max-w-5xl px-4 py-4 space-y-2">
          {navigationItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className={cn(
                "block px-4 py-3 rounded-xl text-sm font-medium transition-colors",
                pathname === item.href
                  ? "bg-primaryBlue/10 text-primaryBlue"
                  : "text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800",
              )}>
              {item.label}
            </Link>
          ))}
          <Link href="/">
          <div className="pt-2">
            <Button className="w-full bg-primaryYellow hover:bg-yellow-500 text-white rounded-xl">
              Start Search
            </Button>
          </div>
          </Link>
        </div>
      </div>
    </header>
  );
}
