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

const PROFILE_DATA = {
  name: "Muzahidul Islam",
  handle: "@MUZAHIDULISLAM",
  role: "Document Controller & Data Management Specialist",
  missionTag: "GROWTH • INSIGHTS • JOURNEY",
  location: "Dammam, Saudi Arabia",
  phone: "+966508378741",
  email: "muzahidulsaudia670@gmail.com",
  linkedin: "https://linkedin.com/in/muzahidul-islam-85505138b",
  photo: "/muzahidul.jpg",
  summary:
    "Detail-oriented and results-driven Document Controller and Data Management Specialist experienced with Oracle ERP, MS Office (Advanced Excel, Word, PowerPoint), and Electronic Document Management Systems (EDMS). Beyond enterprise data accuracy and cross-branch operations, my mission is to bring fair-priced, authentic products to Bangladeshi customers with zero deception.",
  missionNote:
    "Bringing structured supply-chain discipline and honest pricing to Bangladesh—so everyday buyers get genuine quality at fair cost without getting cheated.",
  experience: [
    {
      period: "2025 - Present",
      title: "Document Controller / Data Entry Specialist",
      company: "Fine Hygienic Holding Co. Ltd. — Dammam, Saudi Arabia",
      points: [
        "Process, verify, and maintain high-volume operational and inventory records in Oracle ERP with strict compliance and accuracy.",
        "Structure physical and electronic document archiving to speed up audit readiness and management reviews.",
        "Coordinate across regional branches and multicultural teams (Saudi Arabia, Pakistan, India) while handling basic PC/network troubleshooting.",
      ],
    },
  ],
  education: [
    {
      period: "2023 - 2025",
      degree: "Undergraduate Coursework (Faculty of Chemistry)",
      detail: "Completed 2 Years of Bachelor's Program",
    },
    {
      period: "Passed 2021",
      degree: "Higher Secondary Certificate (HSC) — Science",
      detail: "Secondary School Certificate (SSC) — Science (Passed 2019)",
    },
  ],
  certification: {
    title: "Supply Chain Management Course (9 Months)",
    issuer: "Intellipaat Academy • Issued: 14 April 2026",
    certId: "Certificate ID: 31679-194537-76550",
  },
  skills: [
    "Oracle ERP Data Entry",
    "EDMS & Archiving",
    "Advanced Excel & MS Office",
    "Supply Chain Fundamentals",
    "AutoCAD",
    "Adobe Photoshop & Illustrator",
    "AI-Assisted Research",
    "Cross-Branch Coordination",
  ],
  languages: [
    { lang: "English", level: "Professional Working" },
    { lang: "Bengali", level: "Native / Bilingual" },
    { lang: "Arabic", level: "Workplace Conversational" },
    { lang: "Hindi / Urdu", level: "Conversational" },
  ],
};

export default function BioEnglishPage() {
  return (
    <div
      className="min-h-screen text-white selection:bg-amber-400 selection:text-slate-950"
      style={{
        background:
          "linear-gradient(120deg, #ea6b0c 0%, #c85206 16%, #13388c 44%, #0b2363 66%, #4f9be8 100%)",
      }}
    >
      {/* Top Bar */}
      <header className="sticky top-0 z-30 backdrop-blur-md bg-slate-950/35 border-b border-white/15">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-white/90 hover:text-white transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Winter Store
          </Link>

          <Link
            href="/bio-bn"
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 text-xs font-bold tracking-wide transition"
          >
            <Languages className="w-3.5 h-3.5" />
            বাংলা ভার্সন দেখুন
          </Link>
        </div>
      </header>

      {/* Banner-Inspired Hero Section */}
      <section className="relative overflow-hidden border-b border-white/15">
        {/* Subtle geometric lines inspired by banner */}
        <div className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/4 w-44 h-44 rotate-45 border border-white/20" />
        <div className="pointer-events-none absolute top-1/2 -right-12 -translate-y-1/2 w-40 h-40 rounded-full border border-white/20" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Portrait Card */}
            <div className="lg:col-span-4 flex justify-center">
              <div className="w-64 sm:w-72 rounded-3xl overflow-hidden bg-white/10 backdrop-blur-md border border-white/25 shadow-2xl p-2.5">
                <img
                  src={PROFILE_DATA.photo}
                  alt={PROFILE_DATA.name}
                  className="w-full h-72 sm:h-80 object-cover object-top rounded-2xl bg-[#f3eae1]"
                />
                <div className="pt-3 pb-1 px-2 flex items-center justify-between text-[11px] font-semibold tracking-wider text-white/85">
                  <span>{PROFILE_DATA.handle}</span>
                  <span className="inline-flex items-center gap-1 text-amber-200">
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

            {/* Hero Typography */}
            <div className="lg:col-span-8 text-center lg:text-left space-y-4">
              <p className="text-xs sm:text-sm font-bold tracking-[0.22em] text-white/90 uppercase">
                {PROFILE_DATA.missionTag}
              </p>

              <h1 className="text-4xl sm:text-6xl font-black tracking-tight uppercase leading-[1.03] drop-shadow-sm">
                {PROFILE_DATA.name}
              </h1>

              <p className="text-base sm:text-xl font-semibold text-white/95">
                {PROFILE_DATA.role}
              </p>

              <p className="text-sm sm:text-base text-white/85 max-w-2xl leading-relaxed mx-auto lg:mx-0">
                {PROFILE_DATA.summary}
              </p>

              {/* Contact Pills */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 pt-2 text-xs">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-slate-950/35 border border-white/20">
                  <MapPin className="w-3.5 h-3.5 text-amber-300" />
                  {PROFILE_DATA.location}
                </span>
                <a
                  href={`tel:${PROFILE_DATA.phone}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-slate-950/35 hover:bg-slate-950/50 border border-white/20 transition"
                >
                  <Phone className="w-3.5 h-3.5 text-amber-300" />
                  {PROFILE_DATA.phone}
                </a>
                <a
                  href={`mailto:${PROFILE_DATA.email}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-slate-950/35 hover:bg-slate-950/50 border border-white/20 transition"
                >
                  <Mail className="w-3.5 h-3.5 text-amber-300" />
                  {PROFILE_DATA.email}
                </a>
                <a
  href={PROFILE_DATA.linkedin}
  target="_blank"
  rel="noreferrer"
  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-slate-950/35 hover:bg-slate-950/50 border border-white/20 transition"
>
  <ExternalLink className="w-3.5 h-3.5 text-amber-300" />
  LinkedIn Profile
</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-12 space-y-8">
        {/* Mission Box for Bangladeshi Customers */}
        <div className="rounded-3xl bg-slate-950/40 backdrop-blur-md border border-white/20 p-6 sm:p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
              <ShieldCheck className="w-4 h-4" />
              Customer-First Promise for Bangladesh
            </div>
            <p className="text-sm sm:text-base text-white/95 font-medium leading-relaxed">
              {PROFILE_DATA.missionNote}
            </p>
          </div>
          <Link
            href="/"
            className="shrink-0 px-5 py-2.5 rounded-xl bg-white text-slate-950 hover:bg-amber-100 font-bold text-xs sm:text-sm transition"
          >
            Explore Products
          </Link>
        </div>

        {/* Experience + Education */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Experience */}
          <div className="lg:col-span-7 rounded-3xl bg-slate-950/40 backdrop-blur-md border border-white/20 p-6 sm:p-7 space-y-5">
            <div className="flex items-center gap-2.5">
              <Briefcase className="w-5 h-5 text-amber-300" />
              <h2 className="text-lg sm:text-xl font-extrabold tracking-wide uppercase">
                Professional Experience
              </h2>
            </div>

            {PROFILE_DATA.experience.map((exp, idx) => (
              <div key={idx} className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base sm:text-lg font-bold text-white">
                    {exp.title}
                  </h3>
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white/15 border border-white/20">
                    {exp.period}
                  </span>
                </div>
                <p className="text-sm font-medium text-amber-200">{exp.company}</p>
                <ul className="space-y-2 text-xs sm:text-sm text-white/85 list-disc pl-5 leading-relaxed">
                  {exp.points.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Education & Certification */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-slate-950/40 backdrop-blur-md border border-white/20 p-6 sm:p-7 space-y-4">
              <div className="flex items-center gap-2.5">
                <GraduationCap className="w-5 h-5 text-amber-300" />
                <h2 className="text-lg font-extrabold tracking-wide uppercase">
                  Education
                </h2>
              </div>
              <div className="space-y-4">
                {PROFILE_DATA.education.map((edu, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl bg-white/10 border border-white/15 p-4 space-y-1"
                  >
                    <div className="text-xs font-semibold text-amber-200">
                      {edu.period}
                    </div>
                    <div className="text-sm font-bold text-white">{edu.degree}</div>
                    <div className="text-xs text-white/80">{edu.detail}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-slate-950/40 backdrop-blur-md border border-white/20 p-6 sm:p-7 space-y-2">
              <div className="flex items-center gap-2.5">
                <Award className="w-5 h-5 text-amber-300" />
                <h2 className="text-lg font-extrabold tracking-wide uppercase">
                  Certification
                </h2>
              </div>
              <p className="text-sm sm:text-base font-bold text-white pt-1">
                {PROFILE_DATA.certification.title}
              </p>
              <p className="text-xs text-white/85">{PROFILE_DATA.certification.issuer}</p>
              <p className="text-xs text-amber-200 font-medium">
                {PROFILE_DATA.certification.certId}
              </p>
            </div>
          </div>
        </div>

        {/* Competencies & Languages */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 rounded-3xl bg-slate-950/40 backdrop-blur-md border border-white/20 p-6 sm:p-7 space-y-4">
            <div className="flex items-center gap-2.5">
              <Layers className="w-5 h-5 text-amber-300" />
              <h2 className="text-lg font-extrabold tracking-wide uppercase">
                Core Competencies & Tools
              </h2>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {PROFILE_DATA.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3.5 py-2 rounded-xl bg-white/12 border border-white/20 text-xs sm:text-sm font-semibold text-white"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 rounded-3xl bg-slate-950/40 backdrop-blur-md border border-white/20 p-6 sm:p-7 space-y-3">
            <h2 className="text-lg font-extrabold tracking-wide uppercase">
              Languages
            </h2>
            <div className="space-y-2.5 text-xs sm:text-sm">
              {PROFILE_DATA.languages.map((item) => (
                <div
                  key={item.lang}
                  className="flex items-center justify-between py-1.5 border-b border-white/15 last:border-none"
                >
                  <span className="font-bold text-white">{item.lang}</span>
                  <span className="text-amber-200">{item.level}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/15 bg-slate-950/35 py-6 text-center text-xs text-white/80">
        {PROFILE_DATA.name} • {PROFILE_DATA.handle} • Dammam, Saudi Arabia
      </footer>
    </div>
  );
}