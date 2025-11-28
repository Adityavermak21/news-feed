import HeroSection from '@/components/HeroSection';
import CategorySection from '@/components/CategorySection';
import newsData from '@/data/news.json';

export const metadata = {
  title: 'NewsPortal - Breaking News & Updates',
  description: 'Read the latest news from India. Politics, Sports, Entertainment, Technology, Health, Business, and more categories.',
};

export default function Home() {
  const { articles } = newsData;
  
  // Featured article - most recent
  const featuredArticle = articles[0];
  
  // Get unique categories
  const categories = [...new Set(articles.map(a => a.category))];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Hero Section */}
      <HeroSection article={featuredArticle} />

      {/* Breaking News Bar */}
      <div className="my-10 p-4 bg-primary text-white rounded-lg flex items-center space-x-3">
        <div className="w-3 h-3 bg-accent rounded-full animate-pulse"></div>
        <span className="font-bold">BREAKING:</span>
        <p className="text-sm md:text-base flex-1">{featuredArticle.summary}</p>
      </div>

      {/* Latest Articles - All */}
      <section className="py-10 mb-10">
        <h2 className="text-3xl font-bold text-secondary mb-6">Latest Updates</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.slice(1, 7).map((article) => (
            <article key={article.id} className="group">
              <a href={`/news/${article.slug}`} className="block">
                <div className="relative overflow-hidden rounded-lg shadow-card hover:shadow-card-hover transition-shadow">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3 bg-primary text-white px-3 py-1 rounded-full text-xs font-bold">
                    {article.category}
                  </div>
                </div>
                <h3 className="text-lg font-bold text-secondary mt-3 group-hover:text-primary transition-colors line-clamp-2">
                  {article.title}
                </h3>
                <p className="text-gray-600 text-sm mt-2 line-clamp-2">{article.summary}</p>
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* Divider */}
      <hr className="my-12 border-border" />

      {/* Category Sections */}
      {categories.map((category) => (
        <CategorySection
          key={category}
          title={category}
          categoryId={category}
          articles={articles}
        />
      ))}

      {/* Trending Section */}
      <section className="py-10 mt-10">
        <h2 className="text-3xl font-bold text-secondary mb-6">Trending Now</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {articles.slice(0, 4).map((article, index) => (
            <a key={article.id} href={`/news/${article.slug}`} className="flex group">
              <div className="flex-shrink-0 w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold text-lg">
                {index + 1}
              </div>
              <div className="ml-4 flex-1">
                <h4 className="font-semibold text-secondary group-hover:text-primary transition-colors line-clamp-2">
                  {article.title}
                </h4>
                <p className="text-xs text-gray-500 mt-1">{article.category}</p>
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
