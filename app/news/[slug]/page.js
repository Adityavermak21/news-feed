import Image from 'next/image';
import { notFound } from 'next/navigation';
import newsData from '@/data/news.json';

// Generate static params for all articles
export async function generateStaticParams() {
  return newsData.articles.map((article) => ({
    slug: article.slug,
  }));
}

// Generate metadata for each article
export async function generateMetadata({ params }) {
  const article = newsData.articles.find((a) => a.slug === params.slug);

  if (!article) {
    return {
      title: 'Article Not Found',
      description: 'The article you are looking for does not exist.',
    };
  }

  return {
    title: `${article.title} | NewsPortal`,
    description: article.summary,
    openGraph: {
      title: article.title,
      description: article.summary,
      images: [
        {
          url: article.image,
          width: 1200,
          height: 630,
          alt: article.title,
        },
      ],
      type: 'article',
      publishedTime: article.date,
      authors: [article.author],
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.summary,
      images: [article.image],
    },
  };
}

export default function ArticlePage({ params }) {
  const article = newsData.articles.find((a) => a.slug === params.slug);

  if (!article) {
    notFound();
  }

  // Get related articles (same category)
  const relatedArticles = newsData.articles
    .filter(
      (a) => a.category === article.category && a.id !== article.id
    )
    .slice(0, 3);

  const publicationDate = new Date(article.date);
  const formattedDate = publicationDate.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Article Header */}
      <header className="mb-8">
        <div className="inline-block bg-primary text-white px-4 py-2 rounded-full mb-4">
          <span className="text-sm font-bold">{article.category.toUpperCase()}</span>
        </div>

        <h1 className="text-3xl md:text-5xl font-bold text-secondary mb-4 leading-tight">
          {article.title}
        </h1>

        <div className="flex items-center justify-between flex-wrap gap-4 py-4 border-y border-border">
          <div className="flex items-center space-x-4">
            <div>
              <p className="font-semibold text-secondary">{article.author}</p>
              <p className="text-sm text-gray-600">{formattedDate}</p>
            </div>
          </div>
          <div className="flex space-x-3">
            <button className="p-2 rounded-full hover:bg-light transition-colors" title="Share on Facebook">
              <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </button>
            <button className="p-2 rounded-full hover:bg-light transition-colors" title="Share on Twitter">
              <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.953 4.57a10 10 0 002.856-10.986c-1.476.86-3.073 1.498-4.756 1.748 1.681-1.006 2.967-2.605 3.57-4.507-1.579.937-3.335 1.618-5.215 1.987-1.487-1.586-3.611-2.577-5.955-2.577-4.506 0-8.164 3.658-8.164 8.164 0 .64.074 1.263.216 1.858-6.783-.338-12.805-3.591-16.822-8.538-1.756 3.025-2.766 6.532-.947 10.325 1.458 2.353 3.905 3.867 6.659 4.511-.978.594-2.02.969-3.129 1.077.942 2.901 3.717 5.045 6.852 5.118-2.764 2.163-6.245 3.45-10.04 3.45-.652 0-1.296-.038-1.921-.115 3.857 2.47 8.438 3.912 13.357 3.912 16.025 0 24.776-13.27 24.776-24.776 0-.378-.009-.755-.027-1.128 1.702-1.229 3.18-2.766 4.344-4.52z" />
              </svg>
            </button>
            <button className="p-2 rounded-full hover:bg-light transition-colors" title="Copy link">
              <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.658 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Featured Image */}
      <div className="relative w-full h-96 rounded-lg overflow-hidden mb-8 shadow-lg">
        <Image
          src={article.image}
          alt={article.title}
          fill
          className="object-cover"
          priority
          sizes="(max-width: 768px) 100vw, 896px"
        />
      </div>

      {/* Article Content */}
      <div className="prose prose-lg max-w-none mb-10">
        <div className="bg-gray-50 p-6 rounded-lg mb-8 border-l-4 border-primary">
          <p className="text-lg text-gray-700 font-semibold m-0">{article.summary}</p>
        </div>

        <div className="space-y-4 text-gray-700 leading-relaxed">
          {article.content.split('\n\n').map((paragraph, index) => (
            <p key={index} className="text-justify">
              {paragraph}
            </p>
          ))}
        </div>
      </div>

      {/* Article Footer */}
      <div className="border-y border-border py-6 my-8">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <p className="text-sm text-gray-600">Category</p>
            <p className="font-semibold text-primary">{article.category}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Last Updated</p>
            <p className="font-semibold text-secondary">{formattedDate}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Author</p>
            <p className="font-semibold text-secondary">{article.author}</p>
          </div>
        </div>
      </div>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section className="mt-12">
          <h2 className="text-2xl font-bold text-secondary mb-6">Related Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedArticles.map((relArticle) => (
              <a
                key={relArticle.id}
                href={`/news/${relArticle.slug}`}
                className="group"
              >
                <div className="relative overflow-hidden rounded-lg shadow-card hover:shadow-card-hover transition-shadow mb-3">
                  <img
                    src={relArticle.image}
                    alt={relArticle.title}
                    className="w-full h-40 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <h3 className="font-bold text-secondary group-hover:text-primary transition-colors line-clamp-2">
                  {relArticle.title}
                </h3>
                <p className="text-xs text-gray-500 mt-2">{relArticle.category}</p>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* Back to Home */}
      <div className="mt-12 pt-8 border-t border-border">
        <a
          href="/"
          className="inline-flex items-center space-x-2 text-primary hover:text-red-700 font-semibold transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          <span>Back to Home</span>
        </a>
      </div>
    </article>
  );
}
