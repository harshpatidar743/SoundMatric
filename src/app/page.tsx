import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
const categories = [
    {
      name: 'Earbuds',
      slug: 'buds',
      description: 'True wireless earbuds with premium sound quality',
      image: '/images/earbuds.jpg',
      icon: '🎧',
    },
    {
      name: 'Speakers',
      slug: 'speakers',
      description: 'Portable and home speakers for every occasion',
      image: '/images/speakers.jpg',
      icon: '🔊',
    },
    {
      name: 'Neckbands',
      slug: 'neckbands',
      description: 'Wireless neckbands with long battery life',
      image: '/images/neckbands.jpg',
      icon: '🎵',
    },
    {
      name: 'Earphones',
      slug: 'earphones',
      description: 'Wired and wireless earphones for everyday use',
      image: '/images/earphones.jpg',
      icon: '🎤',
    },
  ];

  const features = [
    {
      title: 'Compare Products',
      description: 'Compare specs and prices of up to 3 products side by side',
      icon: '⚖️',
    },
    {
      title: 'Best Prices',
      description: 'Find the best deals from Amazon, Flipkart and more',
      icon: '💰',
    },
    {
      title: 'Expert Reviews',
      description: 'Get detailed specs and honest user reviews',
      icon: '⭐',
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Find Your Perfect Sound
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100">
              Compare earbuds, speakers, and neckbands to find the best audio experience
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/buds"
                className="px-8 py-3 bg-white text-primary-600 font-semibold rounded-lg hover:bg-gray-100 transition"
              >
                Browse Earbuds
              </Link>
              <Link
                href="/compare"
                className="px-8 py-3 bg-primary-500 text-white font-semibold rounded-lg hover:bg-primary-400 transition"
              >
                Compare Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Browse by Category
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {categories.map((category) => (
              <Link
                key={category.slug}
                href={`/${category.slug}`}
                className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                <div className="h-48 bg-gray-200 flex items-center justify-center text-6xl">
                  {category.icon}
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-800 mb-2 group-hover:text-primary-600 transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-gray-600">{category.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Why Choose FindSound
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-lg transition-shadow duration-300"
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Find Your Perfect Audio Product?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Start comparing products and make an informed decision
          </p>
          <Link
            href="/search"
            className="inline-block px-8 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition"
          >
            Search Products
          </Link>
        </div>
      </section>
    </div>
  );
}
