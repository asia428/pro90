import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      
      {/* Navbar */}
      <header className="flex items-center justify-between px-8 py-4 bg-white shadow-md">
        <h1 className="text-2xl font-bold">DailyBlog</h1>
        <nav className="hidden md:flex space-x-6 font-medium">
          <Link href="/" className="hover:text-blue-600">Home</Link>
          <Link href="/categories" className="hover:text-blue-600">Categories</Link>
          <Link href="/about" className="hover:text-blue-600">About</Link>
          <Link href="/contact" className="hover:text-blue-600">Contact</Link>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="text-center px-8 py-20">
        <h2 className="text-5xl font-extrabold mb-6">Welcome to DailyBlog</h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Stay updated with the latest articles on technology, lifestyle, and creativity.
          Explore inspiring stories, tips, and guides written by professionals.
        </p>
      </section>

      {/* Blog Posts Section */}
      <section className="px-8 pb-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {/* Blog Card 1 */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition">
          <img 
            src="https://images.unsplash.com/photo-1522199755839-a2bacb67c546" 
            alt="Tech" 
            className="w-full h-48 object-cover"
          />
          <div className="p-6 space-y-3">
            <h3 className="text-xl font-bold">The Future of Tech</h3>
            <p className="text-gray-600">Exploring AI, Web3, and next-gen innovations that will shape tomorrow.</p>
            <button className="text-blue-600 font-semibold hover:underline">Read More →</button>
          </div>
        </div>

        {/* Blog Card 2 */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition">
          <img 
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e" 
            alt="Lifestyle" 
            className="w-full h-48 object-cover"
          />
          <div className="p-6 space-y-3">
            <h3 className="text-xl font-bold">Healthy Lifestyle Habits</h3>
            <p className="text-gray-600">Simple tips to improve your daily routine and boost productivity.</p>
            <button className="text-blue-600 font-semibold hover:underline">Read More →</button>
          </div>
        </div>

        {/* Blog Card 3 */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition">
          <img 
            src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2" 
            alt="Creativity" 
            className="w-full h-48 object-cover"
          />
          <div className="p-6 space-y-3">
            <h3 className="text-xl font-bold">Unlocking Creativity</h3>
            <p className="text-gray-600">How to spark creativity and bring your best ideas to life.</p>
            <button className="text-blue-600 font-semibold hover:underline">Read More →</button>
          </div>
        </div>
      </section>
    </div>
  );
}
