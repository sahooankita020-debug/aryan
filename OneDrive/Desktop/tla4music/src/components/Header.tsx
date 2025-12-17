import { Menu, X, Search, Youtube, Facebook, Twitter, Instagram } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-black border-b border-yellow-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* TOP NAV */}
        <div className="flex items-center justify-between h-20">
          
          {/* LOGO + TEXT */}
          <div className="flex items-center space-x-3">
            {/* LOGO IMAGE (same as favicon) */}
            <img
              src="/favicon.png"
              alt="TLA4Music Logo"
              className="h-12 w-12 object-contain"
            />

            <span className="text-2xl font-bold text-white tracking-wide">
              TLA<span className="text-yellow-500">4</span>MUSIC
              <span className="text-red-500">&MEDIA</span>
            </span>
          </div>

          {/* DESKTOP MENU */}
          <nav className="hidden md:flex items-center space-x-10">
            <a href="#" className="text-white hover:text-yellow-500 transition font-semibold text-lg">
              Home
            </a>
            <a href="#" className="text-white hover:text-yellow-500 transition font-semibold text-lg">
              News
            </a>
            <a href="#" className="text-white hover:text-yellow-500 transition font-semibold text-lg">
              Music
            </a>
            <a href="#" className="text-white hover:text-yellow-500 transition font-semibold text-lg">
              Interviews
            </a>
            <a href="#" className="text-white hover:text-yellow-500 transition font-semibold text-lg">
              Events
            </a>
          </nav>

          {/* RIGHT SIDE ICONS */}
          <div className="flex items-center space-x-5">
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="text-white hover:text-yellow-500 transition"
            >
              <Search className="w-6 h-6" />
            </button>

            {/* Social Icons */}
            <div className="hidden md:flex items-center space-x-4">
              <a href="#" className="text-white hover:text-yellow-500 transition">
                <Youtube className="w-6 h-6" />
              </a>
              <a href="#" className="text-white hover:text-yellow-500 transition">
                <Facebook className="w-6 h-6" />
              </a>
              <a href="#" className="text-white hover:text-yellow-500 transition">
                <Twitter className="w-6 h-6" />
              </a>
              <a href="#" className="text-white hover:text-yellow-500 transition">
                <Instagram className="w-6 h-6" />
              </a>
            </div>

            {/* MOBILE MENU BUTTON */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-white"
            >
              {isMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
            </button>
          </div>
        </div>

        {/* SEARCH BAR */}
        {isSearchOpen && (
          <div className="py-4">
            <input
              type="text"
              placeholder="Search artists, news, music..."
              className="w-full px-4 py-3 bg-zinc-900 border border-yellow-500 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />
          </div>
        )}
      </div>

      {/* MOBILE MENU */}
      {isMenuOpen && (
        <div className="md:hidden bg-zinc-900 border-t border-yellow-500">
          <nav className="px-6 py-4 space-y-4">
            <a href="#" className="block text-white font-semibold text-lg hover:text-yellow-500">Home</a>
            <a href="#" className="block text-white font-semibold text-lg hover:text-yellow-500">News</a>
            <a href="#" className="block text-white font-semibold text-lg hover:text-yellow-500">Music</a>
            <a href="#" className="block text-white font-semibold text-lg hover:text-yellow-500">Interviews</a>
            <a href="#" className="block text-white font-semibold text-lg hover:text-yellow-500">Events</a>

            {/* MOBILE SOCIAL ICONS */}
            <div className="flex items-center space-x-5 pt-4 border-t border-yellow-500">
              <a href="#" className="text-white hover:text-yellow-500 transition">
                <Youtube className="w-6 h-6" />
              </a>
              <a href="#" className="text-white hover:text-yellow-500 transition">
                <Facebook className="w-6 h-6" />
              </a>
              <a href="#" className="text-white hover:text-yellow-500 transition">
                <Twitter className="w-6 h-6" />
              </a>
              <a href="#" className="text-white hover:text-yellow-500 transition">
                <Instagram className="w-6 h-6" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
