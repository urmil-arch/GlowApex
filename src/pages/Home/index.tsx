import { useRef } from 'react'
import { motion, useInView, type Variants } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  TrendingUp, Eye, Zap, Globe, Shield, Clock, CheckCircle,
  BarChart3, Rocket, Search, Target, ArrowRight, ExternalLink, Music,
} from 'lucide-react'

function YoutubeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.96-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58zM9.75 15.02V8.98L15.5 12l-5.75 3.02z" />
    </svg>
  )
}
function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  )
}
function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-5 h-5">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" strokeWidth={0} />
    </svg>
  )
}
import AnimatedCounter from '../../components/AnimatedCounter'

/* ─── Shared motion helpers ─────────────────────────────────────── */
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
}
const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
}

function SectionReveal({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div
      ref={ref}
      variants={stagger}
      initial="hidden"
      animate={inView ? 'show' : 'hidden'}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/* ─── 1. HERO ────────────────────────────────────────────────────── */
function HeroSection() {
  const stats = [
    { value: 100, suffix: 'M+', label: 'Views Delivered' },
    { value: 50, suffix: 'K+', label: 'Customers' },
    { value: 99.9, suffix: '%', label: 'Delivery Rate', isFloat: true },
  ]

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-emerald-500/[0.07] rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-emerald-500/[0.04] rounded-full blur-[100px]" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium mb-8"
        >
          <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
          The Growth Infrastructure Behind BuyRealViews
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7, ease: "easeOut" }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight leading-none text-white mb-6"
        >
          Growth Without
          <br />
          <span className="gradient-text">Guesswork.</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.6 }}
          className="max-w-2xl mx-auto text-lg md:text-xl text-zinc-400 leading-relaxed mb-10"
        >
          We help creators, brands, and businesses increase visibility, engagement, and social proof across the world's largest platforms.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.48, duration: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-20"
        >
          <a
            href="#what-we-do"
            onClick={(e) => { e.preventDefault(); document.getElementById('what-we-do')?.scrollIntoView({ behavior: 'smooth' }) }}
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-black font-semibold rounded-xl transition-all duration-200 hover:shadow-xl hover:shadow-emerald-500/25 hover:-translate-y-0.5"
          >
            Explore Services
            <ArrowRight className="w-4 h-4" />
          </a>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-white/[0.05] hover:bg-white/[0.09] border border-white/[0.09] text-white font-semibold rounded-xl transition-all duration-200 hover:-translate-y-0.5"
          >
            Contact Us
          </Link>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="grid grid-cols-3 max-w-xl mx-auto gap-px bg-white/[0.06] rounded-2xl overflow-hidden border border-white/[0.06]"
        >
          {stats.map(({ value, suffix, label, isFloat }) => (
            <div key={label} className="flex flex-col items-center py-5 px-4 bg-[#0A0A0A]/60 backdrop-blur-sm">
              <span className="text-2xl md:text-3xl font-bold text-white tabular-nums">
                {isFloat ? (
                  <span>99.9{suffix}</span>
                ) : (
                  <AnimatedCounter target={value} suffix={suffix} duration={2000} />
                )}
              </span>
              <span className="text-xs text-zinc-500 mt-1">{label}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-zinc-600 tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
          className="w-px h-8 bg-gradient-to-b from-zinc-600 to-transparent"
        />
      </motion.div>
    </section>
  )
}

/* ─── 2. WHAT WE DO ──────────────────────────────────────────────── */
function WhatWeDoSection() {
  const cards = [
    {
      icon: <TrendingUp className="w-5 h-5" />,
      title: 'Social Growth',
      description: 'Views, likes, followers, watch time, and engagement solutions that move the needle.',
    },
    {
      icon: <Eye className="w-5 h-5" />,
      title: 'Brand Visibility',
      description: 'Increase reach and credibility across major social platforms where your audience lives.',
    },
    {
      icon: <BarChart3 className="w-5 h-5" />,
      title: 'Growth Infrastructure',
      description: 'Scalable systems designed to support consistent, long-term digital growth at scale.',
    },
  ]

  return (
    <section id="what-we-do" className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionReveal className="text-center mb-16">
          <motion.p variants={fadeUp} className="text-emerald-400 text-sm font-semibold tracking-widest uppercase mb-4">What We Do</motion.p>
          <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            Built for scale.<br />Designed for results.
          </motion.h2>
        </SectionReveal>

        <SectionReveal className="grid md:grid-cols-3 gap-5">
          {cards.map((card) => (
            <motion.div
              key={card.title}
              variants={fadeUp}
              className="glass glass-hover rounded-2xl p-7 flex flex-col gap-4 cursor-default transition-all duration-300 group"
            >
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-500/15 transition-colors">
                {card.icon}
              </div>
              <h3 className="text-white font-semibold text-lg">{card.title}</h3>
              <p className="text-zinc-500 text-sm leading-relaxed">{card.description}</p>
            </motion.div>
          ))}
        </SectionReveal>
      </div>
    </section>
  )
}

/* ─── 3. ECOSYSTEM ───────────────────────────────────────────────── */
// function EcosystemSection() {
//   const services = [
//     { icon: <YoutubeIcon />, title: 'YouTube Growth', color: 'text-red-400', bg: 'bg-red-500/10 border-red-500/20' },
//     { icon: <InstagramIcon />, title: 'Instagram Growth', color: 'text-pink-400', bg: 'bg-pink-500/10 border-pink-500/20' },
//     { icon: <Zap className="w-5 h-5" />, title: 'TikTok Growth', color: 'text-white', bg: 'bg-white/[0.06] border-white/[0.12]' },
//     { icon: <FacebookIcon />, title: 'Facebook Growth', color: 'text-blue-400', bg: 'bg-blue-500/10 border-blue-500/20' },
//     { icon: <Music className="w-5 h-5" />, title: 'Spotify Promotion', color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/20' },
//     { icon: <CheckCircle className="w-5 h-5" />, title: 'Social Proof Solutions', color: 'text-violet-400', bg: 'bg-violet-500/10 border-violet-500/20' },
//   ]

//   return (
//     <section id="ecosystem" className="py-24 md:py-32 relative">
//       <div className="absolute inset-0 pointer-events-none">
//         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-emerald-500/[0.04] rounded-full blur-[100px]" />
//       </div>

//       <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
//         <SectionReveal className="text-center mb-16">
//           <motion.p variants={fadeUp} className="text-emerald-400 text-sm font-semibold tracking-widest uppercase mb-4">Our Ecosystem</motion.p>
//           <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-bold text-white tracking-tight">
//             Every platform.<br />One ecosystem.
//           </motion.h2>
//           <motion.p variants={fadeUp} className="mt-5 text-zinc-500 text-lg max-w-xl mx-auto">
//             Growth solutions across all major platforms, delivered through a single unified infrastructure.
//           </motion.p>
//         </SectionReveal>

//         {/* Cards grid with connecting lines */}
//         <SectionReveal className="relative">
//           {/* Horizontal connector line */}
//           <div className="hidden md:block absolute top-[88px] left-[16.66%] right-[16.66%] h-px bg-gradient-to-r from-transparent via-white/[0.08] to-transparent" />
//           <div className="hidden md:block absolute top-[88px] left-1/2 -translate-x-1/2 w-px h-[calc(100%-88px-88px)] bg-gradient-to-b from-white/[0.08] to-transparent" />

//           <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
//             {services.map((service, i) => (
//               <motion.div
//                 key={service.title}
//                 variants={fadeUp}
//                 custom={i}
//                 transition={{ delay: i * 0.07 }}
//                 className="glass glass-hover rounded-2xl p-6 flex items-center gap-4 group transition-all duration-300 cursor-default"
//               >
//                 <div className={`w-10 h-10 rounded-xl border flex items-center justify-center flex-shrink-0 ${service.bg} ${service.color} transition-transform group-hover:scale-105`}>
//                   {service.icon}
//                 </div>
//                 <span className="text-white font-medium text-sm">{service.title}</span>
//                 <ArrowRight className="w-4 h-4 text-zinc-700 ml-auto group-hover:text-emerald-500 group-hover:translate-x-0.5 transition-all" />
//               </motion.div>
//             ))}
//           </div>
//         </SectionReveal>
//       </div>
//     </section>
//   )
// }

/* ─── 3. SERVICES TEASER ────────────────────────────────────────── */
function ServicesSection() {
  const pills = ['Media Relations', 'Brand Strategy', 'Special Events', 'Crisis Management', 'Thought Leadership', 'Social Media', 'Market Research', 'Influencer Relations']

  return (
    <section id="services" className="py-24 md:py-32 relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-emerald-500/[0.04] rounded-full blur-[120px]" />
      </div>
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <SectionReveal className="text-center">
          <motion.p variants={fadeUp} className="text-emerald-400 text-sm font-semibold tracking-widest uppercase mb-4">Our Services</motion.p>
          <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            Everything you need<br />to own your narrative.
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-5 text-zinc-500 text-lg max-w-xl mx-auto mb-10">
            Full-spectrum PR and communications services designed to build, protect, and amplify your brand.
          </motion.p>
          <motion.div variants={fadeUp} className="flex flex-wrap justify-center gap-2 mb-10">
            {pills.map((p) => (
              <span key={p} className="px-3.5 py-1.5 rounded-full text-xs font-medium border border-white/[0.09] bg-white/[0.03] text-zinc-400">
                {p}
              </span>
            ))}
            <span className="px-3.5 py-1.5 rounded-full text-xs font-medium border border-emerald-500/20 bg-emerald-500/10 text-emerald-400">+8 more</span>
          </motion.div>
          <motion.div variants={fadeUp}>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-black font-semibold rounded-xl transition-all duration-200 hover:shadow-xl hover:shadow-emerald-500/25 hover:-translate-y-0.5"
            >
              View All Services
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </SectionReveal>
      </div>
    </section>
  )
}

/* ─── 4. HOW WE WORK ─────────────────────────────────────────────── */
function HowWeWorkSection() {
  const steps = [
    {
      icon: <Search className="w-6 h-6" />,
      step: '01',
      title: 'Analyze',
      description: 'We evaluate your current presence, goals, and target audience to build a precise growth strategy.',
    },
    {
      icon: <Target className="w-6 h-6" />,
      step: '02',
      title: 'Optimize',
      description: 'We fine-tune your positioning and select the right services for maximum impact and efficiency.',
    },
    {
      icon: <Rocket className="w-6 h-6" />,
      step: '03',
      title: 'Accelerate',
      description: 'Delivery begins. Real engagement, real visibility, real results — delivered at scale.',
    },
  ]

  return (
    <section className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionReveal className="text-center mb-16">
          <motion.p variants={fadeUp} className="text-emerald-400 text-sm font-semibold tracking-widest uppercase mb-4">How We Work</motion.p>
          <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            Simple process.<br />Powerful results.
          </motion.h2>
        </SectionReveal>

        <SectionReveal className="grid md:grid-cols-3 gap-px bg-white/[0.05] rounded-2xl overflow-hidden border border-white/[0.05]">
          {steps.map((step, i) => (
            <motion.div key={step.title} variants={fadeUp} className="relative bg-[#0A0A0A] p-8 lg:p-10 flex flex-col gap-5 group hover:bg-white/[0.02] transition-colors">
              {/* Step number */}
              <span className="text-[80px] font-black text-white/[0.04] leading-none absolute top-6 right-6 select-none group-hover:text-white/[0.06] transition-colors">
                {step.step}
              </span>
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 z-10">
                {step.icon}
              </div>
              <div className="z-10">
                <h3 className="text-white font-bold text-xl mb-3">{step.title}</h3>
                <p className="text-zinc-500 text-sm leading-relaxed">{step.description}</p>
              </div>
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 translate-x-[13px] z-20 w-6 h-6 rounded-full bg-[#0A0A0A] border border-white/[0.08] flex items-center justify-center">
                  <ArrowRight className="w-3 h-3 text-zinc-600" />
                </div>
              )}
            </motion.div>
          ))}
        </SectionReveal>
      </div>
    </section>
  )
}

/* ─── 5. WHY GLOW APEX ───────────────────────────────────────────── */
function WhySection() {
  const features = [
    { icon: <Rocket className="w-5 h-5" />, title: 'Fast Delivery', desc: 'Orders start processing immediately after confirmation.' },
    { icon: <BarChart3 className="w-5 h-5" />, title: 'Real-Time Tracking', desc: 'Monitor your order status and growth metrics live.' },
    { icon: <Globe className="w-5 h-5" />, title: 'Global Reach', desc: 'Serving creators and businesses in 150+ countries.' },
    { icon: <Shield className="w-5 h-5" />, title: 'Secure Payments', desc: 'Multiple payment gateways with enterprise-grade security.' },
    { icon: <Clock className="w-5 h-5" />, title: '24/7 Support', desc: 'Our team is available around the clock to help you grow.' },
    { icon: <CheckCircle className="w-5 h-5" />, title: 'Proven Results', desc: 'Over 1 million orders delivered with measurable outcomes.' },
  ]

  return (
    <section className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionReveal className="text-center mb-16">
          <motion.p variants={fadeUp} className="text-emerald-400 text-sm font-semibold tracking-widest uppercase mb-4">Why Glow Apex</motion.p>
          <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            The infrastructure<br />growth deserves.
          </motion.h2>
        </SectionReveal>

        <SectionReveal className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((f) => (
            <motion.div
              key={f.title}
              variants={fadeUp}
              className="glass glass-hover rounded-xl p-6 flex gap-4 items-start cursor-default transition-all duration-300 group"
            >
              <div className="w-9 h-9 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 flex-shrink-0 mt-0.5 group-hover:bg-emerald-500/15 transition-colors">
                {f.icon}
              </div>
              <div>
                <h3 className="text-white font-semibold text-sm mb-1.5">{f.title}</h3>
                <p className="text-zinc-500 text-xs leading-relaxed">{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </SectionReveal>
      </div>
    </section>
  )
}

/* ─── 6. TRUST SECTION ───────────────────────────────────────────── */
function TrustSection() {
  const metrics = [
    { value: 100, suffix: 'M+', label: 'Views Delivered' },
    { value: 1, suffix: 'M+', label: 'Orders Processed' },
    { value: 150, suffix: '+', label: 'Countries Served' },
  ]

  return (
    <section className="py-24 md:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-950/10 to-transparent pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <SectionReveal className="text-center mb-16">
          <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-bold text-white tracking-tight">
            Trusted By Creators, Agencies &amp;<br />Businesses Worldwide
          </motion.h2>
        </SectionReveal>

        {/* Logo wall */}
        <SectionReveal className="mb-16">
          <motion.div variants={fadeUp} className="flex flex-wrap items-center justify-center gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="h-10 w-28 rounded-lg bg-white/[0.03] border border-white/[0.06] animate-pulse"
                style={{ animationDelay: `${i * 0.15}s` }}
              />
            ))}
          </motion.div>
        </SectionReveal>

        {/* Metrics */}
        <SectionReveal className="grid sm:grid-cols-3 gap-px bg-white/[0.05] rounded-2xl overflow-hidden border border-white/[0.05]">
          {metrics.map(({ value, suffix, label }) => (
            <motion.div key={label} variants={fadeUp} className="bg-[#0A0A0A] py-10 px-6 text-center">
              <div className="text-4xl md:text-5xl font-black text-white mb-2">
                <AnimatedCounter target={value} suffix={suffix} duration={2000} />
              </div>
              <p className="text-zinc-500 text-sm">{label}</p>
            </motion.div>
          ))}
        </SectionReveal>
      </div>
    </section>
  )
}

/* ─── 7. ABOUT SNIPPET ───────────────────────────────────────────── */
function AboutSnippetSection() {
  return (
    <section className="py-24 md:py-32">
      <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
        <SectionReveal>
          <motion.p variants={fadeUp} className="text-emerald-400 text-sm font-semibold tracking-widest uppercase mb-6">About Glow Apex</motion.p>
          <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight mb-8">
            We Build Digital<br />Momentum.
          </motion.h2>
          <motion.p variants={fadeUp} className="text-zinc-400 text-lg md:text-xl leading-relaxed mb-10 max-w-2xl mx-auto">
            Glow Apex exists to help creators, entrepreneurs, and brands grow faster through proven visibility and engagement solutions. Our ecosystem powers growth across today's most influential platforms.
          </motion.p>
          <motion.div variants={fadeUp}>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 font-semibold text-sm transition-colors group"
            >
              Learn more about us
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </SectionReveal>
      </div>
    </section>
  )
}

/* ─── 8. CTA SECTION ─────────────────────────────────────────────── */
function CtaSection() {
  return (
    <section className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionReveal>
          <motion.div
            variants={fadeUp}
            className="relative rounded-3xl overflow-hidden border border-white/[0.08] bg-gradient-to-br from-white/[0.04] to-white/[0.01] p-12 md:p-20 text-center"
          >
            {/* BG glow */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-emerald-500/[0.08] rounded-full blur-[80px]" />
            </div>
            <div className="relative z-10">
              <h2 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight mb-5">
                Ready To Grow?
              </h2>
              <p className="text-zinc-400 text-lg mb-10 max-w-lg mx-auto">
                Join thousands of creators and businesses that trust Glow Apex to power their growth.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                {/* <a
                  href="https://buyrealviews.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-7 py-4 bg-emerald-500 hover:bg-emerald-400 text-black font-bold rounded-xl transition-all duration-200 hover:shadow-2xl hover:shadow-emerald-500/30 hover:-translate-y-0.5"
                >
                  Visit BuyRealViews
                  <ExternalLink className="w-4 h-4" />
                </a> */}
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-7 py-4 bg-white/[0.06] hover:bg-white/[0.1] border border-white/[0.09] text-white font-bold rounded-xl transition-all duration-200 hover:-translate-y-0.5"
                >
                  Contact Team
                </Link>
              </div>
            </div>
          </motion.div>
        </SectionReveal>
      </div>
    </section>
  )
}

/* ─── PAGE EXPORT ─────────────────────────────────────────────────── */
export default function Home() {
  return (
    <main>
      <HeroSection />
      <WhatWeDoSection />
      {/* <EcosystemSection /> */}
      <ServicesSection />
      <HowWeWorkSection />
      <WhySection />
      <TrustSection />
      <AboutSnippetSection />
      <CtaSection />
    </main>
  )
}
