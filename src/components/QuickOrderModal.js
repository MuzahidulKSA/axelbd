"use client";

import { useState } from "react";
import { X, CheckCircle2, ShieldCheck, Truck, PhoneCall } from "lucide-react";
import { SITE_CONFIG } from "../data/products";

export default function QuickOrderModal({ product, onClose }) {
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || "L");
  const [quantity, setQuantity] = useState(1);
  const [area, setArea] = useState("inside");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (!product) return null;

  const deliveryFee =
    area === "inside"
      ? SITE_CONFIG.deliveryChargeInside
      : SITE_CONFIG.deliveryChargeOutside;
  const subtotal = product.price * quantity;
  const total = subtotal + deliveryFee;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="relative w-full max-w-lg rounded-2xl bg-slate-900 border border-slate-800 text-white shadow-2xl overflow-hidden my-8">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/60">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-400">
              দ্রুত অর্ডার (Cash On Delivery)
            </span>
            <h3 className="text-lg font-bold text-white">{product.name}</h3>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-2 text-slate-400 hover:bg-slate-800 hover:text-white transition"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-8 text-center space-y-4">
            <div className="mx-auto w-16 h-16 rounded-full bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <h4 className="text-2xl font-bold text-white">
              ধন্যবাদ, {name}! আপনার অর্ডারটি গৃহীত হয়েছে
            </h4>
            <p className="text-slate-300 text-sm leading-relaxed">
              আমাদের প্রতিনিধি খুব শীঘ্রই <span className="text-amber-400 font-semibold">{phone}</span> নম্বরে কল করে অর্ডারটি কনফার্ম করবেন। প্রোডাক্ট হাতে পেয়ে চেক করে টাকা পরিশোধ করবেন।
            </p>
            <div className="rounded-xl bg-slate-950/80 border border-slate-800 p-4 text-left text-sm space-y-1">
              <p className="text-slate-400">
                প্রোডাক্ট: <span className="text-white font-medium">{product.name} ({selectedSize} × {quantity})</span>
              </p>
              <p className="text-slate-400">
                সর্বমোট বিল: <span className="text-amber-400 font-bold">৳{total}</span> (ডেলিভারি চার্জসহ)
              </p>
            </div>
            <button
              onClick={onClose}
              className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold transition cursor-pointer"
            >
              আরও প্রোডাক্ট দেখুন
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            {/* Product Summary */}
            <div className="flex items-center gap-4 rounded-xl bg-slate-950/70 p-3 border border-slate-800">
              <img
                src={product.image}
                alt={product.name}
                className="w-16 h-16 rounded-lg object-cover"
              />
              <div className="flex-1">
                <p className="font-semibold text-sm text-white">{product.name}</p>
                <p className="text-xs text-slate-400">রঙ: {product.color}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-amber-400 font-bold">৳{product.price}</span>
                  <span className="text-xs text-slate-500 line-through">৳{product.oldPrice}</span>
                </div>
              </div>
              <div className="flex items-center gap-2 bg-slate-900 border border-slate-700 rounded-lg px-2 py-1">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-2 text-slate-300 hover:text-white font-bold"
                >
                  -
                </button>
                <span className="text-sm font-semibold w-4 text-center">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="px-2 text-slate-300 hover:text-white font-bold"
                >
                  +
                </button>
              </div>
            </div>

            {/* Size Selection */}
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-2">
                সাইজ নির্বাচন করুন:
              </label>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-1.5 rounded-lg text-sm font-semibold border transition cursor-pointer ${
                      selectedSize === size
                        ? "bg-amber-500 text-slate-950 border-amber-500"
                        : "bg-slate-950 text-slate-300 border-slate-700 hover:border-slate-500"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Customer Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-slate-300 mb-1">আপনার নাম *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="যেমন: আরিফুল ইসলাম"
                  className="w-full rounded-xl bg-slate-950 border border-slate-700 px-3.5 py-2.5 text-sm text-white focus:border-amber-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-300 mb-1">মোবাইল নম্বর *</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="01XXXXXXXXX"
                  className="w-full rounded-xl bg-slate-950 border border-slate-700 px-3.5 py-2.5 text-sm text-white focus:border-amber-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs text-slate-300 mb-1">সম্পূর্ণ ডেলিভারি ঠিকানা *</label>
              <input
                type="text"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="বাসা/রোড নং, এলাকা, থানা ও জেলা"
                className="w-full rounded-xl bg-slate-950 border border-slate-700 px-3.5 py-2.5 text-sm text-white focus:border-amber-500 focus:outline-none"
              />
            </div>

            {/* Delivery Zone */}
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setArea("inside")}
                className={`p-2.5 rounded-xl border text-left text-xs transition cursor-pointer ${
                  area === "inside"
                    ? "border-amber-500 bg-amber-500/10 text-white"
                    : "border-slate-800 bg-slate-950 text-slate-400"
                }`}
              >
                <div className="font-bold">ঢাকার ভেতরে</div>
                <div>ডেলিভারি চার্জ ৳{SITE_CONFIG.deliveryChargeInside}</div>
              </button>
              <button
                type="button"
                onClick={() => setArea("outside")}
                className={`p-2.5 rounded-xl border text-left text-xs transition cursor-pointer ${
                  area === "outside"
                    ? "border-amber-500 bg-amber-500/10 text-white"
                    : "border-slate-800 bg-slate-950 text-slate-400"
                }`}
              >
                <div className="font-bold">ঢাকার বাইরে সারাদেশ</div>
                <div>ডেলিভারি চার্জ ৳{SITE_CONFIG.deliveryChargeOutside}</div>
              </button>
            </div>

            {/* Total Calculation */}
            <div className="rounded-xl bg-slate-950 p-3.5 border border-slate-800 space-y-1.5 text-sm">
              <div className="flex justify-between text-slate-400">
                <span>প্রোডাক্ট মূল্য ({quantity}টি)</span>
                <span>৳{subtotal}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>ডেলিভারি চার্জ</span>
                <span>৳{deliveryFee}</span>
              </div>
              <div className="flex justify-between font-bold text-base text-white pt-1.5 border-t border-slate-800">
                <span>সর্বমোট পরিশোধযোগ্য</span>
                <span className="text-amber-400">৳{total}</span>
              </div>
            </div>

            {/* Trust note */}
            <div className="flex items-center justify-between text-[11px] text-slate-400 px-1">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-4 h-4 text-emerald-400" /> অগ্রিম ১ টাকাও দিতে হবে না
              </span>
              <span className="flex items-center gap-1">
                <Truck className="w-4 h-4 text-amber-400" /> ২৪-৭২ ঘণ্টায় ডেলিভারি
              </span>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-extrabold text-base shadow-lg shadow-amber-500/20 transition cursor-pointer"
            >
              অর্ডার কনফার্ম করুন — ৳{total}
            </button>

            <div className="text-center">
              <a
                href={`tel:${SITE_CONFIG.phone}`}
                className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-amber-400 transition"
              >
                <PhoneCall className="w-3.5 h-3.5" /> সরাসরি ফোনে অর্ডার করতে কল করুন: {SITE_CONFIG.phone}
              </a>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}