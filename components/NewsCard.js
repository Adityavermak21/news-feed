import Image from 'next/image';
import Link from 'next/link';

export default function NewsCard({ article, featured = false }) {
  return (
    <Link href={`/news/${article.slug}`}>
      <article className={`group cursor-pointer transition-transform hover:scale-105 ${
        featured ? 'md:col-span-2' : ''
      }`}>
        <div className="relative overflow-hidden rounded-lg shadow-card hover:shadow-card-hover transition-shadow">
          {/* Image Container */}
          <div className={`relative bg-gray-200 ${featured ? 'h-80' : 'h-48'}`}>
            <Image
              src={article.image}
              alt={article.title}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-300"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            {/* Category Badge */}
            <div className="absolute top-3 left-3 bg-primary text-white px-3 py-1 rounded-full text-xs font-bold">
              {article.category}
            </div>
            {/* Date Badge */}
            <div className="absolute bottom-3 right-3 bg-black bg-opacity-70 text-white px-2 py-1 rounded text-xs">
              {new Date(article.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
            </div>
          </div>

          {/* Content */}
          <div className="p-4 bg-white">
            <h3 className={`font-bold text-secondary group-hover:text-primary transition-colors ${
              featured ? 'text-xl md:text-2xl mb-2' : 'text-lg mb-1'
            }`}>
              {article.title}
            </h3>
            <p className={`text-gray-600 line-clamp-2 ${featured ? 'text-base' : 'text-sm'}`}>
              {article.summary}
            </p>
            {featured && (
              <p className="text-xs text-gray-500 mt-2">By {article.author}</p>
            )}
          </div>
        </div>
      </article>
    </Link>
  );
}
