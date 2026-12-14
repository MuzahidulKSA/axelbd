"use client";

import { useState } from "react";
import {
  Snowflake,
  ShieldCheck,
  Truck,
  RefreshCw,
  Star,
  ShoppingBag,
  PhoneCall,
  Sparkles,
  CheckCircle2,
  ChevronRight,
  Menu,
  X,
} from "lucide-react";
import { SITE_CONFIG, WINTER_PRODUCTS } from "../data/products";
import QuickOrderModal from "../components/QuickOrderModal";
import PortfolioMenu from "../components/PortfolioMenu";
export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("সবগুলো");
  const [activeProduct, setActiveProduct] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const categories = ["সবগুলো", "হুডি ও সোয়েটশার্ট", "জ্যাকেট", "সোয়েটার", "শাল ও এক্সেসরিজ"];

  const filteredProducts =
    selectedCategory === "সবগুলো"
      ? WINTER_PRODUCTS
      : WINTER_PRODUCTS.filter((item) => item.category === selectedCategory);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-amber-500 selection:text-slate-950">
      {/* Top Announcement Bar */}
      <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500 text-slate-950 text-xs sm:text-sm font-bold py-2 px-4 text-center">
        ❄️ শীতকালীন স্পেশাল অফার: প্রোডাক্ট হাতে পেয়ে চেক করে পেমেন্ট করুন | সারাদেশে ক্যাশ অন ডেলিভারি!
      </div>

      {/* Sticky Navbar */}
      <header className="sticky top-0 z-40 bg-slate-950/85 backdrop-blur-md border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 to-orange-600 flex items-center justify-center text-slate-950 shadow-lg shadow-amber-500/20">
              <Snowflake className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xl font-extrabold tracking-tight text-white">
                {SITE_CONFIG.brandName}
              </span>
              <span className="hidden sm:block text-[10px] text-amber-400 font-medium -mt-1">
                WINTER EXCLUSIVE
              </span>
            </div>
          </a>
          <PortfolioMenu />

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <a href="#collection" className="hover:text-amber-400 transition">
              উইন্টার কালেকশন
            </a>
            <a href="#why-us" className="hover:text-amber-400 transition">
              কেন আমরা সেরা
            </a>
            <a href="#reviews" className="hover:text-amber-400 transition">
              কাস্টমার রিভিউ
            </a>
          </nav>

          {/* CTA & Mobile Menu Button */}
          <div className="flex items-center gap-3">
            <a
              href={`tel:${SITE_CONFIG.phone}`}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 border border-slate-700 hover:border-amber-500 text-xs font-semibold text-white transition"
            >
              <PhoneCall className="w-3.5 h-3.5 text-amber-400" />
              {SITE_CONFIG.phone}
            </a>
            <a
              href="#collection"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs sm:text-sm font-bold transition"
            >
              <ShoppingBag className="w-4 h-4" />
              অর্ডার করুন
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-slate-300 hover:bg-slate-800"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-800 bg-slate-900 px-4 py-4 space-y-3 text-sm">
            <a
              href="#collection"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-1.5 text-slate-200 hover:text-amber-400"
            >
              উইন্টার কালেকশন
            </a>
            <a
              href="#why-us"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-1.5 text-slate-200 hover:text-amber-400"
            >
              কেন আমরা সেরা
            </a>
            <a
              href="#reviews"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-1.5 text-slate-200 hover:text-amber-400"
            >
              কাস্টমার রিভিউ
            </a>
            <a
              href={`tel:${SITE_CONFIG.phone}`}
              className="flex items-center gap-2 pt-2 text-amber-400 font-semibold"
            >
              <PhoneCall className="w-4 h-4" /> হটলাইন: {SITE_CONFIG.phone}
            </a>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-800/80">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(245,158,11,0.16),_transparent_50%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                {SITE_CONFIG.tagline} — ১০০% প্রিমিয়াম কোয়ালিটি গ্যারান্টি
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.15]">
                শীতের তীব্রতায় থাকুন{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">
                  উষ্ণ ও স্টাইলিশ
                </span>
              </h1>

              <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                কোনো অগ্রিম পেমেন্ট নয়! ডেলিভারিম্যানের সামনে প্রোডাক্ট খুলে কোয়ালিটি ও সাইজ দেখে সন্তুষ্ট হলে তারপর টাকা পরিশোধ করুন।
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <a
                  href="#collection"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-extrabold text-base shadow-xl shadow-amber-500/20 transition"
                >
                  কালেকশন দেখুন <ChevronRight className="w-5 h-5" />
                </a>
                <button
                  onClick={() => setActiveProduct(WINTER_PRODUCTS[0])}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white font-bold text-base transition cursor-pointer"
                >
                  বেস্টসেলার হুডি অর্ডার করুন
                </button>
              </div>

              {/* Quick Trust Stats */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-800/80 max-w-lg mx-auto lg:mx-0">
                <div>
                  <div className="text-xl sm:text-2xl font-extrabold text-white">৫,০০০+</div>
                  <div className="text-xs text-slate-400">সন্তুষ্ট কাস্টমার</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-extrabold text-amber-400">৪.৯ ★</div>
                  <div className="text-xs text-slate-400">গড় কাস্টমার রেটিং</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-extrabold text-emerald-400">০ টাকা</div>
                  <div className="text-xs text-slate-400">অগ্রিম পেমেন্ট</div>
                </div>
              </div>
            </div>

            {/* Hero Featured Card */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden border border-slate-800 bg-slate-900 shadow-2xl">
                <img
                  src={WINTER_PRODUCTS[0].image}
                  alt={WINTER_PRODUCTS[0].name}
                  className="w-full h-80 sm:h-96 object-cover"
                />
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-amber-500 text-slate-950 text-xs font-extrabold">
                  🔥 হট ডিল — ৳{WINTER_PRODUCTS[0].oldPrice - WINTER_PRODUCTS[0].price} ছাড়
                </div>
                <div className="p-5 bg-gradient-to-t from-slate-950 via-slate-950/95 to-slate-900 flex items-center justify-between gap-4">
                  <div>
                    <h3 className="font-bold text-white text-lg">{WINTER_PRODUCTS[0].name}</h3>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-xl font-extrabold text-amber-400">
                        ৳{WINTER_PRODUCTS[0].price}
                      </span>
                      <span className="text-sm text-slate-500 line-through">
                        ৳{WINTER_PRODUCTS[0].oldPrice}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => setActiveProduct(WINTER_PRODUCTS[0])}
                    className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm transition shrink-0 cursor-pointer"
                  >
                    ১-ক্লিক অর্ডার
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges Strip */}
      <section id="why-us" className="border-b border-slate-800/80 bg-slate-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
              <ShieldCheck className="w-7 h-7 text-emerald-400 shrink-0" />
              <div>
                <h3 className="font-bold text-sm text-white">ওপেন বক্স চেকিং সুবিধা</h3>
                <p className="text-xs text-slate-400 mt-1">
                  ডেলিভারিম্যানের সামনে খুলে কাপড় ও সাইজ দেখে তারপর টাকা দিন।
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
              <RefreshCw className="w-7 h-7 text-amber-400 shrink-0" />
              <div>
                <h3 className="font-bold text-sm text-white">৭ দিনের সহজ এক্সচেঞ্জ</h3>
                <p className="text-xs text-slate-400 mt-1">
                  সাইজ ছোট-বড় হলে বা পছন্দ না হলে ঝামেলা ছাড়াই এক্সচেঞ্জ গ্যারান্টি।
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
              <Truck className="w-7 h-7 text-sky-400 shrink-0" />
              <div>
                <h3 className="font-bold text-sm text-white">সুপার ফাস্ট হোম ডেলিভারি</h3>
                <p className="text-xs text-slate-400 mt-1">
                  ঢাকায় ২৪-৪৮ ঘণ্টা এবং সারাদেশে ৪৮-৭২ ঘণ্টার মধ্যে হোম ডেলিভারি।
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
              <CheckCircle2 className="w-7 h-7 text-purple-400 shrink-0" />
              <div>
                <h3 className="font-bold text-sm text-white">১০০% অরিজিনাল ফ্যাব্রিক</h3>
                <p className="text-xs text-slate-400 mt-1">
                  প্রতিটি প্রোডাক্ট নিজস্ব কোয়ালিটি কন্ট্রোল টিম দ্বারা যাচাইকৃত।
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Winter Products Grid */}
      <section id="collection" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
              WINTER COLLECTION 2026
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white mt-1">
              আমাদের এক্সক্লুসিভ শীতের কালেকশন
            </h2>
          </div>

          {/* Category Filter Buttons */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-amber-500 text-slate-950 font-bold"
                    : "bg-slate-900 text-slate-300 border border-slate-800 hover:border-slate-600"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="group rounded-2xl bg-slate-900 border border-slate-800 hover:border-amber-500/50 overflow-hidden flex flex-col justify-between transition duration-300 shadow-lg"
            >
              <div>
                <div className="relative h-64 overflow-hidden bg-slate-950">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-950/90 border border-amber-500/40 text-amber-400 text-xs font-bold">
                    {product.badge}
                  </span>
                  <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-slate-950/85 text-xs text-slate-200 font-medium">
                    স্টক: মাত্র {product.stock}টি বাকি
                  </span>
                </div>

                <div className="p-5 space-y-2.5">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>{product.category}</span>
                    <span className="flex items-center gap-1 text-amber-400 font-semibold">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      {product.rating} ({product.reviews} রিভিউ)
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white group-hover:text-amber-400 transition">
                    {product.name}
                  </h3>

                  <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
                    {product.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {product.sizes.map((sz) => (
                      <span
                        key={sz}
                        className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-[11px] text-slate-300"
                      >
                        {sz}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-5 pb-5 pt-3 border-t border-slate-800/80 flex items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-extrabold text-amber-400">
                      ৳{product.price}
                    </span>
                    <span className="text-xs text-slate-500 line-through">
                      ৳{product.oldPrice}
                    </span>
                  </div>
                  <span className="text-[11px] text-emerald-400">ক্যাশ অন ডেলিভারি</span>
                </div>

                <button
                  onClick={() => setActiveProduct(product)}
                  className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-sm transition cursor-pointer shadow-md shadow-amber-500/10"
                >
                  অর্ডার করুন
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Verified Customer Reviews */}
      <section id="reviews" className="border-t border-slate-800 bg-slate-900/30 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
              CUSTOMER LOVE
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
              কাস্টমাররা কেন AxelBD-কে ভালোবাসেন?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: "তানভীর আহমেদ",
                location: "উত্তরা, ঢাকা",
                text: "নর্ডিক থার্মাল হুডিটা অর্ডার করেছিলাম। পরদিনই হাতে পেয়েছি, ভেতরের ফ্লিসটা সত্যিই অনেক আরামদায়ক এবং সেলাই একদম নিখুঁত।",
              },
              {
                name: "সাদিয়া ইসলাম",
                location: "চট্টগ্রাম",
                text: "অগ্রিম টাকা ছাড়া অর্ডার করা যায় বলে নিশ্চিন্তে অর্ডার করেছিলাম। কাশ্মীরি শালটা ছবির চেয়েও সুন্দর ছিল!",
              },
              {
                name: "মাহমুদুল হাসান",
                location: "রাজশাহী",
                text: "আর্কটিক পাফার জ্যাকেটটা পরে বাইক চালালে একদমই বাতাস ঢোকে না। প্রাইস অনুযায়ী কোয়ালিটি ১০/১০।",
              },
            ].map((review, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-3"
              >
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">"{review.text}"</p>
                <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
                  <div>
                    <div className="font-bold text-sm text-white">{review.name}</div>
                    <div className="text-xs text-slate-400">{review.location}</div>
                  </div>
                  <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                    ভেরিফায়েড ক্রেতা
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-400">
          <div className="flex items-center gap-2 font-bold text-white">
            <Snowflake className="w-5 h-5 text-amber-400" />
            <span>{SITE_CONFIG.brandName}</span>
          </div>
          <p className="text-xs text-center">
            © ২০২৬ {SITE_CONFIG.brandName} — সর্বস্বত্ব সংরক্ষিত | হটলাইন: {SITE_CONFIG.phone}
          </p>
        </div>
      </footer>

      {/* 1-Click Quick Order Modal */}
      <QuickOrderModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
      />
    </div>
  );
}