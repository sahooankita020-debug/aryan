const regions = [
  {
    name: "West Africa",
    color: "from-red-600 to-red-800",
    articles: [
      {
        title: "Davido Announces New Album Release Date",
        image: "https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=600"
      },
      {
        title: "Tiwa Savage Signs International Deal",
        image: "https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=600"
      },
      {
        title: "Afrobeats Festival Lagos Sells Out",
        image: "https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=600"
      }
    ]
  },
  {
    name: "East Africa",
    color: "from-yellow-500 to-yellow-700",
    articles: [
      {
        title: "Sauti Sol Celebrates 15 Years",
        image: "https://images.pexels.com/photos/1916821/pexels-photo-1916821.jpeg?auto=compress&cs=tinysrgb&w=600"
      },
      {
        title: "Tanzania Music Awards Nominees",
        image: "https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=600"
      },
      {
        title: "Ethiopian Jazz Revival Movement",
        image: "https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=600"
      }
    ]
  },
  {
    name: "South Africa",
    color: "from-green-600 to-green-800",
    articles: [
      {
        title: "Amapiano Producer Wins BET Award",
        image: "https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=600"
      },
      {
        title: "Cape Town Jazz Festival Returns",
        image: "https://images.pexels.com/photos/1916821/pexels-photo-1916821.jpeg?auto=compress&cs=tinysrgb&w=600"
      },
      {
        title: "SA Hip-Hop Takes Global Stage",
        image: "https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=600"
      }
    ]
  }
];

export default function RegionalSections() {
  return (
    <section className="py-16 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-white mb-12">Music by Region</h2>

        <div className="space-y-12">
          {regions.map((region, idx) => (
            <div key={idx}>
              <div className={`inline-block px-6 py-2 bg-gradient-to-r ${region.color} text-white font-bold text-xl mb-6 rounded-lg`}>
                {region.name}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {region.articles.map((article, articleIdx) => (
                  <article
                    key={articleIdx}
                    className="group cursor-pointer"
                  >
                    <div className="relative h-56 overflow-hidden rounded-lg mb-4">
                      <img
                        src={article.image}
                        alt={article.title}
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                    </div>
                    <h3 className="text-lg font-bold text-white group-hover:text-yellow-500 transition">
                      {article.title}
                    </h3>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
