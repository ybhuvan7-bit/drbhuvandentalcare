
"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const pathname = usePathname();

  // Detect scrolling on desktop and mobile
  useEffect(() => {
    const handleScroll = (event) => {
      const target = event?.target;

      const elementScroll =
        target instanceof Element ? target.scrollTop : 0;

      const currentScroll = Math.max(
        window.scrollY || 0,
        document.documentElement.scrollTop || 0,
        document.body.scrollTop || 0,
        elementScroll
      );

      setScrolled(currentScroll > 50);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    // Capture scroll events from nested scrolling elements too
    document.addEventListener("scroll", handleScroll, {
      passive: true,
      capture: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);

      document.removeEventListener(
        "scroll",
        handleScroll,
        true
      );
    };
  }, []);

  // Close menu after navigation
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Prevent background scrolling while menu is open
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;

    if (menuOpen) {
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  const transparentNavbar = !scrolled && !menuOpen;

  // Navbar background
  const navbarStyle = transparentNavbar
    ? "bg-transparent border-transparent shadow-none"
    : "bg-[#FFFCF7]/95 backdrop-blur-xl shadow-lg border-b border-[#EDE5DA]";

  const textStyle = transparentNavbar
    ? "text-white"
    : "text-gray-800";

  const logoStyle = transparentNavbar
    ? "text-white"
    : "text-orange-700";

  const subtitleStyle = transparentNavbar
    ? "text-white/90"
    : "text-gray-600";

  const iconStyle = transparentNavbar
    ? "text-white"
    : "text-gray-900";

  return (
    <>
      {/* MAIN NAVBAR */}
      <nav
        className={`fixed top-0 left-0 w-full z-[70] transition-all duration-300 ease-in-out ${navbarStyle}`}
      >
        <div className="max-w-7xl mx-auto px-5 py-3">
          <div className="flex items-center justify-between">

            {/* LOGO */}
            <a
              href="/"
              onClick={closeMenu}
              className="flex shrink-0 items-center gap-3"
            >
              <div className="h-16 w-16 shrink-0 overflow-hidden">
                <img
                  src="/logo.png"
                  alt="Dr. Bhuvan's Dental Laser & Implant Centre"
                  className="h-full w-full object-contain"
                />
              </div>

              <div>
                {/* Changed H1 to DIV to avoid multiple H1 tags */}
                <div
                  className={`text-xl md:text-2xl font-bold transition-colors duration-300 ${logoStyle}`}
                >
                  Dr. Bhuvan's
                </div>

                <p
                  className={`text-[10px] md:text-xs transition-colors duration-300 ${subtitleStyle}`}
                >
                  Dental Laser & Implant Centre
                </p>
              </div>
            </a>

            {/* DESKTOP NAVIGATION */}
            <ul
              className={`hidden lg:flex gap-8 font-semibold transition-colors duration-300 ${textStyle}`}
            >
              <li>
                <a href="/#home" className="hover:text-orange-500 transition">
                  Home
                </a>
              </li>

              <li>
                <a
                  href="/about"
                  className="font-bold hover:text-orange-500 transition"
                >
                  About
                </a>
              </li>

              <li>
                <a href="/#services" className="hover:text-orange-500 transition">
                  Services
                </a>
              </li>

              <li>
                <a href="/#gallery" className="hover:text-orange-500 transition">
                  Gallery
                </a>
              </li>

              <li>
                <a href="/#reviews" className="hover:text-orange-500 transition">
                  Reviews
                </a>
              </li>

              <li>
                <a href="/contact-us" className="hover:text-orange-500 transition">
                  Contact Us
                </a>
              </li>
            </ul>

            {/* DESKTOP BUTTONS */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href="/#appointment"
                className="bg-orange-600 hover:bg-orange-700 text-white px-5 py-3 rounded-full font-semibold transition duration-300"
              >
                Book Appointment
              </a>

              <a
                href="https://g.page/r/Cb9Tvhf5l8RPEBM/review"
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-orange-500 text-orange-600 hover:bg-orange-500 hover:text-white px-5 py-3 rounded-full font-semibold transition duration-300"
              >
                ⭐ Reviews
              </a>
            </div>

            {/* MOBILE MENU BUTTON */}
            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((previous) => !previous)}
              className="lg:hidden relative z-[80] pointer-events-auto touch-manipulation p-3 rounded-lg transition hover:bg-orange-50/20 focus:outline-none focus:ring-2 focus:ring-orange-500"
            >
              {menuOpen ? (
                <X size={30} className={iconStyle} />
              ) : (
                <Menu size={30} className={iconStyle} />
              )}
            </button>

          </div>
        </div>
      </nav>

      {/* MOBILE MENU OVERLAY */}
      {menuOpen && (
        <div
          id="mobile-navigation"
          className="fixed inset-0 z-[60] lg:hidden"
        >
          {/* BACKDROP */}
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={closeMenu}
            className="absolute inset-0 w-full h-full bg-black/50 cursor-default"
          />

          {/* MENU PANEL */}
          <div className="absolute top-24 left-4 right-4 max-h-[calc(100dvh-110px)] overflow-y-auto bg-[#FFFCF7] rounded-2xl border border-[#EDE5DA] shadow-2xl p-6">
            <div className="space-y-5">

              <a
                href="/#home"
                onClick={closeMenu}
                className="block text-gray-800 font-medium hover:text-orange-600 transition"
              >
                Home
              </a>

              <a
                href="/about"
                onClick={closeMenu}
                className="block text-gray-800 font-bold hover:text-orange-600 transition"
              >
                About
              </a>

              <a
                href="/#services"
                onClick={closeMenu}
                className="block text-gray-800 font-medium hover:text-orange-600 transition"
              >
                Services
              </a>

              <a
                href="/#gallery"
                onClick={closeMenu}
                className="block text-gray-800 font-medium hover:text-orange-600 transition"
              >
                Gallery
              </a>

              <a
                href="/#reviews"
                onClick={closeMenu}
                className="block text-gray-800 font-medium hover:text-orange-600 transition"
              >
                Reviews
              </a>

              <a
                href="/contact-us"
                onClick={closeMenu}
                className="block text-orange-700 font-semibold"
              >
                Contact Us
              </a>

              <hr className="border-[#EDE5DA]" />

              <a
                href="/#appointment"
                onClick={closeMenu}
                className="block bg-orange-600 hover:bg-orange-700 text-white text-center py-3 rounded-full font-semibold transition"
              >
                📅 Book Appointment
              </a>

              <a
                href="https://g.page/r/Cb9Tvhf5l8RPEBM/review"
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                className="block border-2 border-orange-500 text-orange-600 hover:bg-orange-500 hover:text-white text-center py-3 rounded-full font-semibold transition"
              >
                ⭐ Reviews
              </a>

            </div>
          </div>
        </div>
      )}
    </>
  );
}
