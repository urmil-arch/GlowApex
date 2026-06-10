import { useRef } from 'react'
import { motion, useInView, type Variants } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Target, Lightbulb, Eye, Shield, ArrowRight, ExternalLink } from 'lucide-react'
import AnimatedCounter from '../components/AnimatedCounter'

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
}
const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.11 } },
}

function SectionReveal({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div ref={ref} variants={stagger} initial="hidden" animate={inView ? 'show' : 'hidden'} className={className}>
      {children}
    </motion.div>
  )
}

/* ─── HERO ───────────────────────────────────────────────────────── */
function AboutHero() {
  return (
    <section className="relative min-h-[60vh] flex items-end pb-20 pt-36 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-1/4 w-[600px] h-[500px] bg-emerald-500/[0.06] rounded-full blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.022]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="text-emerald-400 text-sm font-semibold tracking-widest uppercase mb-5"
        >
          About Glow Apex
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7, ease: "easeOut" }}
          className="text-5xl sm:text-6xl md:text-7xl font-extrabold text-white tracking-tight leading-none mb-6"
        >
          We Build Growth<br />
          <span className="gradient-text">That Lasts.</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.6 }}
          className="max-w-2xl text-lg md:text-xl text-zinc-400 leading-relaxed"
        >
          Glow Apex helps creators, brands, and businesses scale their digital presence through proven growth systems, engagement strategies, and visibility solutions.
        </motion.p>
      </div>
    </section>
  )
}

/* ─── BY THE NUMBERS ─────────────────────────────────────────────── */
function NumbersSection() {
  const stats = [
    { value: 100, suffix: 'M+', label: 'Views Delivered' },
    { value: 50, suffix: 'K+', label: 'Customers Served' },
    { value: 1, suffix: 'M+', label: 'Orders Processed' },
    { value: 150, suffix: '+', label: 'Countries Reached' },
  ]

  return (
    <section className="py-20 md:py-28 border-y border-white/[0.05]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionReveal className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/[0.05] rounded-2xl overflow-hidden border border-white/[0.05]">
          {stats.map(({ value, suffix, label }) => (
            <motion.div
              key={label}
              variants={fadeUp}
              className="bg-[#0A0A0A] py-10 px-6 text-center group hover:bg-white/[0.02] transition-colors"
            >
              <div className="text-4xl lg:text-5xl font-black text-white mb-2 tabular-nums">
                <AnimatedCounter target={value} suffix={suffix} duration={2200} />
              </div>
              <p className="text-zinc-500 text-sm">{label}</p>
            </motion.div>
          ))}
        </SectionReveal>
      </div>
    </section>
  )
}

/* ─── WHO WE ARE ─────────────────────────────────────────────────── */
function WhoWeAreSection() {
  return (
    <section className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-16 lg:gap-24 items-center">
          <SectionReveal>
            <motion.p variants={fadeUp} className="text-emerald-400 text-sm font-semibold tracking-widest uppercase mb-5">Who We Are</motion.p>
            <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight mb-6">
              We're Obsessed<br />With Growth.
            </motion.h2>
            <motion.p variants={fadeUp} className="text-zinc-400 text-base md:text-lg leading-relaxed">
              At Glow Apex, we focus on one thing: helping businesses, creators, and brands get noticed. Through years of experience in digital growth and audience development, we've built systems that deliver measurable visibility and engagement at scale.
            </motion.p>
          </SectionReveal>

          {/* Visual block */}
          <SectionReveal>
            <motion.div variants={fadeUp} className="relative">
              <div className="glass rounded-2xl p-8 space-y-4">
                {[
                  { label: 'YouTube', pct: 92 },
                  { label: 'Instagram', pct: 87 },
                  { label: 'TikTok', pct: 79 },
                  { label: 'Spotify', pct: 68 },
                ].map(({ label, pct }) => (
                  <div key={label}>
                    <div className="flex justify-between mb-2 text-sm">
                      <span className="text-zinc-300 font-medium">{label}</span>
                      <span className="text-zinc-500">{pct}%</span>
                    </div>
                    <div className="h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${pct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
                        className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full"
                      />
                    </div>
                  </div>
                ))}
                <p className="text-xs text-zinc-600 pt-2">Platform delivery success rates</p>
              </div>
            </motion.div>
          </SectionReveal>
        </div>
      </div>
    </section>
  )
}

/* ─── MISSION ────────────────────────────────────────────────────── */
function MissionSection() {
  return (
    <section className="py-24 md:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-950/[0.12] to-transparent pointer-events-none" />
      <div className="relative max-w-4xl mx-auto px-6 lg:px-8 text-center">
        <SectionReveal>
          <motion.p variants={fadeUp} className="text-emerald-400 text-sm font-semibold tracking-widest uppercase mb-6">Our Mission</motion.p>
          <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight mb-8">
            Helping Ambitious Brands<br />Grow Faster.
          </motion.h2>
          <motion.p variants={fadeUp} className="text-zinc-400 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
            Our mission is to remove the uncertainty from digital growth by providing reliable, scalable, and transparent solutions that help businesses reach larger audiences and achieve meaningful results.
          </motion.p>
        </SectionReveal>
      </div>
    </section>
  )
}

/* ─── CORE VALUES ────────────────────────────────────────────────── */
function ValuesSection() {
  const values = [
    {
      icon: <Target className="w-5 h-5" />,
      title: 'Results First',
      description: 'Everything we build is focused on measurable outcomes. We succeed when you grow.',
    },
    {
      icon: <Lightbulb className="w-5 h-5" />,
      title: 'Innovation',
      description: 'We continuously improve our systems and processes to stay ahead of the curve.',
    },
    {
      icon: <Eye className="w-5 h-5" />,
      title: 'Transparency',
      description: 'Clear communication and honest expectations — no smoke and mirrors.',
    },
    {
      icon: <Shield className="w-5 h-5" />,
      title: 'Reliability',
      description: 'Trusted infrastructure and consistent delivery you can count on, every time.',
    },
  ]

  return (
    <section className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionReveal className="text-center mb-14">
          <motion.p variants={fadeUp} className="text-emerald-400 text-sm font-semibold tracking-widest uppercase mb-4">Core Values</motion.p>
          <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            What drives us.
          </motion.h2>
        </SectionReveal>

        <SectionReveal className="grid sm:grid-cols-2 gap-4">
          {values.map((v) => (
            <motion.div
              key={v.title}
              variants={fadeUp}
              className="glass glass-hover rounded-2xl p-7 flex gap-5 items-start cursor-default transition-all duration-300 group"
            >
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 flex-shrink-0 group-hover:bg-emerald-500/15 transition-colors">
                {v.icon}
              </div>
              <div>
                <h3 className="text-white font-semibold text-base mb-2">{v.title}</h3>
                <p className="text-zinc-500 text-sm leading-relaxed">{v.description}</p>
              </div>
            </motion.div>
          ))}
        </SectionReveal>
      </div>
    </section>
  )
}

/* ─── CTA ────────────────────────────────────────────────────────── */
function AboutCta() {
  return (
    <section className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <SectionReveal>
          <motion.div
            variants={fadeUp}
            className="relative rounded-3xl overflow-hidden border border-white/[0.08] bg-gradient-to-br from-white/[0.04] to-white/[0.01] p-12 md:p-20 text-center"
          >
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-emerald-500/[0.08] rounded-full blur-[80px]" />
            </div>
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
                Ready To Accelerate<br />Growth?
              </h2>
              <p className="text-zinc-400 text-lg mb-10 max-w-md mx-auto">
                Start growing today with the infrastructure behind BuyRealViews.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href="https://buyrealviews.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-7 py-4 bg-emerald-500 hover:bg-emerald-400 text-black font-bold rounded-xl transition-all duration-200 hover:shadow-2xl hover:shadow-emerald-500/30 hover:-translate-y-0.5"
                >
                  Visit BuyRealViews
                  <ExternalLink className="w-4 h-4" />
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-7 py-4 bg-white/[0.06] hover:bg-white/[0.1] border border-white/[0.09] text-white font-bold rounded-xl transition-all duration-200 hover:-translate-y-0.5"
                >
                  Contact Us
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        </SectionReveal>
      </div>
    </section>
  )
}

export default function About() {
  return (
    <main>
      <AboutHero />
      <NumbersSection />
      <WhoWeAreSection />
      <MissionSection />
      <ValuesSection />
      <AboutCta />
    </main>
  )
}
