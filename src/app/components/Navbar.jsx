
"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const pathname = usePathname();

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Close mobile menu after navigation
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  // Premium navbar design
  const navbarStyle = scrolled
    ? "bg-[#FFFCF7]/95 backdrop-blur-xl shadow-lg border-b border-[#EDE5DA]"
    : "bg-[#FFFCF7]/95 backdrop-blur-md shadow-sm border-b border-[#EDE5DA]";

  const textStyle = "text-gray-800";
  const logoStyle = "text-orange-700";
  const subtitleStyle = "text-gray-600";
  const iconStyle = "text-gray-900";

  return (
    <>
      {/* MAIN NAVBAR */}

      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-in-out ${navbarStyle}`}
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
                <h1
                  className={`text-xl md:text-2xl font-bold transition-colors duration-300 ${logoStyle}`}
                >
                  Dr. Bhuvan's
                </h1>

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
                <a
                  href="/#home"
                  className="hover:text-orange-600 transition"
                >
                  Home
                </a>
              </li>

              <li>
                <a
                  href="/about"
                  className="font-bold hover:text-orange-600 transition"
                >
                  About
                </a>
              </li>

              <li>
                <a
                  href="/#services"
                  className="hover:text-orange-600 transition"
                >
                  Services
                </a>
              </li>

              <li>
                <a
                  href="/#gallery"
                  className="hover:text-orange-600 transition"
                >
                  Gallery
                </a>
              </li>

              <li>
                <a
                  href="/#reviews"
                  className="hover:text-orange-600 transition"
                >
                  Reviews
                </a>
              </li>

              <li>
                <a
                  href="/contact-us"
                  className="hover:text-orange-600 transition"
                >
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
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden p-2 rounded-lg transition hover:bg-orange-50"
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
        <div className="fixed inset-0 z-[60] lg:hidden">

          {/* BACKDROP */}

          <div
            className="absolute inset-0 bg-black/50"
            onClick={closeMenu}
          />

          {/* MENU PANEL */}

          <div className="absolute top-20 left-4 right-4 bg-[#FFFCF7] rounded-2xl border border-[#EDE5DA] shadow-2xl p-6">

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
