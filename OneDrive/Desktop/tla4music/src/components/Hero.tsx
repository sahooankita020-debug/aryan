export default function Hero() {
  return (
    <section className="relative h-[600px] overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-red-600 via-yellow-500 to-green-600 opacity-20"></div>
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=1920')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-end pb-16">
        <div className="max-w-3xl">
          <div className="inline-block px-4 py-1 bg-red-600 text-white text-sm font-bold uppercase mb-4">
            Breaking News
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 leading-tight">
            Burna Boy Wins Grammy for Best Global Music Album
          </h1>
          <p className="text-xl text-gray-200 mb-6">
            Nigerian superstar makes history at the 66th Annual Grammy Awards with his latest album "I Told Them"
          </p>
          <div className="flex items-center space-x-4">
            <button className="px-8 py-3 bg-yellow-500 text-black font-bold rounded-lg hover:bg-yellow-400 transition">
              Read Full Story
            </button>
            <button className="px-8 py-3 bg-transparent border-2 border-white text-white font-bold rounded-lg hover:bg-white hover:text-black transition">
              Watch Video
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
