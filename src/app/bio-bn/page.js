"use client";

import Link from "next/link";
import {
  ArrowLeft,
  Languages,
  Briefcase,
  GraduationCap,
  Award,
  ShieldCheck,
  Mail,
  Phone,
  MapPin,
  ExternalLink, 
  Layers,
  Sparkles,
} from "lucide-react";

const BN_PROFILE = {
  name: "মুজাহিদুল ইসলাম",
  handle: "@মুজাহিদুল ইসলাম",
  role: "ডকুমেন্ট কন্ট্রোলার ও ডাটা ম্যানেজমেন্ট স্পেশালিস্ট",
  tagline: "উন্নতি • অন্তর্দৃষ্টি • পথচলা",
  location: "দাম্মাম, সৌদি আরব",
  phone: "+966508378741",
  email: "muzahidulsaudia670@gmail.com",
  photo: "/muzahidul.jpg",
  bio: "আমি সৌদি আরবের দাম্মামে কর্মরত একজন ডকুমেন্ট কন্ট্রোলার ও ডাটা ম্যানেজমেন্ট স্পেশালিস্ট। Oracle ERP, MS Office এবং সাপ্লাই চেইন ডকুমেন্টেশনে কাজের পাশাপাশি আমার বড় একটি স্বপ্ন হলো—বাংলাদেশের সাধারণ মানুষের হাতে সাশ্রয়ী দামে আসল ও মানসম্মত প্রোডাক্ট পৌঁছে দেওয়া, যাতে কেউ প্রতারিত বা হয়রানির শিকার না হন।",
  promise:
    "আমাদের মূল লক্ষ্য একটাই—সঠিক মান, স্বচ্ছ মূল্য এবং বিশ্বাসযোগ্য ডেলিভারি। কোনো অযৌক্তিক দাম বা ধোঁকা নয়; কাস্টমার যেন নিশ্চিন্তে ও হাসিমুখে প্রোডাক্ট হাতে পান।",
  experience: [
    {
      period: "২০২৫ – বর্তমান",
      title: "ডকুমেন্ট কন্ট্রোলার / ডাটা এন্ট্রি স্পেশালিস্ট",
      company: "ফাইন হাইজিনিক হোল্ডিং কো. লিমিটেড (Fine Hygienic Holding Co. Ltd.), দাম্মাম",
      highlights: [
        "Oracle ERP সিস্টেমে অপারেশন ও ইনভেন্টরি রেকর্ড নির্ভুলভাবে যাচাই ও সংরক্ষণ।",
        "ডিজিটাল ও ফিজিক্যাল ডকুমেন্ট আর্কাইভিং সুশৃঙ্খল করা, যাতে অডিট ও রিভিউতে দ্রুত ফাইল পাওয়া যায়।",
        "বিভিন্ন শাখা এবং সৌদি আরব, পাকিস্তান ও ভারতের বহুজাতিক টিমের সাথে সমন্বয় ও প্রাথমিক টেকনিক্যাল সাপোর্ট প্রদান।",
      ],
    },
  ],
  education: [
    {
      period: "২০২৩ – ২০২৫",
      title: "স্নাতক কোর্সওয়ার্ক (রসায়ন বিভাগ)",
      subtitle: "ব্যাচেলর প্রোগ্রামের ২ বছর সম্পন্ন",
    },
    {
      period: "পাশ ২০২১ ও ২০১৯",
      title: "এইচএসসি (HSC) ও এসএসসি (SSC) — বিজ্ঞান বিভাগ",
      subtitle: "এইচএসসি ২০২১ এবং এসএসসি ২০১৯ সালে উত্তীর্ণ",
    },
  ],
  certification: {
    title: "সাপ্লাই চেইন ম্যানেজমেন্ট কোর্স (৯ মাস)",
    issuer: "ইন্টেলিপ্যাট একাডেমি (Intellipaat Academy) • ইস্যু: ১৪ এপ্রিল ২০২৬",
    code: "সার্টিফিকেট আইডি: 31679-194537-76550",
  },
  skills: [
    "Oracle ERP ডাটা এন্ট্রি",
    "EDMS ও ডকুমেন্ট আর্কাইভিং",
    "অ্যাডভান্সড Excel ও MS Office",
    "সাপ্লাই চেইন ব্যবস্থাপনা",
    "AutoCAD",
    "Adobe Photoshop ও Illustrator",
    "AI-সহায়তায় গবেষণা ও তথ্য যাচাই",
    "বহুজাতিক টিম সমন্বয়",
  ],
  languages: [
    { name: "বাংলা", level: "মাতৃভাষা / সাবলীল" },
    { name: "ইংরেজি", level: "পেশাগত কর্মদক্ষতা" },
    { name: "আরবি", level: "কর্মক্ষেত্রে কথোপকথন উপযোগী" },
    { name: "হিন্দি / উর্দু", level: "কথোপকথনে সাবলীল" },
  ],
};

export default function BioBanglaPage() {
  return (
    <div
      style={{
        fontFamily:
          '"Hind Siliguri", "Noto Sans Bengali", "SolaimanLipi", sans-serif',
        background:
          "linear-gradient(120deg, #ea6b0c 0%, #c85206 16%, #13388c 44%, #0b2363 66%, #4f9be8 100%)",
      }}
      className="min-h-screen text-white selection:bg-amber-400 selection:text-slate-950"
    >
      {/* Top Navigation */}
      <header className="sticky top-0 z-30 backdrop-blur-md bg-slate-950/35 border-b border-white/15">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-white/95 hover:text-amber-200 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            শীতকালীন শপে ফিরে যান
          </Link>

          <Link
            href="/bio-en"
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 text-xs font-semibold transition"
          >
            <Languages className="w-3.5 h-3.5" />
            English Version
          </Link>
        </div>
      </header>

      {/* Hero Section with Banner Palette & Clean Bangla Typography */}
      <section className="relative overflow-hidden border-b border-white/15">
        <div className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/4 w-44 h-44 rotate-45 border border-white/20" />
        <div className="pointer-events-none absolute top-1/2 -right-12 -translate-y-1/2 w-40 h-40 rounded-full border border-white/20" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Photo Card */}
            <div className="lg:col-span-4 flex justify-center">
              <div className="w-64 sm:w-72 rounded-3xl overflow-hidden bg-white/10 backdrop-blur-md border border-white/25 shadow-2xl p-2.5">
                <img
                  src={BN_PROFILE.photo}
                  alt={BN_PROFILE.name}
                  className="w-full h-72 sm:h-80 object-cover object-top rounded-2xl bg-[#f3eae1]"
                />
                <div className="pt-3 pb-1 px-2 flex items-center justify-between text-xs font-medium text-white/90">
                  <span>{BN_PROFILE.handle}</span>
                  <span className="inline-flex items-center gap-1 text-amber-200 font-semibold">
                   <span
  className="inline-flex items-center justify-center w-5 h-5 shrink-0 drop-shadow-[0_2px_4px_rgba(16,185,129,0.45)]"
  title="Verified CV"
  aria-label="Verified CV"
>
  <svg viewBox="0 0 48 48" fill="none" className="w-full h-full">
    <path
      d="M24 3L29.1 7.2L35.7 6.5L38.3 12.6L44.2 15.8L43.1 22.4L46.8 28L42.2 32.8L42.3 39.5L35.9 41.4L32.1 47L25.7 45.2L19.8 48L15.1 43.2L8.4 42.6L7.9 35.9L2.5 31.9L5.6 25.9L3.6 19.5L9.1 15.7L10.4 9.1L17 8.4L24 3Z"
      fill="#10B981"
    />
    <path
      d="M16.5 24.5L21.5 29.5L32 19"
      stroke="#FFFFFF"
      strokeWidth="3.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Bangla Typography Block */}
            <div className="lg:col-span-8 text-center lg:text-left space-y-4">
              <p className="text-xs sm:text-sm font-semibold tracking-wider text-amber-200">
                {BN_PROFILE.tagline}
              </p>

              <h1 className="text-3xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-normal leading-[1.22]">
                {BN_PROFILE.name}
              </h1>

              <p className="text-base sm:text-xl font-semibold text-white/95 leading-[1.5]">
                {BN_PROFILE.role}
              </p>

              <p className="text-sm sm:text-[1.03rem] text-white/90 max-w-2xl leading-[1.85] mx-auto lg:mx-0">
                {BN_PROFILE.bio}
              </p>

              {/* Contact Chips */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 pt-2 text-xs sm:text-[13px]">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-slate-950/35 border border-white/20">
                  <MapPin className="w-3.5 h-3.5 text-amber-300" />
                  {BN_PROFILE.location}
                </span>
                <a
                  href={`tel:${BN_PROFILE.phone}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-slate-950/35 hover:bg-slate-950/50 border border-white/20 transition"
                >
                  <Phone className="w-3.5 h-3.5 text-amber-300" />
                  {BN_PROFILE.phone}
                </a>
                <a
                  href={`mailto:${BN_PROFILE.email}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-slate-950/35 hover:bg-slate-950/50 border border-white/20 transition"
                >
                  <Mail className="w-3.5 h-3.5 text-amber-300" />
                  {BN_PROFILE.email}
                </a>
                <a
                  href={BN_PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-slate-950/35 hover:bg-slate-950/50 border border-white/20 transition"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-amber-300" />
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Body Sections */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-8">
        {/* Customer Promise Card */}
        <div className="rounded-3xl bg-slate-950/40 backdrop-blur-md border border-white/20 p-6 sm:p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-amber-300">
              <ShieldCheck className="w-4 h-4" />
              বাংলাদেশের কাস্টমারদের প্রতি অঙ্গীকার
            </div>
            <p className="text-sm sm:text-base text-white/95 leading-[1.8]">
              {BN_PROFILE.promise}
            </p>
          </div>
          <Link
            href="/"
            className="shrink-0 px-5 py-2.5 rounded-xl bg-white text-slate-950 hover:bg-amber-100 font-bold text-xs sm:text-sm transition"
          >
            কালেকশন দেখুন
          </Link>
        </div>

        {/* Experience + Education */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 rounded-3xl bg-slate-950/40 backdrop-blur-md border border-white/20 p-6 sm:p-7 space-y-4">
            <div className="flex items-center gap-2.5">
              <Briefcase className="w-5 h-5 text-amber-300" />
              <h2 className="text-lg sm:text-xl font-bold leading-[1.4]">
                কর্মঅভিজ্ঞতা
              </h2>
            </div>

            {BN_PROFILE.experience.map((exp, idx) => (
              <div key={idx} className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base sm:text-lg font-bold text-white leading-[1.45]">
                    {exp.title}
                  </h3>
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white/15 border border-white/20">
                    {exp.period}
                  </span>
                </div>
                <p className="text-xs sm:text-sm font-medium text-amber-200 leading-[1.6]">
                  {exp.company}
                </p>
                <ul className="space-y-2.5 text-xs sm:text-sm text-white/90 list-disc pl-5 leading-[1.8]">
                  {exp.highlights.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-slate-950/40 backdrop-blur-md border border-white/20 p-6 sm:p-7 space-y-4">
              <div className="flex items-center gap-2.5">
                <GraduationCap className="w-5 h-5 text-amber-300" />
                <h2 className="text-lg font-bold leading-[1.4]">শিক্ষাগত যোগ্যতা</h2>
              </div>
              <div className="space-y-3.5">
                {BN_PROFILE.education.map((edu, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl bg-white/10 border border-white/15 p-4 space-y-1"
                  >
                    <div className="text-xs font-semibold text-amber-200">
                      {edu.period}
                    </div>
                    <div className="text-sm font-bold text-white leading-[1.5]">
                      {edu.title}
                    </div>
                    <div className="text-xs text-white/80 leading-[1.6]">
                      {edu.subtitle}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-slate-950/40 backdrop-blur-md border border-white/20 p-6 sm:p-7 space-y-2">
              <div className="flex items-center gap-2.5">
                <Award className="w-5 h-5 text-amber-300" />
                <h2 className="text-lg font-bold leading-[1.4]">সার্টিফিকেশন</h2>
              </div>
              <p className="text-sm sm:text-base font-bold text-white pt-1 leading-[1.5]">
                {BN_PROFILE.certification.title}
              </p>
              <p className="text-xs sm:text-sm text-white/85 leading-[1.6]">
                {BN_PROFILE.certification.issuer}
              </p>
              <p className="text-xs text-amber-200 font-medium">
                {BN_PROFILE.certification.code}
              </p>
            </div>
          </div>
        </div>

        {/* Skills & Languages */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 rounded-3xl bg-slate-950/40 backdrop-blur-md border border-white/20 p-6 sm:p-7 space-y-4">
            <div className="flex items-center gap-2.5">
              <Layers className="w-5 h-5 text-amber-300" />
              <h2 className="text-lg font-bold leading-[1.4]">
                দক্ষতা ও সফটওয়্যার পরিচিতি
              </h2>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {BN_PROFILE.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3.5 py-2 rounded-xl bg-white/12 border border-white/20 text-xs sm:text-sm font-medium text-white"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 rounded-3xl bg-slate-950/40 backdrop-blur-md border border-white/20 p-6 sm:p-7 space-y-3">
            <h2 className="text-lg font-bold leading-[1.4]">ভাষাগত দক্ষতা</h2>
            <div className="space-y-2.5 text-xs sm:text-sm">
              {BN_PROFILE.languages.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between gap-2 py-1.5 border-b border-white/15 last:border-none"
                >
                  <span className="font-bold text-white">{item.name}</span>
                  <span className="text-amber-200 text-right">{item.level}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-white/15 bg-slate-950/35 py-6 text-center text-xs sm:text-sm text-white/85">
        {BN_PROFILE.name} • {BN_PROFILE.handle} • {BN_PROFILE.location}
      </footer>
    </div>
  );
}