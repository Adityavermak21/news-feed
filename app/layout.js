import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'NewsPortal - Your Trusted News Source',
  description: 'Stay updated with latest news from India and around the world. Politics, Sports, Entertainment, Technology, and more.',
  keywords: 'news, India, politics, sports, entertainment, technology, health',
  openGraph: {
    title: 'NewsPortal - Your Trusted News Source',
    description: 'Stay updated with latest news from India and around the world.',
    url: 'https://newsportal.com',
    siteName: 'NewsPortal',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1491573156571-481833761820?w=1200&h=630&fit=crop',
        width: 1200,
        height: 630,
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NewsPortal - Your Trusted News Source',
    description: 'Stay updated with latest news from India and around the world.',
    images: ['https://images.unsplash.com/photo-1491573156571-481833761820?w=1200&h=630&fit=crop'],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect fill='%23DC2626' width='100' height='100'/><text x='50' y='75' font-size='60' font-weight='bold' text-anchor='middle' fill='white'>NP</text></svg>" />
      </head>
      <body className="bg-light text-secondary">
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
