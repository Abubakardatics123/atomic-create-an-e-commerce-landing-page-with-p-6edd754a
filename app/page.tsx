import Navbar from "@/components/Navbar";
import PromoBanner from "@/components/PromoBanner";
import HeroSection from "@/components/HeroSection";
import ProductGrid from "@/components/ProductGrid";
import CartDrawer from "@/components/CartDrawer";
import ToastContainer from "@/components/Toast";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white">
      <PromoBanner />
      <Navbar />
      <HeroSection />

      {/* Trusted brands strip */}
      <section className="bg-gray-50 border-y border-gray-100 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-semibold text-gray-400 uppercase tracking-widest mb-6">
            Trusted by top brands
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
            {["Sony", "Nike", "Apple", "Samsung", "Adidas", "Levi's"].map((brand) => (
              <span
                key={brand}
                className="text-xl font-extrabold text-gray-200 hover:text-gray-400 transition-colors cursor-default tracking-tight select-none"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </section>

      <ProductGrid />

      {/* Features strip */}
      <section className="bg-gray-50 border-t border-gray-100 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: "🚚", title: "Free Shipping", desc: "On orders over $50" },
              { icon: "↩️", title: "Easy Returns", desc: "30-day return policy" },
              { icon: "🔒", title: "Secure Payment", desc: "256-bit SSL encryption" },
              { icon: "⭐", title: "Top Rated", desc: "4.9/5 from 50K+ reviews" },
            ].map((feat) => (
              <div key={feat.title} className="flex flex-col items-center text-center gap-2 p-4">
                <span className="text-3xl">{feat.icon}</span>
                <h3 className="font-bold text-gray-900 text-sm">{feat.title}</h3>
                <p className="text-xs text-gray-500">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-gradient-to-r from-gray-900 to-gray-800 py-16 px-4">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white">
            Ready to upgrade your lifestyle?
          </h2>
          <p className="text-gray-300 text-lg">
            Join over 50,000 happy customers who shop with LuméShop every day.
          </p>
          <a
            href="#products"
            className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold px-8 py-4 rounded-full transition-all duration-200 shadow-lg shadow-orange-500/30 hover:-translate-y-0.5 text-base"
          >
            Start Shopping Now
          </a>
        </div>
      </section>

      <Footer />
      <CartDrawer />
      <ToastContainer />
    </main>
  );
}
