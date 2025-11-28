import Image from 'next/image';
import Link from 'next/link';

export default function HeroSection({ article }) {
  if (!article) return null;

  return (
    <section className="relative h-96 md:h-[500px] overflow-hidden rounded-lg shadow-lg">
      {/* Background Image */}
      <Image
        src={article.image}
        alt={article.title}
        fill
        className="object-cover"
        priority
        sizes="100vw"
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 text-white">
        <div className="max-w-4xl">
          <div className="inline-block bg-primary px-4 py-2 rounded-full mb-4">
            <span className="text-sm font-bold">FEATURED</span>
          </div>
          <Link href={`/news/${article.slug}`}>
            <h1 className="text-2xl md:text-4xl font-bold mb-3 hover:text-accent transition-colors cursor-pointer">
              {article.title}
            </h1>
          </Link>
          <p className="text-gray-200 text-base md:text-lg mb-4 line-clamp-2">
            {article.summary}
          </p>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-300">
              By {article.author} • {new Date(article.date).toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </span>
            <Link
              href={`/news/${article.slug}`}
              className="bg-primary hover:bg-red-700 px-6 py-2 rounded font-semibold transition-colors"
            >
              Read More →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
