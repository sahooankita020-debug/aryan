import { Play } from 'lucide-react';

const videos = [
  {
    title: "Burna Boy - Grammy Acceptance Speech",
    thumbnail: "https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=800",
    duration: "12:34"
  },
  {
    title: "Behind the Scenes: Amapiano Documentary",
    thumbnail: "https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=800",
    duration: "24:15"
  },
  {
    title: "Exclusive Interview: Tiwa Savage",
    thumbnail: "https://images.pexels.com/photos/1916821/pexels-photo-1916821.jpeg?auto=compress&cs=tinysrgb&w=800",
    duration: "18:42"
  },
  {
    title: "Top 10 African Music Videos This Week",
    thumbnail: "https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=800",
    duration: "15:20"
  }
];

export default function VideoSpotlight() {
  return (
    <section className="py-16 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-3">
            <Play className="w-8 h-8 text-red-600" />
            <h2 className="text-3xl font-bold text-white">Video Spotlight</h2>
          </div>
          <a
            href="#"
            className="text-yellow-500 hover:text-yellow-400 font-semibold flex items-center space-x-2"
          >
            <span>Watch on YouTube</span>
            <Play className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {videos.map((video, idx) => (
            <div
              key={idx}
              className="group cursor-pointer"
            >
              <div className="relative aspect-video overflow-hidden rounded-lg mb-3">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-all flex items-center justify-center">
                  <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center transform group-hover:scale-110 transition-transform">
                    <Play className="w-8 h-8 text-white ml-1" />
                  </div>
                </div>
                <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/80 text-white text-xs font-bold rounded">
                  {video.duration}
                </div>
              </div>
              <h3 className="text-white font-bold text-sm group-hover:text-yellow-500 transition">
                {video.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
