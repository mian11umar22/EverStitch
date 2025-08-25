import { Link } from "react-router-dom";
import { FiInstagram, FiFacebook, FiTwitter } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-orange-50/40 to-white">
      {/* Decorative top divider */}
      <div className="h-1 w-full bg-gradient-to-r from-orange-500/70 via-orange-400/60 to-orange-500/70" />

      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Card container */}
        <div className="rounded-2xl bg-white/90 shadow-xl ring-1 ring-gray-100 p-8 sm:p-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Left: Logo + Blurb */}
            <div>
              <Link to="/" className="inline-block">
                <span className="text-2xl font-extrabold tracking-wide text-gray-900">
                  EVERSTITCH<span className="text-orange-500">.</span>
                </span>
              </Link>

              <p className="mt-3 text-sm text-gray-600 leading-6 max-w-sm">
                Timeless style, premium quality, modern comfort. Discover
                collections crafted to make you feel confident every day.
              </p>

              {/* Optional socials (no contact form) */}
              <div className="mt-4 flex items-center gap-4">
                <a
                  href="#"
                  aria-label="Instagram"
                  className="p-2 rounded-full border border-gray-200 text-gray-600 hover:text-orange-600 hover:border-orange-300 transition"
                >
                  <FiInstagram className="h-4 w-4" />
                </a>
                <a
                  href="#"
                  aria-label="Facebook"
                  className="p-2 rounded-full border border-gray-200 text-gray-600 hover:text-orange-600 hover:border-orange-300 transition"
                >
                  <FiFacebook className="h-4 w-4" />
                </a>
                <a
                  href="#"
                  aria-label="Twitter"
                  className="p-2 rounded-full border border-gray-200 text-gray-600 hover:text-orange-600 hover:border-orange-300 transition"
                >
                  <FiTwitter className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Middle: Company Links */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 tracking-wide">
                COMPANY
              </h3>
              <ul className="mt-4 space-y-2 text-sm">
                {[
                  { to: "/", label: "Home" },
                  { to: "/collection", label: "Collection" },
                  { to: "/about", label: "About" },
                  { to: "/contact", label: "Contact" },
                  { to: "/cart", label: "Cart" },
                ].map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="group inline-flex items-center gap-2 text-gray-600 hover:text-orange-600 transition"
                    >
                      <span>{item.label}</span>
                      <span className="h-[2px] w-0 bg-orange-500 transition-all duration-300 group-hover:w-6" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Highlights */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 tracking-wide">
                WHY EVERSTITCH
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="mt-1 h-2 w-2 rounded-full bg-orange-500/80" />
                  Premium quality you can feel
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 h-2 w-2 rounded-full bg-orange-500/80" />
                  Hassle‑free shopping & returns
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1 h-2 w-2 rounded-full bg-orange-500/80" />
                  New drops & curated picks
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-10 pt-6 border-t border-gray-100 text-center">
            <p className="text-xs sm:text-sm text-gray-500">
              © {new Date().getFullYear()}{" "}
              <span className="font-semibold text-gray-700">EverStitch</span> —
              All Rights Reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
