import { Music } from 'lucide-react';

const releases = [
  {
    artist: "Burna Boy",
    album: "I Told Them",
    cover: "https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=400"
  },
  {
    artist: "Tyla",
    album: "Water",
    cover: "https://images.pexels.com/photos/1916821/pexels-photo-1916821.jpeg?auto=compress&cs=tinysrgb&w=400"
  },
  {
    artist: "Asake",
    album: "Work of Art",
    cover: "https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=400"
  },
  {
    artist: "Diamond Platnumz",
    album: "First of All",
    cover: "https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=400"
  },
  {
    artist: "Rema",
    album: "Rave & Roses",
    cover: "https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=400"
  },
  {
    artist: "Black Sherif",
    album: "The Villain I Never Was",
    cover: "https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=400"
  }
];

export default function MusicReleases() {
  return (
    <section className="py-16 bg-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center space-x-3 mb-8">
          <Music className="w-8 h-8 text-yellow-500" />
          <h2 className="text-3xl font-bold text-white">Latest Releases</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {releases.map((release, idx) => (
            <div
              key={idx}
              className="group cursor-pointer"
            >
              <div className="relative aspect-square overflow-hidden rounded-lg mb-3">
                <img
                  src={release.cover}
                  alt={release.album}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all flex items-center justify-center">
                  <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transform scale-50 group-hover:scale-100 transition-all">
                    <Music className="w-6 h-6 text-black" />
                  </div>
                </div>
              </div>
              <h3 className="text-white font-bold text-sm group-hover:text-yellow-500 transition">
                {release.artist}
              </h3>
              <p className="text-gray-400 text-xs">{release.album}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
