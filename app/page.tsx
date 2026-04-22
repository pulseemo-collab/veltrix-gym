"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import {
  motion,
  useInView,
  useScroll,
  useTransform,
  AnimatePresence,
} from "motion/react";
import FadeIn from "./components/FadeIn";

// ─────────────────────────────────────────────
// IMAGES  (Unsplash — all free-to-use)
// ─────────────────────────────────────────────

const IMG = {
  hero:    "https://images.unsplash.com/photo-1534367610401-9f5ed68180aa",
  about:   "https://images.unsplash.com/photo-1581009137042-c552e485697a",
  banner:  "https://images.unsplash.com/photo-1534438327276-14e5300c3a48",
  classBg: {
    Strength:      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438",
    Cardio:        "https://images.unsplash.com/photo-1538497984628-04f1f2ac9d4c",
    Combat:        "https://images.unsplash.com/photo-1549719032-e07a36de3bdf",
    "Mind & Body": "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b",
  } as Record<string, string>,
} as const;

// ─────────────────────────────────────────────
// DATA
// ─────────────────────────────────────────────

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Membership", href: "#membership" },
  { label: "Classes", href: "#classes" },
  { label: "Trainers", href: "#trainers" },
  { label: "Schedule", href: "#schedule" },
  { label: "Contact", href: "#contact" },
];

const HERO_STATS = [
  { value: "12K+", label: "Members Trained" },
  { value: "98%",  label: "Member Retention" },
  { value: "200+", label: "Weekly Sessions" },
  { value: "15",   label: "Elite Coaches" },
];

const ABOUT_PILLARS = [
  {
    icon: "◈",
    title: "Precision Programming",
    desc: "Every programme is built around your specific goals, movement patterns, and progress data. No templates. No guesswork. Just relentless, evidence-based progression.",
  },
  {
    icon: "◆",
    title: "Master Coaching",
    desc: "Our coaches hold world-class credentials and carry fewer clients than the industry average — because your development demands undivided attention.",
  },
  {
    icon: "◇",
    title: "Refined Facilities",
    desc: "Competition-grade equipment. Climate-controlled performance zones. The environment you train in shapes the athlete you become — we engineered ours accordingly.",
  },
];

const PLANS = [
  {
    name: "FOUNDATION",
    price: 89,
    tag: null,
    bestFor: "Beginners & early-stage athletes",
    desc: "Full facility access and coached sessions — everything required to train at a standard most gyms can't offer at any price.",
    features: [
      "Unlimited training floor access",
      "Premium locker suite & spa showers",
      "2 coached group sessions weekly",
      "Complimentary performance assessment",
      "Full VELTRIX app — schedule, track & progress",
    ],
    cta: "Start Your Trial",
    highlight: false,
  },
  {
    name: "VELTRIX",
    price: 169,
    tag: "Most Popular",
    bestFor: "Dedicated athletes serious about results",
    desc: "Unlimited sessions, expert nutrition strategy, and one private coaching session every month — for athletes who refuse to plateau.",
    features: [
      "Everything in Foundation, plus:",
      "Unlimited coached group sessions",
      "1 private coaching session monthly",
      "Expert nutrition strategy & meal planning",
      "Bring 2 guests per month, complimentary",
      "Priority 7-day advance booking",
    ],
    cta: "Join VELTRIX",
    highlight: true,
  },
  {
    name: "VELTRIX NOIR",
    price: 329,
    tag: "Pinnacle",
    bestFor: "Elite athletes & high-performance executives",
    desc: "Four private sessions, bespoke nutrition, spa access, and 24/7 entry. This is what the top 1% of athletes actually experience.",
    features: [
      "Everything in VELTRIX, plus:",
      "4 private coaching sessions monthly",
      "Fully personalised nutrition protocol",
      "Exclusive recovery & spa suite access",
      "Unlimited guest privileges",
      "24/7 keycard access — zero restrictions",
    ],
    cta: "Request Access",
    highlight: false,
  },
];

const CLASS_CATEGORIES = ["All", "Strength", "Cardio", "Combat", "Mind & Body"];

const CLASSES = [
  { name: "Power Lift",         category: "Strength",     duration: "60 min", level: "Intermediate", desc: "Progressive overload under elite supervision. The session that builds the physique others spend years chasing — with barbells, not machines." },
  { name: "HIIT Storm",         category: "Cardio",       duration: "45 min", level: "All Levels",   desc: "45 minutes. Maximum output. The class that redefines what your body is capable of — every single time you walk through that door." },
  { name: "Muay Thai",          category: "Combat",       duration: "60 min", level: "All Levels",   desc: "Real technique from a professional fighter. Build explosive power, conditioning, and a physique carved from authentic combat training." },
  { name: "Olympic Lifting",    category: "Strength",     duration: "75 min", level: "Advanced",     desc: "The most technical lifts in sport, coached with obsessive precision. Reserved for athletes serious about mastering the barbell." },
  { name: "Veltrix Cycle",      category: "Cardio",       duration: "45 min", level: "All Levels",   desc: "Live watt targets. Immersive audio. Dark room. The cycle class that converts 45 minutes into measurable fitness gains you can track week over week." },
  { name: "Boxing",             category: "Combat",       duration: "60 min", level: "Beginner",     desc: "More than fitness — it's controlled aggression, refined. Build coordination, confidence, and conditioning under championship-level instruction." },
  { name: "Yoga Flow",          category: "Mind & Body",  duration: "60 min", level: "All Levels",   desc: "Dynamic sequencing that builds real strength, restores mobility, and sharpens the mental edge elite athletes depend on to perform at their peak." },
  { name: "Strength & Mobility",category: "Mind & Body",  duration: "50 min", level: "All Levels",   desc: "The session your body needs most. Structured strength work paired with precise mobility protocols — for athletes who train for decades, not just months." },
];

const TRAINERS = [
  {
    name: "Marcus Cole",
    title: "Head Strength Coach",
    bio: "Former Olympic weightlifter with 14 years at the elite level. Marcus's methodology has produced podium athletes across six sports — and VELTRIX members who consistently outperform every metric we track.",
    specialties: ["Powerlifting", "Olympic Lifting", "Athletic Performance"],
    image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61",
    accent: "#c4a76a",
  },
  {
    name: "Sophia Rivera",
    title: "Performance & Conditioning",
    bio: "NSCA-certified and obsessed with data. Sophia's 12-week recomposition programme carries a 94% completion rate — averaging 19 lbs of fat lost without sacrificing a pound of lean mass.",
    specialties: ["HIIT", "Body Recomposition", "Functional Training"],
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b",
    accent: "#9a7d44",
  },
  {
    name: "James Okafor",
    title: "Combat Director",
    bio: "34-8 as a professional fighter. James teaches the discipline, footwork, and championship conditioning that took him to the top — distilled into sessions that will fundamentally change how you move and compete.",
    specialties: ["Boxing", "Muay Thai", "Combat Conditioning"],
    image: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5",
    accent: "#e0c98c",
  },
  {
    name: "Lena Haugen",
    title: "Movement & Recovery",
    bio: "A physical therapist who became a performance coach because fixing pain wasn't enough — she wanted to eliminate it permanently. Lena has returned over 600 athletes to full training after injury.",
    specialties: ["Yoga", "Mobility", "Injury Prevention"],
    image: "https://images.unsplash.com/photo-1518310383802-640c2de311b6",
    accent: "#c4a76a",
  },
];

const TRANSFORMATIONS = [
  {
    name: "Daniel F.",
    duration: "12 Weeks",
    result: "−24 lbs · +18 lbs lean mass",
    quote: "In 12 weeks with Marcus, I dropped 24 pounds and added 18 pounds of lean mass. Those numbers don't happen at a normal gym. The programming here is on a completely different level — the results don't lie.",
    before: "185 lbs",
    after: "175 lbs",
    plan: "VELTRIX",
    rating: 5,
    image: "https://images.unsplash.com/photo-1574680096145-d05b474e2155",
  },
  {
    name: "Sarah M.",
    duration: "6 Months",
    result: "Lost 38 lbs",
    quote: "I tried three gyms over four years and went nowhere. Six months at VELTRIX, 38 pounds gone, and I'm stronger than I've ever been in my life. The coaching isn't just better — it's different in kind.",
    before: "217 lbs",
    after: "179 lbs",
    plan: "VELTRIX NOIR",
    rating: 5,
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a",
  },
  {
    name: "James T.",
    duration: "8 Weeks",
    result: "First competition podium",
    quote: "Eight weeks with Marcus took me from recreational lifter to competition podium. His technical cues in the very first session were worth the membership fee alone. This is what elite coaching actually looks like.",
    before: "Recreational",
    after: "Competitive",
    plan: "VELTRIX",
    rating: 5,
    image: "https://images.unsplash.com/photo-1567013127542-490d757e51fc",
  },
  {
    name: "Priya K.",
    duration: "3 Months",
    result: "Chronic pain resolved",
    quote: "Two disc herniations. Two years of chronic pain. Lena had me training pain-free in six weeks. At 38, I train harder than I did at 25 — and I finally understand what it means to have a genuinely world-class coach.",
    before: "Chronic pain",
    after: "Pain-free",
    plan: "Foundation",
    rating: 5,
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773",
  },
];

const SCHEDULE_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

type ClassEntry = { time: string; name: string; trainer: string; duration: string; tag?: "popular" | "new" };

const SCHEDULE: Record<string, ClassEntry[]> = {
  Mon: [
    { time: "06:00", name: "Power Lift",       trainer: "Marcus Cole",   duration: "60min", tag: "popular" },
    { time: "08:30", name: "Yoga Flow",         trainer: "Lena Haugen",   duration: "60min" },
    { time: "12:00", name: "HIIT Storm",        trainer: "Sophia Rivera", duration: "45min", tag: "popular" },
    { time: "18:00", name: "Olympic Lifting",   trainer: "Marcus Cole",   duration: "75min" },
    { time: "19:30", name: "Boxing",            trainer: "James Okafor",  duration: "60min" },
  ],
  Tue: [
    { time: "06:30", name: "HIIT Storm",         trainer: "Sophia Rivera", duration: "45min" },
    { time: "09:00", name: "Strength & Mobility",trainer: "Lena Haugen",   duration: "50min" },
    { time: "12:30", name: "Muay Thai",          trainer: "James Okafor",  duration: "60min", tag: "popular" },
    { time: "17:30", name: "Veltrix Cycle",      trainer: "Sophia Rivera", duration: "45min" },
    { time: "19:00", name: "Power Lift",         trainer: "Marcus Cole",   duration: "60min" },
  ],
  Wed: [
    { time: "06:00", name: "Yoga Flow",          trainer: "Lena Haugen",   duration: "60min" },
    { time: "07:30", name: "Boxing",             trainer: "James Okafor",  duration: "60min", tag: "popular" },
    { time: "12:00", name: "Power Lift",         trainer: "Marcus Cole",   duration: "60min" },
    { time: "18:00", name: "HIIT Storm",         trainer: "Sophia Rivera", duration: "45min" },
    { time: "19:30", name: "Strength & Mobility",trainer: "Lena Haugen",   duration: "50min", tag: "new" },
  ],
  Thu: [
    { time: "06:30", name: "Olympic Lifting",    trainer: "Marcus Cole",   duration: "75min" },
    { time: "09:00", name: "Yoga Flow",          trainer: "Lena Haugen",   duration: "60min" },
    { time: "12:00", name: "Muay Thai",          trainer: "James Okafor",  duration: "60min" },
    { time: "17:30", name: "Veltrix Cycle",      trainer: "Sophia Rivera", duration: "45min", tag: "popular" },
    { time: "19:00", name: "Boxing",             trainer: "James Okafor",  duration: "60min" },
  ],
  Fri: [
    { time: "06:00", name: "Power Lift",         trainer: "Marcus Cole",   duration: "60min", tag: "popular" },
    { time: "08:30", name: "HIIT Storm",         trainer: "Sophia Rivera", duration: "45min" },
    { time: "12:00", name: "Yoga Flow",          trainer: "Lena Haugen",   duration: "60min" },
    { time: "17:30", name: "Muay Thai",          trainer: "James Okafor",  duration: "60min", tag: "popular" },
    { time: "19:00", name: "Olympic Lifting",    trainer: "Marcus Cole",   duration: "75min" },
  ],
  Sat: [
    { time: "08:00", name: "HIIT Storm",         trainer: "Sophia Rivera", duration: "45min", tag: "popular" },
    { time: "09:30", name: "Boxing",             trainer: "James Okafor",  duration: "60min" },
    { time: "11:00", name: "Power Lift",         trainer: "Marcus Cole",   duration: "60min" },
    { time: "12:30", name: "Strength & Mobility",trainer: "Lena Haugen",   duration: "50min", tag: "new" },
  ],
  Sun: [
    { time: "09:00", name: "Yoga Flow",          trainer: "Lena Haugen",   duration: "60min", tag: "popular" },
    { time: "10:30", name: "Veltrix Cycle",      trainer: "Sophia Rivera", duration: "45min" },
    { time: "12:00", name: "Muay Thai",          trainer: "James Okafor",  duration: "60min" },
  ],
};

const FAQS = [
  { q: "Do I need prior experience to train at VELTRIX?", a: "None required — and you won't feel out of place. We work with complete beginners through to competitive athletes. Every new member begins with a complimentary performance assessment so we know exactly where to start, how fast to move, and what your first 12 weeks should look like." },
  { q: "What does a VELTRIX membership include?", a: "Every membership includes unlimited floor access, premium locker suites, and full VELTRIX app access. Move up tiers and you unlock unlimited coached sessions, private training, expert nutrition strategy, spa suite access, and 24/7 keycard entry. Every tier delivers more value than it costs — that's by design." },
  { q: "Are there long-term contracts?", a: "Never. Every VELTRIX membership is month-to-month — upgrade, downgrade, or cancel with 30 days' notice. We don't lock members in because we don't need to. The results keep people here. Check our 98% retention rate if you want proof." },
  { q: "How do I book group sessions?", a: "Through the VELTRIX app or at reception — 60 seconds from any device. VELTRIX and NOIR members book 7 days ahead. Foundation members book 3 days ahead. NOIR members also have direct access to a dedicated concierge line for same-day reservations." },
  { q: "What are your operating hours?", a: "Monday–Friday: 5:30am–11pm. Saturday: 7am–9pm. Sunday: 8am–8pm. VELTRIX NOIR members have 24/7 keycard access with zero restrictions — train at 3am if that's when you perform best. The facility is yours." },
  { q: "Can I bring guests?", a: "VELTRIX members bring 2 guests per month, complimentary. NOIR members have unlimited guest access. Foundation members can purchase day passes at reception. Every guest trains at full VELTRIX standard — no restricted areas, no compromises." },
  { q: "Is there a trial period?", a: "Every prospective member receives a full 7-day trial — no payment details required, no commitment, no catch. Walk in, train with our coaches, use every facility, and experience the VELTRIX standard firsthand. Then decide. We're confident in what you'll find." },
];

const CONTACT_INFO = [
  { label: "Location", value: "1 Veltrix Plaza, 50th Floor\nNew York, NY 10019" },
  { label: "Phone",    value: "+1 (212) 555-0180" },
  { label: "Email",    value: "hello@veltrixfit.com" },
  { label: "Hours",    value: "Mon–Fri: 5:30am–11pm\nSat: 7am–9pm · Sun: 8am–8pm" },
];

const FOOTER_LINKS: Record<string, string[]> = {
  Training: ["Group Sessions", "Personal Training", "Online Coaching", "Nutrition"],
  Company:  ["About VELTRIX", "Our Coaches", "Careers", "Press"],
  Support:  ["FAQ", "Contact", "Privacy Policy", "Terms"],
};

// ─────────────────────────────────────────────
// SHARED UI
// ─────────────────────────────────────────────

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <FadeIn>
      <span className="text-[#c4a76a] text-xs font-semibold tracking-[0.35em] uppercase mb-4 block">
        {children}
      </span>
    </FadeIn>
  );
}

function SectionHeading({ line1, line2 }: { line1: string; line2: string }) {
  return (
    <FadeIn delay={0.1}>
      <h2 className="font-display text-[clamp(3rem,7vw,5.5rem)] leading-none text-white">
        {line1}
        <br />
        <span className="gold-gradient">{line2}</span>
      </h2>
    </FadeIn>
  );
}

function ArrowIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
    </svg>
  );
}

function GoldButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="btn-shimmer group inline-flex items-center gap-3 bg-[#c4a76a] hover:bg-[#d4b57a] active:bg-[#b89660] text-[#060608] font-bold text-sm px-8 py-4 tracking-[0.2em] uppercase transition-[background-color] duration-300"
    >
      {children}
      <ArrowIcon className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
    </a>
  );
}

function OutlineButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="inline-flex items-center gap-2 border border-[rgba(196,167,106,0.35)] text-[#c4a76a] hover:border-[rgba(196,167,106,0.85)] hover:bg-[rgba(196,167,106,0.07)] font-semibold text-sm px-8 py-4 tracking-[0.2em] uppercase transition-[border-color,background-color] duration-300"
    >
      {children}
    </a>
  );
}

function Divider() {
  return (
    <div className="flex items-center gap-4 my-2">
      <div className="flex-1 h-px bg-[rgba(196,167,106,0.12)]" />
      <div className="w-1 h-1 rotate-45 bg-[#c4a76a] opacity-40" />
      <div className="flex-1 h-px bg-[rgba(196,167,106,0.12)]" />
    </div>
  );
}

// ─────────────────────────────────────────────
// NAVBAR
// ─────────────────────────────────────────────

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#060608]/96 backdrop-blur-xl border-b border-[rgba(196,167,106,0.1)]"
            : "bg-transparent"
        }`}
      >
        <nav className="max-w-7xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="#" className="font-display text-2xl tracking-[0.18em] gold-gradient">VELTRIX</a>

          <ul className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="group/link relative text-sm font-medium text-[#808080] hover:text-[#c4a76a] transition-colors duration-200 tracking-wide">
                  {l.label}
                  <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-[#c4a76a] transition-[width] duration-300 ease-out group-hover/link:w-full" />
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#membership"
            className="btn-shimmer hidden lg:inline-flex items-center gap-2 bg-[#c4a76a] hover:bg-[#d4b57a] text-[#060608] font-bold text-xs px-5 py-2.5 tracking-[0.2em] uppercase transition-[background-color] duration-300"
          >
            JOIN NOW
          </a>

          <button onClick={() => setOpen(!open)} className="lg:hidden flex flex-col gap-1.5 p-2" aria-label="Toggle menu">
            <motion.span animate={open ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }} className="block w-6 h-0.5 bg-[#c4a76a] origin-center" />
            <motion.span animate={open ? { opacity: 0 } : { opacity: 1 }} className="block w-6 h-0.5 bg-[#c4a76a]" />
            <motion.span animate={open ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }} className="block w-6 h-0.5 bg-[#c4a76a] origin-center" />
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.22 }}
            className="fixed top-16 left-0 right-0 z-40 bg-[#080808]/98 backdrop-blur-xl border-b border-[rgba(196,167,106,0.12)] lg:hidden"
          >
            <ul className="flex flex-col px-6 py-6 gap-5">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} onClick={() => setOpen(false)} className="text-base font-medium text-[#c8c8c8] hover:text-[#c4a76a] transition-colors tracking-wide">
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#membership" onClick={() => setOpen(false)} className="inline-block mt-2 bg-[#c4a76a] text-[#060608] font-bold text-xs px-6 py-3 tracking-[0.2em] uppercase">
                  JOIN NOW
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// ─────────────────────────────────────────────
// HERO  — full-screen photo backdrop
// ─────────────────────────────────────────────

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-screen flex flex-col overflow-hidden bg-[#060608]">
      {/* Parallaxing photo layer */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 z-0">
        <Image
          src={`${IMG.hero}?auto=format&fit=crop&w=1920&q=85`}
          alt=""
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Layered dark treatments — preserves the luxury palette */}
        <div className="absolute inset-0 bg-[#060608]/72" />
        <div
          className="absolute inset-0"
          style={{ background: "radial-gradient(ellipse 70% 55% at 50% 35%, rgba(196,167,106,0.06) 0%, transparent 65%)" }}
        />
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: "linear-gradient(rgba(196,167,106,1) 1px, transparent 1px), linear-gradient(90deg, rgba(196,167,106,1) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />
        {/* Bottom fade into page background */}
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#060608] to-transparent" />
      </motion.div>

      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 flex flex-col items-center justify-center flex-1 px-6 pt-24 pb-16 text-center"
      >
        {/* Tag */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="inline-flex items-center gap-3 mb-10"
        >
          <div className="w-8 h-px bg-[#c4a76a] opacity-60" />
          <span className="text-[#c4a76a] text-[10px] font-semibold tracking-[0.4em] uppercase">
            Where Elite Athletes Are Made.
          </span>
          <div className="w-8 h-px bg-[#c4a76a] opacity-60" />
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 48 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-[clamp(4rem,14vw,11rem)] leading-none tracking-wide text-white mb-6"
        >
          REDEFINE YOUR
          <br />
          <span className="gold-gradient">STANDARD</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.7 }}
          className="max-w-lg text-[#a0a0a0] text-lg leading-relaxed mb-10"
        >
          Elite coaching. Uncompromising design. Zero excuses. This is what fitness looks like when the results are non-negotiable — and every detail is engineered to prove it.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center gap-4"
        >
          <GoldButton href="#membership">CLAIM YOUR FREE TRIAL</GoldButton>
          <OutlineButton href="#classes">SEE THE EXPERIENCE</OutlineButton>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.88, duration: 0.7 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-px mt-20 w-full max-w-3xl border border-[rgba(196,167,106,0.1)] bg-[rgba(196,167,106,0.1)]"
        >
          {HERO_STATS.map((s) => (
            <div key={s.label} className="group/stat bg-[#060608]/90 backdrop-blur-sm px-6 py-5 text-center hover:bg-[#0c0c0e]/90 transition-colors duration-300 cursor-default">
              <div className="font-display text-3xl text-[#c4a76a] tracking-wide group-hover/stat:text-[#d4b57a] transition-colors duration-300">{s.value}</div>
              <div className="text-[10px] text-[#555] group-hover/stat:text-[#686868] uppercase tracking-[0.2em] mt-1 transition-colors duration-300">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <span className="text-[#444] text-[9px] tracking-[0.4em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="w-px h-8 bg-gradient-to-b from-[#c4a76a] to-transparent"
        />
      </motion.div>
    </section>
  );
}

// ─────────────────────────────────────────────
// ABOUT  — magazine split: text left, photo right
// ─────────────────────────────────────────────

function About() {
  return (
    <section id="about" className="relative py-28 lg:py-40 px-6 bg-[#060608] overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-20 bg-gradient-to-b from-[#c4a76a] to-transparent opacity-60" />

      <div className="max-w-7xl mx-auto">
        {/* Top split: text / editorial photo */}
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-stretch mb-20">
          {/* Left — text */}
          <div className="flex flex-col justify-center">
            <SectionLabel>The VELTRIX Standard</SectionLabel>
            <SectionHeading line1="BEYOND" line2="ORDINARY" />
            <FadeIn delay={0.2}>
              <p className="text-[#7a7a7a] text-lg leading-relaxed mb-6 mt-7">
                VELTRIX exists for one purpose: to make you better. Not marginally — measurably, undeniably, permanently better. Every programme, every session, every square foot of this facility is engineered toward a single outcome: your results.
              </p>
            </FadeIn>
            <FadeIn delay={0.3}>
              <p className="text-[#5a5a5a] leading-relaxed mb-10">
                Since 2015, more than 12,000 members have trained here — and the data is unambiguous. Our proprietary methodology fuses performance science with precision coaching, producing transformations that are documented, measurable, and consistent. Not stories. Numbers.
              </p>
            </FadeIn>
            <FadeIn delay={0.4}>
              <a
                href="#membership"
                className="inline-flex items-center gap-2 text-[#c4a76a] font-semibold text-sm tracking-[0.2em] uppercase border-b border-[rgba(196,167,106,0.5)] pb-1 hover:text-white hover:border-white transition-all duration-200 w-fit"
              >
                See Membership Options <ArrowIcon />
              </a>
            </FadeIn>
          </div>

          {/* Right — editorial photo */}
          <FadeIn delay={0.15} className="relative min-h-[480px] lg:min-h-0 overflow-hidden">
            <Image
              src={`${IMG.about}?auto=format&fit=crop&w=900&q=85`}
              alt="VELTRIX training floor"
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            {/* Dark overlay to keep brand palette */}
            <div className="absolute inset-0 bg-[#060608]/40" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#060608] via-transparent to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#060608]/30 to-transparent" />

            {/* Quote overlaid at bottom-left */}
            <div className="absolute bottom-6 left-6 right-6 border-l-2 border-[#c4a76a] pl-5">
              <p className="font-display text-xl text-white leading-tight">
                &ldquo;Precision in everything.<br />Compromise in nothing.&rdquo;
              </p>
              <cite className="block mt-2 text-[#c4a76a] text-[10px] tracking-[0.35em] not-italic uppercase">
                — VELTRIX Founding Principle
              </cite>
            </div>
          </FadeIn>
        </div>

        {/* Pillars row */}
        <div className="grid sm:grid-cols-3 gap-px bg-[rgba(196,167,106,0.07)]">
          {ABOUT_PILLARS.map((p, i) => (
            <FadeIn key={p.title} delay={0.1 + i * 0.1}>
              <div className="flex gap-5 p-7 bg-[#0a0a0c] hover:bg-[#0d0d0f] hover:shadow-[inset_3px_0_0_rgba(196,167,106,0.45)] transition-[background-color,box-shadow] duration-300 group">
                <div className="text-[#c4a76a] text-xl mt-0.5 shrink-0 opacity-50 group-hover:opacity-100 transition-opacity duration-300">{p.icon}</div>
                <div>
                  <h3 className="font-display text-lg text-white tracking-widest mb-2">{p.title}</h3>
                  <p className="text-[#525252] group-hover:text-[#636363] text-sm leading-relaxed transition-colors duration-300">{p.desc}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// MEMBERSHIP
// ─────────────────────────────────────────────

function Membership() {
  const TRUST = [
    { value: "12,000+", label: "Members Trained" },
    { value: "98%",     label: "Retention Rate"  },
    { value: "7 Days",  label: "Free Trial"       },
    { value: "0",       label: "Long-term Contracts" },
  ];

  return (
    <section id="membership" className="relative py-28 lg:py-40 px-6 bg-[#080808] overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-20 bg-gradient-to-b from-[#c4a76a] to-transparent opacity-50" />
      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 80% 40% at 50% 0%, rgba(196,167,106,0.04) 0%, transparent 60%)" }} />
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <SectionLabel>Membership</SectionLabel>
          <SectionHeading line1="INVEST IN YOUR" line2="EXCELLENCE" />
          <FadeIn delay={0.2}>
            <p className="mt-5 text-[#5a5a5a] max-w-lg mx-auto leading-relaxed">
              Month-to-month. No contracts. No lock-ins. We earn your membership every month — or you leave with 30 days' notice.
            </p>
          </FadeIn>
        </div>

        {/* Trust bar */}
        <FadeIn delay={0.15}>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-[rgba(196,167,106,0.07)] mb-12">
            {TRUST.map((t) => (
              <div key={t.label} className="bg-[#0a0a0c] py-5 text-center">
                <div className="font-display text-2xl text-[#c4a76a] tracking-wide">{t.value}</div>
                <div className="text-[10px] text-[#444] tracking-[0.2em] uppercase mt-1">{t.label}</div>
              </div>
            ))}
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-3 gap-px bg-[rgba(196,167,106,0.07)]">
          {PLANS.map((plan, i) => (
            <FadeIn key={plan.name} delay={0.1 + i * 0.12}>
              <div
                className={`relative flex flex-col h-full p-8 lg:p-10 ${
                  plan.highlight
                    ? "bg-[#111113] ring-1 ring-[#c4a76a] ring-inset shadow-[0_0_80px_rgba(196,167,106,0.08)]"
                    : "bg-[#0a0a0c] hover:bg-[#0d0d0f] hover:-translate-y-2 hover:shadow-[0_24px_48px_rgba(0,0,0,0.55),0_0_0_1px_rgba(196,167,106,0.1)] transition-[transform,box-shadow,background-color] duration-300"
                }`}
              >
                {plan.tag && (
                  <div className="absolute -top-px left-1/2 -translate-x-1/2">
                    <span className="bg-[#c4a76a] text-[#060608] text-[9px] font-bold px-5 py-1 tracking-[0.25em] uppercase">
                      {plan.tag}
                    </span>
                  </div>
                )}

                <div className="mb-7">
                  <h3 className="font-display text-lg tracking-[0.25em] text-[#666] mb-1">{plan.name}</h3>
                  <p className="text-[10px] text-[#484848] tracking-[0.15em] uppercase mb-5">{plan.bestFor}</p>
                  <div className="flex items-end gap-1.5 mb-1">
                    <span className="font-display text-[3.75rem] leading-none text-white">${plan.price}</span>
                    <span className="text-[#444] mb-1.5 text-sm">/mo</span>
                  </div>
                  <p className="text-[11px] text-[#484848] mb-4">~${Math.round(plan.price / 30)}/day</p>
                  <p className="text-[#505050] text-sm leading-relaxed">{plan.desc}</p>
                </div>

                <Divider />

                <ul className="flex flex-col gap-3.5 my-7 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm">
                      <span className={`mt-1 shrink-0 text-xs ${plan.highlight ? "text-[#c4a76a]" : "text-[#444]"}`}>◆</span>
                      <span className="text-[#888] leading-relaxed">{f}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-col gap-2">
                  <a
                    href="#contact"
                    className={`block text-center font-bold text-xs py-4 tracking-[0.25em] uppercase ${
                      plan.highlight
                        ? "btn-shimmer bg-[#c4a76a] hover:bg-[#d4b57a] text-[#060608] transition-[background-color] duration-300"
                        : "border border-[rgba(196,167,106,0.22)] text-[#c4a76a] hover:border-[#c4a76a] hover:bg-[rgba(196,167,106,0.06)] transition-[border-color,background-color] duration-300"
                    }`}
                  >
                    {plan.cta}
                  </a>
                  <p className="text-[10px] text-[#3a3a3a] text-center tracking-wide">Includes 7-day free trial</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Guarantee strip */}
        <FadeIn delay={0.2}>
          <div className="mt-10 border border-[rgba(196,167,106,0.07)] bg-[#0a0a0c] px-8 py-6">
            <div className="grid sm:grid-cols-4 gap-4 sm:gap-0 divide-y sm:divide-y-0 sm:divide-x divide-[rgba(196,167,106,0.07)]">
              {[
                "7-day free trial — no card required",
                "Month-to-month — cancel anytime",
                "98% retention — results speak for themselves",
                "No hidden fees — the price you see is what you pay",
              ].map((item) => (
                <div key={item} className="sm:px-6 first:pl-0 last:pr-0 py-3 sm:py-0 flex items-center gap-3">
                  <span className="text-[#c4a76a] text-xs shrink-0">◆</span>
                  <span className="text-[#4a4a4a] text-[11px] leading-snug">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>

        {/* "Not sure?" nudge */}
        <FadeIn delay={0.25} className="text-center mt-6">
          <p className="text-[#3a3a3a] text-sm">
            Not sure which plan is right for you?{" "}
            <a href="#contact" className="text-[#c4a76a] hover:text-[#d4b57a] underline underline-offset-4 decoration-[rgba(196,167,106,0.3)] hover:decoration-[rgba(196,167,106,0.6)] transition-colors duration-200">
              Talk to our team
            </a>
            {" "}— we'll match you to the right option.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// CLASSES  — category bg images
// ─────────────────────────────────────────────

function Classes() {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? CLASSES : CLASSES.filter((c) => c.category === active);

  return (
    <section id="classes" className="relative py-28 lg:py-40 px-6 bg-[#060608]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <SectionLabel>Classes & Training</SectionLabel>
          <SectionHeading line1="TRAIN WITH" line2="INTENTION" />
        </div>

        <FadeIn delay={0.2} className="flex flex-wrap justify-center gap-2 mb-12">
          {CLASS_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2 text-[10px] font-bold tracking-[0.25em] uppercase transition-all duration-300 border ${
                active === cat
                  ? "bg-[#c4a76a] border-[#c4a76a] text-[#060608]"
                  : "border-[rgba(196,167,106,0.15)] text-[#666] hover:border-[rgba(196,167,106,0.4)] hover:text-[#c4a76a]"
              }`}
            >
              {cat}
            </button>
          ))}
        </FadeIn>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[rgba(255,255,255,0.03)]">
          <AnimatePresence mode="popLayout">
            {filtered.map((cls) => {
              const bgSrc = IMG.classBg[cls.category];
              return (
                <motion.div
                  key={cls.name}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3 }}
                  className="group relative bg-[#0a0a0c] p-6 overflow-hidden cursor-default min-h-[220px]"
                >
                  {/* Photo background */}
                  {bgSrc && (
                    <div className="absolute inset-0">
                      <Image
                        src={`${bgSrc}?auto=format&fit=crop&w=400&q=75`}
                        alt=""
                        fill
                        className="object-cover opacity-0 group-hover:opacity-30 transition-opacity duration-700"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c] via-[#0a0a0c]/80 to-[#0a0a0c]/60" />
                    </div>
                  )}

                  <div className="relative z-10">
                    <span className="text-[9px] font-bold tracking-[0.3em] uppercase text-[#c4a76a] border border-[rgba(196,167,106,0.2)] group-hover:border-[rgba(196,167,106,0.55)] px-2 py-0.5 mb-4 inline-block transition-colors duration-300">
                      {cls.category}
                    </span>
                    <h3 className="font-display text-xl text-white tracking-wide mb-2 group-hover:tracking-wider transition-[letter-spacing] duration-300">{cls.name}</h3>
                    <p className="text-[#4e4e4e] text-xs leading-relaxed mb-5 group-hover:text-[#686868] transition-colors duration-300">{cls.desc}</p>
                    <div className="flex items-center justify-between text-[10px] text-[#404040] group-hover:text-[#565656] tracking-wider transition-colors duration-300">
                      <span>{cls.duration}</span>
                      <span className="flex items-center gap-1.5">
                        {cls.level}
                        <ArrowIcon className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        <FadeIn delay={0.2} className="text-center mt-12">
          <a
            href="#schedule"
            className="inline-flex items-center gap-2 text-[#c4a76a] font-semibold text-xs tracking-[0.25em] uppercase border-b border-[rgba(196,167,106,0.4)] pb-1 hover:text-white hover:border-white transition-all duration-200"
          >
            View Full Schedule <ArrowIcon />
          </a>
        </FadeIn>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// TRAINERS  — real portrait photos
// ─────────────────────────────────────────────

function Trainers() {
  return (
    <section id="trainers" className="relative py-28 lg:py-40 px-6 bg-[#080808] overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-20 bg-gradient-to-b from-[#c4a76a] to-transparent opacity-50" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[900px] h-[400px] pointer-events-none" style={{ background: "radial-gradient(ellipse at 50% 100%, rgba(196,167,106,0.05) 0%, transparent 65%)" }} />
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <SectionLabel>The Coaches</SectionLabel>
          <SectionHeading line1="GUIDED BY THE" line2="FINEST" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TRAINERS.map((trainer, i) => (
            <FadeIn key={trainer.name} delay={0.1 + i * 0.1}>
              <div className="group bg-[#0a0a0c] border border-[rgba(196,167,106,0.06)] hover:border-[rgba(196,167,106,0.28)] hover:-translate-y-2 hover:shadow-[0_20px_48px_rgba(0,0,0,0.55)] transition-[transform,box-shadow,border-color] duration-300 overflow-hidden">

                {/* Photo area */}
                <div className="relative h-72 overflow-hidden">
                  <Image
                    src={`${trainer.image}?auto=format&fit=crop&w=600&h=720&q=85`}
                    alt={trainer.name}
                    fill
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c] via-[#0a0a0c]/20 to-transparent" />
                  <div className="absolute inset-0 bg-[#060608]/25 group-hover:bg-[#060608]/10 transition-colors duration-500" />
                  {/* Name overlay at bottom */}
                  <div className="absolute bottom-0 left-0 right-0 px-5 pb-4">
                    <div
                      className="h-0.5 mb-2 transition-[width] duration-300 ease-out w-6 group-hover:w-12"
                      style={{ backgroundColor: trainer.accent }}
                    />
                    <h3 className="font-display text-xl text-white tracking-widest leading-tight">{trainer.name}</h3>
                    <p className="text-[10px] font-bold tracking-[0.2em] uppercase mt-0.5" style={{ color: trainer.accent }}>
                      {trainer.title}
                    </p>
                  </div>
                </div>

                {/* Bio + specialties */}
                <div className="px-5 pt-4 pb-5">
                  <p className="text-[#4a4a4a] group-hover:text-[#5e5e5e] text-xs leading-relaxed mb-4 transition-colors duration-300">{trainer.bio}</p>
                  <div className="flex flex-wrap gap-1.5 mb-0">
                    {trainer.specialties.map((s) => (
                      <span key={s} className="text-[9px] text-[#5a5a5a] border border-[rgba(255,255,255,0.06)] group-hover:border-[rgba(196,167,106,0.2)] group-hover:text-[#6a6a6a] px-2 py-0.5 tracking-wide transition-colors duration-300">
                        {s}
                      </span>
                    ))}
                  </div>
                  <a
                    href="#contact"
                    className="mt-4 flex items-center gap-1.5 text-[10px] text-[#c4a76a] font-bold tracking-[0.2em] uppercase pt-4 border-t border-[rgba(196,167,106,0.1)] opacity-0 group-hover:opacity-100 -translate-y-1 group-hover:translate-y-0 transition-[opacity,transform] duration-300"
                  >
                    Book a Session <ArrowIcon className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.2} className="text-center mt-14">
          <p className="text-[#484848] text-sm mb-5">Your next breakthrough starts with the right coach.</p>
          <GoldButton href="#contact">Book Your First Session</GoldButton>
        </FadeIn>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// TESTIMONIALS  — photo grid selector + photo-header card
// ─────────────────────────────────────────────

function Testimonials() {
  const [active, setActive] = useState(0);

  return (
    <section className="relative py-28 lg:py-40 px-6 bg-[#060608] overflow-hidden">
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(196,167,106,0.04) 0%, transparent 65%)" }}
      />

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <SectionLabel>Member Transformations</SectionLabel>
          <SectionHeading line1="REAL RESULTS," line2="REAL PEOPLE" />
        </div>

        <div className="grid lg:grid-cols-5 gap-8 items-start">
          {/* Photo-card selector grid */}
          <FadeIn delay={0.15} className="lg:col-span-2 grid grid-cols-2 gap-2">
            {TRANSFORMATIONS.map((t, i) => (
              <button
                key={t.name}
                onClick={() => setActive(i)}
                className={`group relative overflow-hidden text-left transition-all duration-400 ${
                  active === i ? "ring-1 ring-[#c4a76a]" : "opacity-60 hover:opacity-85"
                }`}
              >
                <div className="relative h-36 sm:h-44">
                  <Image
                    src={`${t.image}?auto=format&fit=crop&w=400&h=400&q=80`}
                    alt={t.name}
                    fill
                    className={`object-cover transition-all duration-500 ${
                      active === i ? "scale-100" : "scale-105 grayscale brightness-50"
                    }`}
                    sizes="(max-width: 1024px) 50vw, 20vw"
                  />
                  <div
                    className={`absolute inset-0 transition-opacity duration-300 ${
                      active === i
                        ? "bg-gradient-to-t from-[#060608] via-[#060608]/30 to-transparent"
                        : "bg-[#060608]/60"
                    }`}
                  />
                  {active === i && (
                    <div className="absolute top-2.5 right-2.5 w-2 h-2 bg-[#c4a76a] rounded-full shadow-[0_0_6px_rgba(196,167,106,0.8)]" />
                  )}
                  <div className="absolute bottom-0 left-0 right-0 px-3 pb-3">
                    <div className={`text-xs font-bold tracking-wide transition-colors duration-200 ${active === i ? "text-white" : "text-[#666]"}`}>
                      {t.name}
                    </div>
                    <div className={`text-[9px] font-bold tracking-[0.2em] uppercase mt-0.5 transition-colors duration-200 ${active === i ? "text-[#c4a76a]" : "text-[#3a3a3a]"}`}>
                      {t.result}
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </FadeIn>

          {/* Testimonial card — photo header + text */}
          <FadeIn delay={0.2} className="lg:col-span-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                className="bg-[#0c0c0e] border border-[rgba(196,167,106,0.12)] overflow-hidden"
              >
                {/* Photo header */}
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={`${TRANSFORMATIONS[active].image}?auto=format&fit=crop&w=900&h=500&q=85`}
                    alt=""
                    fill
                    className="object-cover transition-transform duration-700"
                    sizes="(max-width: 1024px) 100vw, 60vw"
                  />
                  <div className="absolute inset-0 bg-[#060608]/55" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c0e] via-[#0c0c0e]/15 to-transparent" />

                  {/* Duration badge */}
                  <div className="absolute top-5 right-5">
                    <span className="bg-[rgba(6,6,8,0.7)] border border-[rgba(196,167,106,0.35)] text-[#c4a76a] text-[10px] font-bold tracking-[0.25em] uppercase px-3 py-1.5 backdrop-blur-sm">
                      {TRANSFORMATIONS[active].duration}
                    </span>
                  </div>

                  {/* Result overlaid at bottom-left */}
                  <div className="absolute bottom-5 left-6">
                    <div className="w-5 h-0.5 bg-[#c4a76a] mb-2 opacity-80" />
                    <div className="font-display text-2xl text-white leading-tight tracking-wide">
                      {TRANSFORMATIONS[active].result}
                    </div>
                  </div>
                </div>

                {/* Text content */}
                <div className="p-8 lg:p-10">
                  <div className="flex gap-1 mb-5">
                    {Array.from({ length: TRANSFORMATIONS[active].rating }).map((_, i) => (
                      <svg key={i} className="w-3.5 h-3.5 text-[#c4a76a]" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>

                  <blockquote className="text-[#b0b0b0] text-base leading-relaxed mb-7 font-light italic">
                    &ldquo;{TRANSFORMATIONS[active].quote}&rdquo;
                  </blockquote>

                  <Divider />

                  <div className="flex items-center justify-between pt-5">
                    <div>
                      <div className="font-semibold text-white text-sm">{TRANSFORMATIONS[active].name}</div>
                      <div className="text-[#c4a76a] text-[10px] tracking-[0.25em] uppercase mt-0.5">{TRANSFORMATIONS[active].plan} Member</div>
                    </div>
                    <div className="flex gap-7">
                      <div className="text-center">
                        <div className="text-[9px] text-[#404040] uppercase tracking-[0.2em] mb-1">Before</div>
                        <div className="font-semibold text-[#666] text-sm">{TRANSFORMATIONS[active].before}</div>
                      </div>
                      <div className="w-px bg-[rgba(196,167,106,0.15)]" />
                      <div className="text-center">
                        <div className="text-[9px] text-[#404040] uppercase tracking-[0.2em] mb-1">After</div>
                        <div className="font-semibold text-[#c4a76a] text-sm">{TRANSFORMATIONS[active].after}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex gap-2 mt-4 justify-end">
              {TRANSFORMATIONS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`transition-all duration-300 rounded-full ${
                    active === i ? "w-6 h-1.5 bg-[#c4a76a]" : "w-1.5 h-1.5 bg-[#2a2a2a] hover:bg-[#444]"
                  }`}
                />
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// SCHEDULE
// ─────────────────────────────────────────────

function Schedule() {
  const [activeDay, setActiveDay] = useState("Mon");
  const entries = SCHEDULE[activeDay] ?? [];

  return (
    <section id="schedule" className="relative py-28 lg:py-40 px-6 bg-[#080808]">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <SectionLabel>Weekly Schedule</SectionLabel>
          <SectionHeading line1="PLAN YOUR" line2="WEEK" />
        </div>

        <FadeIn delay={0.2} className="flex overflow-x-auto gap-px bg-[rgba(196,167,106,0.06)] mb-6">
          {SCHEDULE_DAYS.map((day) => (
            <button
              key={day}
              onClick={() => setActiveDay(day)}
              className={`flex-1 min-w-[60px] py-3 text-[10px] font-bold tracking-[0.2em] uppercase transition-all duration-200 ${
                activeDay === day ? "bg-[#c4a76a] text-[#060608]" : "bg-[#0a0a0c] text-[#4a4a4a] hover:text-[#888]"
              }`}
            >
              {day}
            </button>
          ))}
        </FadeIn>

        <div className="flex flex-col gap-px bg-[rgba(196,167,106,0.05)]">
          {entries.map((entry, i) => (
            <motion.div
              key={`${activeDay}-${i}`}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.28, delay: i * 0.045 }}
              className="group relative flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-0 bg-[#0a0a0c] hover:bg-[#0d0d0f] px-6 py-5 transition-colors duration-200"
            >
              <div className="absolute left-0 inset-y-0 w-[2px] bg-[#c4a76a] origin-center scale-y-0 group-hover:scale-y-100 transition-transform duration-300 ease-out" />
              <div className="font-display text-2xl text-[#c4a76a] w-20 shrink-0 opacity-70 group-hover:opacity-100 transition-opacity duration-200">{entry.time}</div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-0.5">
                  <span className="font-semibold text-[#c8c8c8] text-sm">{entry.name}</span>
                  {entry.tag === "popular" && (
                    <span className="text-[9px] font-bold tracking-[0.2em] bg-[rgba(196,167,106,0.1)] text-[#c4a76a] px-2 py-0.5">IN DEMAND</span>
                  )}
                  {entry.tag === "new" && (
                    <span className="text-[9px] font-bold tracking-[0.2em] bg-[rgba(100,200,120,0.08)] text-emerald-400 px-2 py-0.5">NEW</span>
                  )}
                </div>
                <div className="text-[#444] text-xs tracking-wide">{entry.trainer}</div>
              </div>
              <div className="shrink-0 text-[10px] text-[#3a3a3a] tracking-widest sm:text-right">{entry.duration}</div>
              <div className="sm:ml-6 shrink-0">
                <button className="text-[9px] font-bold text-[#3a3a3a] group-hover:text-[#c4a76a] tracking-[0.2em] uppercase border border-transparent group-hover:border-[rgba(196,167,106,0.25)] px-3 py-1.5 transition-all duration-200">
                  BOOK
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <FadeIn delay={0.2} className="text-center mt-10">
          <p className="text-[#303030] text-xs tracking-wide">All times are local. Schedule subject to seasonal revision.</p>
        </FadeIn>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// PHOTO BANNER  — full-bleed editorial divider
// ─────────────────────────────────────────────

function PhotoBanner() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section ref={ref} className="relative h-[46vh] min-h-[380px] overflow-hidden">
      <motion.div style={{ y: bgY }} className="absolute inset-0">
        <Image
          src={`${IMG.banner}?auto=format&fit=crop&w=1920&q=85`}
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[#060608]/68" />
        <div
          className="absolute inset-0"
          style={{ background: "radial-gradient(ellipse 70% 55% at 50% 50%, rgba(196,167,106,0.07) 0%, transparent 65%)" }}
        />
        <div
          className="absolute inset-0 opacity-[0.018]"
          style={{
            backgroundImage: "linear-gradient(rgba(196,167,106,1) 1px, transparent 1px), linear-gradient(90deg, rgba(196,167,106,1) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
      </motion.div>

      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
        <FadeIn>
          <span className="text-[#c4a76a] text-[10px] font-semibold tracking-[0.45em] uppercase mb-5 block">
            The VELTRIX Method
          </span>
        </FadeIn>
        <FadeIn delay={0.12}>
          <h2 className="font-display text-[clamp(2.5rem,6.5vw,5rem)] leading-none text-white">
            BUILT ON SCIENCE.
            <br />
            <span className="gold-gradient">FORGED IN DISCIPLINE.</span>
          </h2>
        </FadeIn>
        <FadeIn delay={0.24}>
          <div className="flex items-center gap-4 mt-8">
            <div className="w-12 h-px bg-[rgba(196,167,106,0.35)]" />
            <span className="text-[#525252] text-xs tracking-[0.3em] uppercase">Est. 2015 · New York</span>
            <div className="w-12 h-px bg-[rgba(196,167,106,0.35)]" />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// FAQ
// ─────────────────────────────────────────────

function FAQItem({ faq, index }: { faq: { q: string; a: string }; index: number }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.055, ease: [0.22, 1, 0.36, 1] }}
      className={`border-b transition-colors duration-300 ${open ? "border-[rgba(196,167,106,0.2)]" : "border-[rgba(196,167,106,0.08)]"}`}
    >
      <button onClick={() => setOpen(!open)} className="w-full flex items-start justify-between gap-4 py-5 text-left group">
        <span className={`font-medium text-sm leading-relaxed transition-colors duration-200 ${open ? "text-white" : "text-[#888] group-hover:text-[#c0c0c0]"}`}>
          {faq.q}
        </span>
        <motion.div
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.22 }}
          className={`shrink-0 mt-0.5 w-5 h-5 flex items-center justify-center border transition-colors duration-200 ${
            open ? "border-[#c4a76a] text-[#c4a76a]" : "border-[#333] text-[#444]"
          }`}
        >
          <svg className="w-2.5 h-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="text-[#606060] text-sm leading-relaxed pb-5">{faq.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function FAQ() {
  return (
    <section className="relative py-28 lg:py-40 px-6 bg-[#060608]">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-14">
          <SectionLabel>Common Questions</SectionLabel>
          <SectionHeading line1="ANYTHING" line2="UNCLEAR?" />
        </div>

        <FadeIn delay={0.15}>
          <div>
            {FAQS.map((faq, i) => (
              <FAQItem key={faq.q} faq={faq} index={i} />
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={0.2} className="text-center mt-12">
          <p className="text-[#444] mb-5 text-sm">Something we haven't answered?</p>
          <OutlineButton href="#contact">Talk to Our Team</OutlineButton>
        </FadeIn>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// CONTACT
// ─────────────────────────────────────────────

function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", interest: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputClass =
    "w-full bg-[#080808] border border-[rgba(196,167,106,0.12)] focus:border-[rgba(196,167,106,0.55)] focus:shadow-[0_0_0_3px_rgba(196,167,106,0.06)] text-white placeholder-[#3a3a3a] px-4 py-3.5 text-sm outline-none transition-[border-color,box-shadow] duration-200";

  return (
    <section id="contact" className="relative py-28 lg:py-40 px-6 bg-[#080808] overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-20 bg-gradient-to-b from-[#c4a76a] to-transparent opacity-50" />
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <SectionLabel>Take the First Step</SectionLabel>
          <SectionHeading line1="BEGIN YOUR" line2="JOURNEY" />
        </div>

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-start">
          {/* Left col */}
          <FadeIn delay={0.15} className="lg:col-span-2 flex flex-col gap-10">
            {/* 5-star social proof */}
            <div>
              <div className="flex gap-1 mb-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-[#c4a76a]" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-white font-semibold text-sm mb-2">Rated 4.9 / 5 across 1,800+ reviews</p>
              <p className="text-[#484848] text-xs leading-relaxed">
                &ldquo;The best decision I ever made for my health. The coaches are world-class and the results are unreal.&rdquo;
              </p>
              <p className="text-[#c4a76a] text-[10px] tracking-[0.2em] uppercase mt-2">— Sarah M., VELTRIX NOIR Member</p>
            </div>

            <Divider />

            {/* What Happens Next */}
            <div>
              <h3 className="text-[10px] font-bold text-[#c4a76a] tracking-[0.35em] uppercase mb-6">What Happens Next</h3>
              <div className="flex flex-col gap-5">
                {[
                  { step: "01", title: "We Review Your Goals", desc: "A senior coach reads your enquiry within 24 hours and prepares a personalised plan." },
                  { step: "02", title: "Your Coach Calls You", desc: "A 15-minute call — no sales pitch. Just a direct conversation about what you need." },
                  { step: "03", title: "Begin Your Free Trial", desc: "Walk in, train at full VELTRIX standard for 7 days. Zero obligation. Zero payment." },
                ].map((item) => (
                  <div key={item.step} className="flex gap-4">
                    <div className="font-display text-[#c4a76a] text-lg opacity-30 shrink-0 mt-0.5 w-7">{item.step}</div>
                    <div>
                      <div className="text-white text-sm font-semibold mb-0.5">{item.title}</div>
                      <div className="text-[#484848] text-xs leading-relaxed">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <Divider />

            {/* Contact info */}
            <div className="flex flex-col gap-5">
              {CONTACT_INFO.map((item) => (
                <div key={item.label} className="flex gap-4">
                  <div className="shrink-0 w-8 h-8 border border-[rgba(196,167,106,0.15)] flex items-center justify-center text-[#c4a76a] font-display text-xs tracking-widest">
                    {item.label[0]}
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-[#c4a76a] tracking-[0.3em] uppercase mb-1">{item.label}</div>
                    <div className="text-[#5a5a5a] text-xs whitespace-pre-line leading-relaxed">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>

          {/* Right col: form card */}
          <FadeIn delay={0.2} className="lg:col-span-3">
            <div className="bg-[#0a0a0c] border border-[rgba(196,167,106,0.1)] p-8 lg:p-10">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col min-h-[320px] justify-center"
                >
                  <div className="text-[#c4a76a] font-display text-2xl tracking-widest mb-6">◆</div>
                  <h3 className="font-display text-3xl text-white tracking-wide mb-3">Your journey starts now.</h3>
                  <p className="text-[#555] text-sm leading-relaxed mb-8">Here&rsquo;s what to expect in the next 48 hours:</p>
                  <div className="flex flex-col gap-5">
                    {[
                      { step: "01", text: "Check your inbox — a confirmation email is on its way." },
                      { step: "02", text: "A senior coach will call you within 24 hours to discuss your goals." },
                      { step: "03", text: "Book your first session and begin your free 7-day trial." },
                    ].map((s) => (
                      <div key={s.step} className="flex gap-4 items-start border-l-2 border-[rgba(196,167,106,0.2)] pl-4">
                        <span className="font-display text-[#c4a76a] text-sm opacity-50 shrink-0">{s.step}</span>
                        <span className="text-[#888] text-sm leading-relaxed">{s.text}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <>
                  <div className="mb-7">
                    <h3 className="font-display text-2xl text-white tracking-wide mb-1">Start Your Free Trial</h3>
                    <p className="text-[#484848] text-sm">Takes 60 seconds · No commitment required</p>
                  </div>
                  <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                    <div className="grid sm:grid-cols-2 gap-3">
                      <input required type="text" placeholder="Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputClass} />
                      <input required type="email" placeholder="Email Address" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={inputClass} />
                    </div>
                    <input type="tel" placeholder="Phone (optional)" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className={inputClass} />
                    <select value={form.interest} onChange={(e) => setForm({ ...form, interest: e.target.value })} className={inputClass}>
                      <option value="">I&apos;m interested in…</option>
                      <option value="foundation">Foundation Membership</option>
                      <option value="veltrix">VELTRIX Membership</option>
                      <option value="noir">VELTRIX NOIR</option>
                      <option value="pt">Personal Training</option>
                      <option value="tour">Facility Tour</option>
                    </select>
                    <textarea rows={3} placeholder="What's your main goal right now?" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className={`${inputClass} resize-none`} />
                    <button
                      type="submit"
                      className="btn-shimmer group flex items-center justify-center gap-3 bg-[#c4a76a] hover:bg-[#d4b57a] text-[#060608] font-bold text-xs py-4 tracking-[0.25em] uppercase transition-[background-color] duration-300 mt-1"
                    >
                      CLAIM YOUR FREE TRIAL
                      <ArrowIcon className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </button>
                    <p className="text-[#2e2e2e] text-[11px] text-center mt-1 tracking-wide">
                      No spam. No pressure. Your information is never shared.
                    </p>
                  </form>
                </>
              )}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

// ─────────────────────────────────────────────
// FOOTER
// ─────────────────────────────────────────────

function Footer() {
  return (
    <footer className="bg-[#040406] border-t border-[rgba(196,167,106,0.08)] px-6 pt-16 pb-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-10 mb-14">
          <div className="md:col-span-1">
            <div className="font-display text-2xl tracking-[0.2em] gold-gradient mb-1">VELTRIX</div>
            <div className="text-[9px] text-[#3a3a3a] tracking-[0.4em] uppercase mb-5">Precision Fitness</div>
            <p className="text-[#363636] text-xs leading-relaxed mb-6">
              Where serious athletes are built. No compromises. No shortcuts. No equal.
            </p>
            <div className="flex gap-2">
              {["IG", "TW", "YT", "LI"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="w-8 h-8 border border-[rgba(196,167,106,0.1)] flex items-center justify-center text-[#333] hover:border-[rgba(196,167,106,0.5)] hover:text-[#c4a76a] hover:bg-[rgba(196,167,106,0.06)] text-[9px] font-bold tracking-wider transition-[border-color,color,background-color] duration-200"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {Object.entries(FOOTER_LINKS).map(([category, items]) => (
            <div key={category}>
              <h4 className="text-[9px] font-bold tracking-[0.35em] uppercase text-[#c4a76a] mb-5 opacity-70">{category}</h4>
              <ul className="flex flex-col gap-3">
                {items.map((item) => (
                  <li key={item}>
                    <a href="#" className="text-[#3a3a3a] text-xs hover:text-[#888] transition-colors duration-150 tracking-wide">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-[rgba(255,255,255,0.04)] pt-7 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[#2a2a2a] text-xs tracking-widest">
            © {new Date().getFullYear()} VELTRIX. All rights reserved.
          </p>
          <p className="text-[#222] text-[10px] tracking-[0.3em] uppercase">No compromises. Ever.</p>
        </div>
      </div>
    </footer>
  );
}

// ─────────────────────────────────────────────
// PAGE
// ─────────────────────────────────────────────

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Membership />
        <Classes />
        <PhotoBanner />
        <Trainers />
        <Testimonials />
        <Schedule />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
