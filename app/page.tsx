export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="flex items-center justify-between px-10 py-6">
        <h1 className="text-2xl font-bold tracking-wide">DUXE</h1>
        <nav className="space-x-6 text-sm">
          <a href="#">Home</a>
          <a href="#">Shop</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-32">
        <h2 className="text-5xl font-extrabold tracking-tight mb-6">
          Elevate Your Style
        </h2>
        <p className="text-gray-400 max-w-xl mb-10">
          Premium streetwear crafted for confidence.  
          Designed by Duxe Fashion.
        </p>

        <button className="bg-white text-black px-8 py-3 font-semibold hover:bg-gray-200 transition">
          Shop Collection
        </button>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Duxe Fashion. All rights reserved.
      </footer>
    </main>
  );
}
