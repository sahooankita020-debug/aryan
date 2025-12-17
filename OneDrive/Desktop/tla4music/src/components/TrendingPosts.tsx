import { TrendingUp } from 'lucide-react';

const trendingArticles = [
  {
    id: 1,
    title: "Wizkid Announces 'More Love, Less Ego' World Tour",
    category: "Music",
    image: "https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=800",
    region: "West Africa"
  },
  {
    id: 2,
    title: "Tems Collaborates with Drake on New Single",
    category: "News",
    image: "https://images.pexels.com/photos/1916821/pexels-photo-1916821.jpeg?auto=compress&cs=tinysrgb&w=800",
    region: "West Africa"
  },
  {
    id: 3,
    title: "Amapiano Takes Over Global Charts",
    category: "Music",
    image: "https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=800",
    region: "South Africa"
  },
  {
    id: 4,
    title: "Diamond Platnumz Breaks YouTube Record",
    category: "News",
    image: "https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=800",
    region: "East Africa"
  }
];

export default function TrendingPosts() {
  return (
    <section className="py-16 bg-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center space-x-3 mb-8">
          <TrendingUp className="w-8 h-8 text-yellow-500" />
          <h2 className="text-3xl font-bold text-white">Trending Now</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {trendingArticles.map((article) => (
            <article
              key={article.id}
              className="group cursor-pointer"
            >
              <div className="relative h-64 overflow-hidden rounded-lg mb-4">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                <div className="absolute top-4 left-4">
                  <span className="inline-block px-3 py-1 bg-yellow-500 text-black text-xs font-bold uppercase">
                    {article.category}
                  </span>
                </div>
                <div className="absolute bottom-4 right-4">
                  <span className="inline-block px-3 py-1 bg-red-600 text-white text-xs font-bold uppercase">
                    {article.region}
                  </span>
                </div>
              </div>
              <h3 className="text-xl font-bold text-white group-hover:text-yellow-500 transition">
                {article.title}
              </h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
