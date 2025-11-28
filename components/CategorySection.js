import NewsCard from './NewsCard';

export default function CategorySection({ title, categoryId, articles }) {
  const categoryArticles = articles.filter(
    (article) => article.category.toLowerCase() === categoryId.toLowerCase()
  );

  if (categoryArticles.length === 0) return null;

  return (
    <section id={categoryId.toLowerCase()} className="py-10">
      {/* Section Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-secondary mb-2">{title}</h2>
          <div className="w-12 h-1 bg-primary rounded"></div>
        </div>
        <a
          href={`#${categoryId.toLowerCase()}`}
          className="text-primary hover:text-red-700 font-semibold transition-colors"
        >
          View All →
        </a>
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categoryArticles.slice(0, 6).map((article) => (
          <NewsCard key={article.id} article={article} />
        ))}
      </div>
    </section>
  );
}
