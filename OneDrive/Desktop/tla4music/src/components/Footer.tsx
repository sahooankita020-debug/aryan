import { Youtube, Facebook, Twitter, Instagram, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-zinc-900 border-t border-yellow-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">

          {/* BRAND */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              {/* LOGO IMAGE (same as header & favicon) */}
              <img
                src="/favicon.png"
                alt="TLA4Music Logo"
                className="h-10 w-10 object-contain"
              />

              <span className="text-2xl font-bold text-white tracking-wide">
                TLA<span className="text-yellow-500">4</span>MUSIC
                <span className="text-red-500">&MEDIA</span>
              </span>
            </div>

            <p className="text-gray-400 text-sm mb-4">
              African Music, News & Culture Daily
            </p>

            <div className="flex items-center space-x-4">
              <a href="#" className="text-gray-400 hover:text-red-600 transition">
                <Youtube className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-600 transition">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-pink-600 transition">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* REGIONS */}
          <div>
            <h3 className="text-white font-bold mb-4">Regions</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-yellow-500 transition text-sm">West Africa</a></li>
              <li><a href="#" className="text-gray-400 hover:text-yellow-500 transition text-sm">East Africa</a></li>
              <li><a href="#" className="text-gray-400 hover:text-yellow-500 transition text-sm">North Africa</a></li>
              <li><a href="#" className="text-gray-400 hover:text-yellow-500 transition text-sm">South Africa</a></li>
              <li><a href="#" className="text-gray-400 hover:text-yellow-500 transition text-sm">Central Africa</a></li>
            </ul>
          </div>

          {/* CONTENT */}
          <div>
            <h3 className="text-white font-bold mb-4">Content</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-yellow-500 transition text-sm">Latest News</a></li>
              <li><a href="#" className="text-gray-400 hover:text-yellow-500 transition text-sm">Music Releases</a></li>
              <li><a href="#" className="text-gray-400 hover:text-yellow-500 transition text-sm">Artist Interviews</a></li>
              <li><a href="#" className="text-gray-400 hover:text-yellow-500 transition text-sm">Video Content</a></li>
              <li><a href="#" className="text-gray-400 hover:text-yellow-500 transition text-sm">Event Coverage</a></li>
            </ul>
          </div>

          {/* NEWSLETTER */}
          <div>
            <h3 className="text-white font-bold mb-4">Newsletter</h3>
            <p className="text-gray-400 text-sm mb-4">
              Stay updated with the latest African music and entertainment news
            </p>

            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-2 bg-black border border-yellow-500 rounded-l-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-500"
              />
              <button className="px-4 py-2 bg-yellow-500 text-black font-bold rounded-r-lg hover:bg-yellow-400 transition">
                <Mail className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2024 TLA4MUSIC & MEDIA. All rights reserved.
            </p>

            <div className="flex space-x-6">
              <a href="#" className="text-gray-400 hover:text-yellow-500 transition text-sm">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-yellow-500 transition text-sm">
                Terms of Service
              </a>
              <a href="#" className="text-gray-400 hover:text-yellow-500 transition text-sm">
                Contact Us
              </a>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}
