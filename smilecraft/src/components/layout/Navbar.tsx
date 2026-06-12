"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { NAV_LINKS, CLINIC_INFO } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navBg =
    isHome && !scrolled
      ? "bg-transparent py-4"
      : "bg-white/95 backdrop-blur-md shadow-sm py-2";

  const linkColor =
    isHome && !scrolled ? "text-white" : "text-[#0D1B2A]";

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        navBg
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 group"
            aria-label="SmileCraft Dental Home"
          >
            <div className="w-9 h-9 flex-shrink-0">
              <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                <circle cx="20" cy="20" r="20" fill="#0B6E4F" />
                <path
                  d="M20 8C15.5 8 12 11 12 15c0 2.5.8 4.5 1.5 6.5.7 2 1.5 4.5 1.5 7.5 0 1.1.9 2 2 2h6c1.1 0 2-.9 2-2 0-3 .8-5.5 1.5-7.5C27.2 19.5 28 17.5 28 15c0-4-3.5-7-8-7z"
                  fill="white"
                />
                <path
                  d="M16 15c0-2.2 1.8-4 4-4s4 1.8 4 4"
                  stroke="#0B6E4F"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <span
              className={cn(
                "font-heading font-bold text-xl transition-colors",
                isHome && !scrolled ? "text-white" : "text-[#0B6E4F]"
              )}
            >
              SmileCraft
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-3 py-2 text-sm font-medium rounded-md transition-all relative group",
                  linkColor,
                  pathname === link.href
                    ? "font-semibold text-[#0B6E4F]"
                    : "hover:text-[#0B6E4F]"
                )}
              >
                {link.label}
                <span
                  className={cn(
                    "absolute bottom-0 left-3 right-3 h-0.5 bg-[#0B6E4F] transition-transform origin-left",
                    pathname === link.href ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  )}
                />
              </Link>
            ))}
          </nav>

          {/* Right side */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={`tel:${CLINIC_INFO.phone}`}
              className={cn(
                "flex items-center gap-1.5 text-sm font-medium transition-colors",
                isHome && !scrolled ? "text-white hover:text-[#12B886]" : "text-[#0D1B2A] hover:text-[#0B6E4F]"
              )}
              aria-label={`Call us at ${CLINIC_INFO.phone}`}
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              {CLINIC_INFO.phone}
            </a>
            <Button
              asChild
              className="bg-[#0B6E4F] hover:bg-[#12B886] text-white font-semibold px-5 transition-colors"
            >
              <Link href="/book-appointment">Book Now</Link>
            </Button>
          </div>

          {/* Mobile menu trigger */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileOpen(true)}
            className={cn("lg:hidden", isHome && !scrolled ? "text-white hover:bg-white/20" : "text-[#0D1B2A]")}
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6" />
          </Button>

          {/* Mobile menu sheet */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetContent side="right" className="w-72 bg-white p-0">
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between p-4 border-b">
                  <Link
                    href="/"
                    className="flex items-center gap-2"
                    onClick={() => setMobileOpen(false)}
                  >
                    <div className="w-8 h-8">
                      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="20" cy="20" r="20" fill="#0B6E4F" />
                        <path d="M20 8C15.5 8 12 11 12 15c0 2.5.8 4.5 1.5 6.5.7 2 1.5 4.5 1.5 7.5 0 1.1.9 2 2 2h6c1.1 0 2-.9 2-2 0-3 .8-5.5 1.5-7.5C27.2 19.5 28 17.5 28 15c0-4-3.5-7-8-7z" fill="white" />
                      </svg>
                    </div>
                    <span className="font-heading font-bold text-lg text-[#0B6E4F]">SmileCraft</span>
                  </Link>
                  <Button variant="ghost" size="icon" onClick={() => setMobileOpen(false)} aria-label="Close menu">
                    <X className="w-5 h-5" />
                  </Button>
                </div>
                <nav className="flex flex-col p-4 gap-1 flex-1">
                  {NAV_LINKS.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                        pathname === link.href
                          ? "bg-[#0B6E4F]/10 text-[#0B6E4F] font-semibold"
                          : "text-[#0D1B2A] hover:bg-gray-50 hover:text-[#0B6E4F]"
                      )}
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
                <div className="p-4 border-t space-y-3">
                  <a
                    href={`tel:${CLINIC_INFO.phone}`}
                    className="flex items-center gap-2 text-sm font-medium text-[#0D1B2A]"
                  >
                    <Phone className="w-4 h-4 text-[#0B6E4F]" />
                    {CLINIC_INFO.phone}
                  </a>
                  <Button
                    asChild
                    className="w-full bg-[#0B6E4F] hover:bg-[#12B886] text-white"
                    onClick={() => setMobileOpen(false)}
                  >
                    <Link href="/book-appointment">Book Appointment</Link>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
