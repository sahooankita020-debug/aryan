import Header from './components/Header';
import Hero from './components/Hero';
import TrendingPosts from './components/TrendingPosts';
import RegionalSections from './components/RegionalSections';
import MusicReleases from './components/MusicReleases';
import VideoSpotlight from './components/VideoSpotlight';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      <Hero />
      <TrendingPosts />
      <RegionalSections />
      <MusicReleases />
      <VideoSpotlight />
      <Footer />
    </div>
  );
}

export default App;
