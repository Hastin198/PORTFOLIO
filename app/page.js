'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, AnimatePresence, useScroll, useTransform, useSpring, useInView } from 'framer-motion'
import {
  Github, Linkedin, Mail, MessageCircle, Download, ExternalLink, FileText,
  GraduationCap, Briefcase, Award, Code2, Cpu, Database, BarChart3,
  Sparkles, ArrowRight, ChevronDown, MapPin, Phone, Send, Menu, X,
  Brain, Layers, LineChart, Palette, Terminal, Zap, Trophy, Rocket
} from 'lucide-react'

/* ---------------- DATA ---------------- */
const NAV = [
  { id: 'home', label: 'Home' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'experience', label: 'Experience' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
]

const TECH_SKILLS = [
  { name: 'Vibe Coding', icon: Sparkles, level: 95, color: 'from-fuchsia-500 to-purple-500' },
  { name: 'Python', icon: Code2, level: 90, color: 'from-yellow-400 to-blue-500' },
  { name: 'SQL', icon: Database, level: 92, color: 'from-sky-400 to-indigo-500' },
  { name: 'Power BI', icon: BarChart3, level: 93, color: 'from-yellow-300 to-orange-500' },
  { name: 'Tableau', icon: LineChart, level: 88, color: 'from-blue-400 to-indigo-600' },
  { name: 'Excel', icon: Layers, level: 90, color: 'from-emerald-400 to-green-600' },
  { name: 'HTML', icon: Code2, level: 92, color: 'from-orange-400 to-red-500' },
  { name: 'CSS', icon: Palette, level: 88, color: 'from-sky-400 to-blue-600' },
  { name: 'JavaScript', icon: Terminal, level: 86, color: 'from-yellow-300 to-amber-500' },
]

const SOFT_SKILLS = [
  { name: 'Problem Solving', level: 92, icon: Brain },
  { name: 'Content Writing', level: 85, icon: FileText },
  { name: 'Time Management', level: 88, icon: Zap },
  { name: 'Adaptability', level: 90, icon: Rocket },
]

const PROJECT_IMAGES = [
  'https://plus.unsplash.com/premium_photo-1681487767138-ddf2d67b35c1',
  'https://images.unsplash.com/photo-1666875753105-c63a6f3bdc86',
  'https://images.unsplash.com/photo-1551288049-bebda4e38f71',
  'https://images.unsplash.com/photo-1560472354-b33ff0c44a43',
  'https://images.unsplash.com/photo-1686061594225-3e92c0cd51b0',
]

const PROJECTS = [
  { title: 'Sales Dashboard', desc: 'End-to-end interactive Power BI sales dashboard with real-time KPIs, regional drill-downs and forecasting.', tags: ['Power BI', 'DAX', 'SQL'], img: PROJECT_IMAGES[0] },
  { title: 'Netflix Data Analysis', desc: 'Exploratory data analysis on Netflix titles uncovering trends in genre, ratings, country and release patterns.', tags: ['Python', 'Pandas', 'Tableau'], img: PROJECT_IMAGES[1] },
  { title: 'E-Commerce Sales Analysis', desc: 'Funnel, cohort and RFM analysis on e-commerce data with dashboard for product, customer and revenue insights.', tags: ['SQL', 'Power BI', 'Excel'], img: PROJECT_IMAGES[2] },
  { title: 'HR Analytics Dashboard', desc: 'Attrition prediction & workforce analytics dashboard tracking engagement, performance and demographic insights.', tags: ['Tableau', 'Python', 'Power BI'], img: PROJECT_IMAGES[3] },
  { title: 'ZANXA TECH Business Analytics', desc: 'Multi-page executive analytics dashboard for ZANXA TECH — revenue, ops, marketing & predictive AI insights.', tags: ['Power BI', 'AI', 'SQL'], img: PROJECT_IMAGES[4] },
]

const CERTS = Array.from({ length: 10 }).map((_, i) => ({
  name: [
    'Data Analytics Professional',
    'Power BI Desktop Mastery',
    'SQL for Data Science',
    'Tableau Specialist',
    'Python for Data Analysis',
    'Microsoft Excel Advanced',
    'Business Intelligence Foundations',
    'AI-Assisted Web Development',
    'Statistics with Python',
    'Generative AI Fundamentals',
  ][i],
  org: ['Google', 'Microsoft', 'IBM', 'Tableau', 'DataCamp', 'Microsoft', 'Coursera', 'Meta', 'IBM', 'Google'][i],
  link: '#',
}))

const EXPERIENCE_IMAGES = [
  'https://plus.unsplash.com/premium_photo-1681400745727-c69f8e47f524',
  'https://plus.unsplash.com/premium_photo-1681398842383-25f5613873b1',
  'https://images.unsplash.com/photo-1644088379091-d574269d422f',
  'https://images.unsplash.com/photo-1579548122080-c35fd6820ecb',
  'https://plus.unsplash.com/premium_photo-1681399975135-252eab5fd2db',
]

const EXPERIENCE = [
  { company: 'ZANXA TECH', role: 'Data Analyst Intern', duration: 'Mar 2025 — Present', desc: 'Built executive analytics dashboards in Power BI; automated reporting pipelines; delivered actionable insights to leadership.', img: EXPERIENCE_IMAGES[0] },
  { company: 'Skillvertex', role: 'AI Web Development Intern', duration: 'Dec 2024 — Feb 2025', desc: 'Developed AI-assisted full-stack web apps using Next.js + LLM APIs. Shipped 4 production-ready prototypes.', img: EXPERIENCE_IMAGES[1] },
  { company: 'NIIT Foundation', role: 'Business Intelligence Trainee', duration: 'Aug 2024 — Nov 2024', desc: 'Worked on SQL warehousing and Tableau visualization projects; mentored 15+ peers on BI fundamentals.', img: EXPERIENCE_IMAGES[2] },
  { company: 'Internshala', role: 'Data Visualization Intern', duration: 'Apr 2024 — Jul 2024', desc: 'Created 25+ Tableau dashboards for client datasets; reduced reporting time by 60% via templated layouts.', img: EXPERIENCE_IMAGES[3] },
  { company: 'TechCorp Labs', role: 'Excel Automation Intern', duration: 'Jan 2024 — Mar 2024', desc: 'Automated finance reporting using advanced Excel + VBA; cut manual workload by 12 hours per week.', img: EXPERIENCE_IMAGES[4] },
]

const STATS = [
  { label: 'Projects Completed', value: 20, suffix: '+', icon: Rocket },
  { label: 'Certifications', value: 10, suffix: '+', icon: Award },
  { label: 'Internships', value: 5, suffix: '+', icon: Briefcase },
  { label: 'CGPA', value: 8.04, suffix: '', icon: Trophy, decimals: 2 },
]

/* ---------------- HELPERS ---------------- */
function Typewriter({ text, className = '', speed = 70, startDelay = 0 }) {
  const [out, setOut] = useState('')
  useEffect(() => {
    let i = 0
    let to
    const start = setTimeout(() => {
      const tick = () => {
        setOut(text.slice(0, i + 1))
        i++
        if (i < text.length) to = setTimeout(tick, speed)
      }
      tick()
    }, startDelay)
    return () => { clearTimeout(start); clearTimeout(to) }
  }, [text, speed, startDelay])
  return (
    <span className={className}>
      {out}
      <span className="inline-block w-[3px] h-[0.9em] align-middle bg-fuchsia-400 ml-1 animate-blink" />
    </span>
  )
}

function Counter({ value, decimals = 0, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!inView) return
    const dur = 1500
    const start = performance.now()
    let raf
    const tick = (t) => {
      const p = Math.min((t - start) / dur, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setN(value * eased)
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, value])
  return <span ref={ref}>{decimals ? n.toFixed(decimals) : Math.round(n)}{suffix}</span>
}

function SectionTitle({ kicker, title, subtitle }) {
  return (
    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.7 }} className="text-center mb-16">
      {kicker && (
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs font-mono uppercase tracking-[0.2em] text-blue-300 mb-5">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
          {kicker}
        </div>
      )}
      <h2 className="font-display text-4xl md:text-6xl font-bold gradient-text text-glow">{title}</h2>
      {subtitle && <p className="mt-4 text-slate-400 max-w-2xl mx-auto">{subtitle}</p>}
    </motion.div>
  )
}

/* ---------------- PARTICLES ---------------- */
function Particles({ count = 60 }) {
  const dots = useMemo(() => Array.from({ length: count }).map((_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3 + 1,
    duration: Math.random() * 20 + 10,
    delay: Math.random() * 5,
    color: Math.random() > 0.5 ? 'bg-blue-400' : 'bg-fuchsia-400',
  })), [count])
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {dots.map(d => (
        <motion.span key={d.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.7, 0], y: [-20, -120] }}
          transition={{ duration: d.duration, delay: d.delay, repeat: Infinity, ease: 'easeInOut' }}
          className={`absolute rounded-full ${d.color} blur-[1px]`}
          style={{ left: `${d.x}%`, top: `${d.y}%`, width: d.size, height: d.size, boxShadow: '0 0 12px currentColor' }}
        />
      ))}
    </div>
  )
}

function CodeRain() {
  const snippets = ['const data = await fetch(api)', 'SELECT * FROM sales', 'df.groupby("region").sum()', 'model.fit(X,y)', 'CREATE INDEX idx_user', '<Dashboard />', 'KPI.aggregate(monthly)', 'import pandas as pd', 'pivot_table(df)', 'CALCULATE([Revenue])']
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-25">
      {snippets.map((s, i) => (
        <motion.div key={i}
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: '110vh', opacity: [0, 1, 1, 0] }}
          transition={{ duration: 14 + i * 1.4, delay: i * 0.8, repeat: Infinity, ease: 'linear' }}
          className="absolute font-mono text-xs text-blue-300/60 whitespace-nowrap"
          style={{ left: `${(i * 11) % 90 + 5}%` }}
        >
          {s}
        </motion.div>
      ))}
    </div>
  )
}

function NeuralNet() {
  const nodes = useMemo(() => Array.from({ length: 18 }).map(() => ({
    x: Math.random() * 100, y: Math.random() * 100,
  })), [])
  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-30" preserveAspectRatio="none" viewBox="0 0 100 100">
      <defs>
        <linearGradient id="ln" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#60a5fa" />
          <stop offset="100%" stopColor="#c084fc" />
        </linearGradient>
      </defs>
      {nodes.map((n, i) => nodes.slice(i + 1).map((m, j) => {
        const d = Math.hypot(n.x - m.x, n.y - m.y)
        if (d > 30) return null
        return <line key={`${i}-${j}`} x1={n.x} y1={n.y} x2={m.x} y2={m.y} stroke="url(#ln)" strokeWidth="0.12" opacity={1 - d / 30} />
      }))}
      {nodes.map((n, i) => (
        <circle key={i} cx={n.x} cy={n.y} r="0.55" fill="#a78bfa">
          <animate attributeName="r" values="0.4;0.9;0.4" dur="3s" repeatCount="indefinite" begin={`${i * 0.2}s`} />
        </circle>
      ))}
    </svg>
  )
}

/* ---------------- CURSOR ---------------- */
function CursorGlow() {
  const [pos, setPos] = useState({ x: -100, y: -100 })
  const [hovering, setHovering] = useState(false)
  useEffect(() => {
    const move = (e) => setPos({ x: e.clientX, y: e.clientY })
    const over = (e) => {
      const t = e.target
      setHovering(!!(t.closest && t.closest('a, button, [role=button], input, textarea')))
    }
    window.addEventListener('mousemove', move)
    window.addEventListener('mouseover', over)
    return () => { window.removeEventListener('mousemove', move); window.removeEventListener('mouseover', over) }
  }, [])
  return (
    <>
      <div className="hidden md:block fixed z-[100] pointer-events-none mix-blend-difference" style={{ left: pos.x, top: pos.y, transform: 'translate(-50%,-50%)' }}>
        <div className={`rounded-full bg-white transition-all duration-150 ${hovering ? 'w-10 h-10 opacity-50' : 'w-3 h-3 opacity-100'}`} />
      </div>
      <div className="hidden md:block fixed z-[99] pointer-events-none" style={{ left: pos.x, top: pos.y, transform: 'translate(-50%,-50%)' }}>
        <div className="w-80 h-80 rounded-full opacity-30" style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.45) 0%, rgba(168,85,247,0.15) 40%, transparent 70%)' }} />
      </div>
    </>
  )
}

/* ---------------- LOADING ---------------- */
function LoadingScreen({ onDone }) {
  useEffect(() => { const t = setTimeout(onDone, 1000); return () => clearTimeout(t) }, [onDone])
  return (
    <motion.div initial={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.1 }} transition={{ duration: 0.6 }} className="fixed inset-0 z-[200] bg-[#05060f] flex items-center justify-center">
      <Particles count={80} />
      <NeuralNet />
      <div className="relative z-10 text-center">
        <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: 'linear' }} className="w-24 h-24 mx-auto rounded-full border-2 border-transparent" style={{ borderTopColor: '#60a5fa', borderRightColor: '#a78bfa' }} />
        <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mt-6 font-display text-2xl gradient-text font-bold">HASTIN MAGIMAI J</motion.h1>
        <p className="mt-2 font-mono text-xs text-blue-300/80">Initializing portfolio...</p>
      </div>
    </motion.div>
  )
}

/* ---------------- NAVBAR ---------------- */
function Navbar({ active, onNav }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <motion.header initial={{ y: -80 }} animate={{ y: 0 }} transition={{ duration: 0.7, ease: 'easeOut' }}
      className={`fixed top-0 inset-x-0 z-50 transition-all ${scrolled ? 'py-3' : 'py-5'}`}>
      <div className="container max-w-7xl">
        <div className={`flex items-center justify-between px-5 md:px-7 py-3 rounded-2xl ${scrolled ? 'glass-strong' : 'glass'}`}>
          <button onClick={() => onNav('home')} className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500 to-fuchsia-500 grid place-items-center font-display font-bold text-white glow-blue">H</div>
            <span className="font-display font-bold tracking-tight hidden sm:block">Hastin<span className="text-blue-400">.</span></span>
          </button>
          <nav className="hidden lg:flex items-center gap-1">
            {NAV.map(n => (
              <button key={n.id} onClick={() => onNav(n.id)}
                className={`relative px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${active === n.id ? 'text-white' : 'text-slate-400 hover:text-white'}`}>
                {active === n.id && <motion.span layoutId="navactive" className="absolute inset-0 rounded-lg bg-gradient-to-r from-blue-500/20 to-fuchsia-500/20 border border-blue-400/30" />}
                <span className="relative">{n.label}</span>
              </button>
            ))}
          </nav>
          <button className="lg:hidden p-2" onClick={() => setOpen(v => !v)} aria-label="Menu">
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
        <AnimatePresence>
          {open && (
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
              className="lg:hidden mt-2 glass-strong rounded-2xl p-4 grid grid-cols-2 gap-2">
              {NAV.map(n => (
                <button key={n.id} onClick={() => { onNav(n.id); setOpen(false) }}
                  className={`px-3 py-2 text-sm font-medium rounded-lg text-left ${active === n.id ? 'bg-blue-500/20 text-white border border-blue-400/30' : 'text-slate-300 hover:bg-white/5'}`}>
                  {n.label}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  )
}

/* ---------------- SCROLL PROGRESS ---------------- */
function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })
  return <motion.div style={{ scaleX }} className="fixed top-0 left-0 right-0 h-[3px] z-[60] origin-left bg-gradient-to-r from-blue-500 via-fuchsia-500 to-purple-500" />
}

/* ---------------- HERO ---------------- */
function Hero({ onNav }) {
  const socials = [
    { icon: Linkedin, href: 'https://www.linkedin.com/in/hastin-magimai-54b274278', label: 'LinkedIn' },
    { icon: Github, href: 'https://github.com/Hastin198', label: 'GitHub' },
    { icon: Mail, href: 'mailto:hastinmagimai@gmail.com', label: 'Gmail' },
    { icon: MessageCircle, href: 'https://wa.me/918870250890', label: 'WhatsApp' },
  ]
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-32 pb-20 noise overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <CodeRain />
      <NeuralNet />
      <Particles count={50} />
      <div className="absolute -top-40 -left-40 w-[40rem] h-[40rem] rounded-full bg-blue-600/20 blur-[120px] animate-float-slow" />
      <div className="absolute -bottom-40 -right-40 w-[40rem] h-[40rem] rounded-full bg-fuchsia-600/20 blur-[120px] animate-float-slower" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[30rem] h-[30rem] rounded-full bg-purple-600/10 blur-[100px]" />

      <div className="container max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-[1fr_auto] gap-12 items-center">
          <div>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-xs font-mono uppercase tracking-[0.2em] text-blue-300 mb-7">
              <span className="relative flex h-2 w-2"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" /><span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" /></span>
              Available for opportunities
            </motion.div>

            <h1 className="font-display font-bold leading-[0.95] tracking-tight">
              <span className="block text-5xl md:text-7xl lg:text-8xl gradient-text text-glow">
                <Typewriter text="HASTIN MAGIMAI J" speed={80} startDelay={400} />
              </span>
              <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.9 }}
                className="block mt-3 text-2xl md:text-4xl text-slate-300 font-light">
                B.Tech • Data Analyst • <span className="gradient-text-blue font-medium">AI Web Developer</span>
              </motion.span>
            </h1>

            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.2, duration: 0.8 }}
              className="mt-7 text-slate-400 text-base md:text-lg leading-relaxed max-w-2xl">
              Passionate Data Analyst and AI-powered Web Developer specializing in <span className="text-blue-300">Business Intelligence</span>, <span className="text-fuchsia-300">Dashboard Development</span>, Data Visualization and <span className="text-purple-300">Vibe Coding</span>. Skilled in transforming raw data into actionable insights using Power BI, Tableau, SQL and Excel while building modern AI-assisted web applications.
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.5 }}
              className="mt-9 flex flex-wrap gap-3">
              <button onClick={() => onNav('projects')}
                className="group relative px-7 py-3.5 rounded-xl bg-gradient-to-r from-blue-500 to-fuchsia-500 font-semibold text-white overflow-hidden glow-blue hover:scale-105 transition-transform">
                <span className="relative z-10 flex items-center gap-2">View Projects <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></span>
                <span className="absolute inset-0 bg-gradient-to-r from-fuchsia-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
              <a href="#" download className="px-7 py-3.5 rounded-xl glass-strong font-semibold border border-blue-400/30 hover:border-blue-400/60 hover:bg-blue-500/10 transition-all flex items-center gap-2">
                <Download className="w-4 h-4" /> Download Resume
              </a>
              <button onClick={() => onNav('contact')} className="px-7 py-3.5 rounded-xl glass font-semibold border border-fuchsia-400/30 hover:border-fuchsia-400/60 hover:bg-fuchsia-500/10 transition-all flex items-center gap-2">
                <Mail className="w-4 h-4" /> Contact Me
              </button>
            </motion.div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.8 }} className="mt-10 flex items-center gap-3">
              {socials.map((s, i) => (
                <motion.a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}
                  whileHover={{ y: -4, scale: 1.1 }}
                  className="w-12 h-12 grid place-items-center rounded-xl glass border border-blue-400/20 hover:border-fuchsia-400/60 hover:glow-purple transition-all">
                  <s.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </motion.div>
          </div>

          <motion.div initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.6, type: 'spring', stiffness: 80 }}
            className="relative mx-auto lg:mx-0">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500 via-fuchsia-500 to-purple-500 blur-2xl opacity-50 animate-pulse-glow" />
            <div className="relative w-72 h-72 md:w-80 md:h-80 rounded-full p-1 bg-gradient-to-br from-blue-500 via-fuchsia-500 to-purple-500 animate-gradient-x">
              <div className="w-full h-full rounded-full overflow-hidden bg-slate-900 grid place-items-center relative">
                <img src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7" alt="Hastin Magimai J" className="w-full h-full object-cover" />
                <div className="absolute inset-0 rounded-full ring-1 ring-white/10" />
              </div>
            </div>
            {[Database, BarChart3, Code2, Cpu].map((Icon, i) => (
              <motion.div key={i}
                animate={{ rotate: 360 }}
                transition={{ duration: 20 + i * 4, repeat: Infinity, ease: 'linear' }}
                className="absolute top-1/2 left-1/2 w-0 h-0">
                <div style={{ transform: `translate(-50%,-50%) rotate(${i * 90}deg) translateX(180px)` }} className="absolute">
                  <div className="w-12 h-12 rounded-xl glass-strong grid place-items-center border border-blue-400/30">
                    <Icon className="w-5 h-5 text-blue-300" />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.2 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500">
          <span className="text-xs font-mono uppercase tracking-widest">Scroll</span>
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
            <ChevronDown className="w-5 h-5" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

/* ---------------- EDUCATION ---------------- */
function Education() {
  const items = [
    { school: 'DMI College of Engineering', deg: 'B.Tech', status: 'Pursuing Final Year', metric: 'CGPA 8.04', icon: GraduationCap, side: 'right' },
    { school: 'Sri Lakshmi Vidhyalaya', deg: 'Class XII', status: 'Higher Secondary', metric: '87%', icon: GraduationCap, side: 'left' },
  ]
  return (
    <section id="education" className="relative py-28">
      <div className="container max-w-6xl">
        <SectionTitle kicker="My Journey" title="Education" subtitle="Building a strong foundation in engineering and analytics." />
        <div className="relative">
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-blue-500/60 to-transparent" />
          <div className="space-y-12">
            {items.map((it, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: it.side === 'left' ? -60 : 60 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.7 }}
                className={`grid md:grid-cols-2 gap-6 items-center ${it.side === 'left' ? '' : 'md:[&>*:first-child]:order-2'}`}>
                <div className={`${it.side === 'left' ? 'md:text-right md:pr-12' : 'md:pl-12'}`}>
                  <div className="glass-strong rounded-2xl p-7 hover:border-blue-400/50 transition-all relative group">
                    <div className="absolute -top-3 -right-3 w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-fuchsia-500 grid place-items-center glow-blue">
                      <it.icon className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="font-display text-2xl font-bold">{it.school}</h3>
                    <p className="text-blue-300 font-mono text-sm mt-1">{it.deg}</p>
                    <p className="text-slate-400 mt-2">{it.status}</p>
                    <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-blue-500/10 border border-blue-400/30">
                      <Trophy className="w-4 h-4 text-yellow-400" />
                      <span className="font-mono font-bold text-blue-200">{it.metric}</span>
                    </div>
                  </div>
                </div>
                <div className="hidden md:flex justify-center">
                  <motion.div whileInView={{ scale: [0, 1.2, 1] }} viewport={{ once: true }} transition={{ duration: 0.8 }}
                    className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-fuchsia-500 ring-4 ring-blue-500/20 glow-blue" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- SKILLS ---------------- */
function Skills() {
  return (
    <section id="skills" className="relative py-28">
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="container max-w-7xl relative">
        <SectionTitle kicker="Capabilities" title="Skills & Stack" subtitle="Tools and technologies I use to turn data into impact." />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-5">
          {TECH_SKILLS.map((s, i) => (
            <motion.div key={s.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-50px' }} transition={{ duration: 0.5, delay: i * 0.05 }}
              whileHover={{ y: -6 }}
              className="group relative glass rounded-2xl p-5 overflow-hidden hover:border-fuchsia-400/40 transition-all">
              <div className={`absolute -top-16 -right-16 w-40 h-40 rounded-full bg-gradient-to-br ${s.color} opacity-20 group-hover:opacity-40 blur-2xl transition-opacity`} />
              <div className="relative flex items-center gap-3 mb-4">
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${s.color} grid place-items-center`}>
                  <s.icon className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1">
                  <h4 className="font-display font-semibold">{s.name}</h4>
                  <p className="font-mono text-xs text-slate-400">{s.level}% Proficiency</p>
                </div>
              </div>
              <div className="relative h-2 rounded-full bg-slate-800 overflow-hidden">
                <motion.div initial={{ width: 0 }} whileInView={{ width: `${s.level}%` }} viewport={{ once: true }} transition={{ duration: 1.2, delay: 0.2 }}
                  className={`h-full bg-gradient-to-r ${s.color} relative`}>
                  <div className="absolute inset-0 bg-white/30 animate-pulse" />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        <h3 className="font-display text-2xl font-bold mt-20 mb-8 text-center gradient-text-blue">Soft Skills</h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {SOFT_SKILLS.map((s, i) => {
            const circumference = 2 * Math.PI * 42
            return (
              <motion.div key={s.name} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }}
                className="glass rounded-2xl p-6 text-center hover:border-fuchsia-400/40 transition-all">
                <div className="relative w-28 h-28 mx-auto">
                  <svg className="w-full h-full -rotate-90">
                    <circle cx="56" cy="56" r="42" stroke="rgba(99,102,241,0.15)" strokeWidth="8" fill="none" />
                    <motion.circle cx="56" cy="56" r="42" stroke="url(#sg)" strokeWidth="8" strokeLinecap="round" fill="none"
                      initial={{ strokeDasharray: circumference, strokeDashoffset: circumference }}
                      whileInView={{ strokeDashoffset: circumference - (circumference * s.level) / 100 }}
                      viewport={{ once: true }} transition={{ duration: 1.4, ease: 'easeOut' }} />
                    <defs>
                      <linearGradient id="sg" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#60a5fa" />
                        <stop offset="100%" stopColor="#e879f9" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 grid place-items-center">
                    <s.icon className="w-7 h-7 text-blue-300" />
                  </div>
                </div>
                <h4 className="font-display font-semibold mt-4">{s.name}</h4>
                <p className="font-mono text-xs text-slate-400 mt-1">{s.level}%</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ---------------- PROJECTS ---------------- */
function ProjectCard({ p, i }) {
  const ref = useRef(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    setTilt({ x: y * -10, y: x * 10 })
  }
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-50px' }} transition={{ duration: 0.6, delay: i * 0.05 }}
      onMouseMove={onMove} onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      style={{ transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
      className="group relative glass-strong rounded-2xl overflow-hidden hover:border-fuchsia-400/50 transition-all tilt-card">
      <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-blue-500/40 via-transparent to-fuchsia-500/40 opacity-0 group-hover:opacity-100 transition-opacity blur-xl" />
      <div className="relative aspect-[16/10] overflow-hidden">
        <img src={p.img} alt={p.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#05060f] via-[#05060f]/40 to-transparent" />
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {p.tags.map(t => <span key={t} className="px-2 py-1 rounded-md text-[10px] font-mono uppercase tracking-wider bg-black/50 backdrop-blur border border-white/10 text-blue-200">{t}</span>)}
        </div>
      </div>
      <div className="relative p-6">
        <h3 className="font-display text-xl font-bold group-hover:gradient-text transition-all">{p.title}</h3>
        <p className="mt-2 text-sm text-slate-400 leading-relaxed line-clamp-3">{p.desc}</p>
        <div className="mt-5 flex gap-3">
          <a href="#" target="_blank" rel="noreferrer" className="flex-1 px-4 py-2.5 rounded-lg bg-gradient-to-r from-blue-500 to-fuchsia-500 text-white text-sm font-semibold flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform">
            <ExternalLink className="w-4 h-4" /> Live
          </a>
          <a href="https://github.com/Hastin198" target="_blank" rel="noreferrer" className="flex-1 px-4 py-2.5 rounded-lg glass border border-blue-400/30 hover:border-blue-400/60 text-sm font-semibold flex items-center justify-center gap-2 transition-all">
            <Github className="w-4 h-4" /> Source
          </a>
        </div>
      </div>
    </motion.div>
  )
}
function Projects() {
  return (
    <section id="projects" className="relative py-28">
      <div className="absolute top-1/2 left-0 w-[30rem] h-[30rem] rounded-full bg-blue-600/10 blur-[120px]" />
      <div className="container max-w-7xl relative">
        <SectionTitle kicker="Selected Work" title="Projects" subtitle="Production-grade dashboards & AI-powered web apps." />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((p, i) => <ProjectCard p={p} i={i} key={p.title} />)}
        </div>
      </div>
    </section>
  )
}

/* ---------------- CERTIFICATIONS ---------------- */
function Certifications() {
  return (
    <section id="certifications" className="relative py-28">
      <div className="container max-w-7xl">
        <SectionTitle kicker="Achievements" title="Certifications" subtitle="Continuous learning across data, BI and AI." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {CERTS.map((c, i) => (
            <motion.a key={i} href={c.link} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-30px' }} transition={{ duration: 0.5, delay: i * 0.04 }}
              whileHover={{ y: -6, rotate: -0.5 }}
              className="group relative glass rounded-2xl p-5 overflow-hidden hover:border-fuchsia-400/40 transition-all block">
              <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-gradient-to-br from-blue-500/30 to-fuchsia-500/30 blur-2xl group-hover:opacity-100 opacity-50 transition-opacity" />
              <div className="relative">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-fuchsia-500 grid place-items-center glow-purple">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-display font-semibold mt-4 leading-tight">{c.name}</h4>
                <p className="font-mono text-xs text-blue-300 mt-1">{c.org}</p>
                <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-fuchsia-300 group-hover:gap-2 transition-all">
                  View Certificate <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------- EXPERIENCE ---------------- */
function Experience() {
  return (
    <section id="experience" className="relative py-28">
      <div className="container max-w-6xl">
        <SectionTitle kicker="Hands-on" title="Internship & Experience" subtitle="Real-world impact across analytics, BI and AI development." />
        <div className="relative">
          <div className="absolute left-6 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-fuchsia-500/60 to-transparent" />
          <div className="space-y-10">
            {EXPERIENCE.map((e, i) => {
              const left = i % 2 === 0
              return (
                <motion.div key={i} initial={{ opacity: 0, x: left ? -50 : 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-50px' }} transition={{ duration: 0.7 }}
                  className="relative grid md:grid-cols-2 gap-6 items-center">
                  <div className={`${left ? 'md:pr-14 md:text-right md:order-1' : 'md:pl-14 md:order-2'}`}>
                    <div className="glass-strong rounded-2xl overflow-hidden group hover:border-fuchsia-400/40 transition-all">
                      <div className="relative h-32 overflow-hidden">
                        <img src={e.img} alt={e.company} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
                      </div>
                      <div className="p-6">
                        <div className="flex items-center gap-2 text-xs font-mono text-blue-300"><Briefcase className="w-3.5 h-3.5" /> {e.duration}</div>
                        <h3 className="font-display text-xl font-bold mt-2">{e.company}</h3>
                        <p className="text-fuchsia-300 font-semibold text-sm">{e.role}</p>
                        <p className="text-slate-400 text-sm mt-2 leading-relaxed">{e.desc}</p>
                      </div>
                    </div>
                  </div>
                  <div className={`absolute left-6 md:left-1/2 md:-translate-x-1/2 ${left ? 'md:order-2' : 'md:order-1'}`}>
                    <motion.div whileInView={{ scale: [0, 1.3, 1] }} viewport={{ once: true }} transition={{ duration: 0.7 }}
                      className="w-5 h-5 rounded-full bg-gradient-to-br from-fuchsia-500 to-purple-500 ring-4 ring-fuchsia-500/20 glow-purple" />
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- STATS ---------------- */
function Stats() {
  return (
    <section className="relative py-20">
      <div className="container max-w-7xl">
        <div className="glass-strong rounded-3xl p-8 md:p-12 relative overflow-hidden">
          <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-blue-500/20 blur-3xl" />
          <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-fuchsia-500/20 blur-3xl" />
          <div className="relative grid grid-cols-2 lg:grid-cols-4 gap-8">
            {STATS.map((s, i) => (
              <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center">
                <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br from-blue-500 to-fuchsia-500 grid place-items-center mb-4 glow-blue">
                  <s.icon className="w-6 h-6 text-white" />
                </div>
                <div className="font-display text-4xl md:text-5xl font-bold gradient-text">
                  <Counter value={s.value} decimals={s.decimals || 0} suffix={s.suffix} />
                </div>
                <p className="mt-2 text-sm text-slate-400 font-mono uppercase tracking-wider">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------------- RESUME ---------------- */
function Resume() {
  return (
    <section id="resume" className="relative py-28">
      <div className="container max-w-5xl">
        <SectionTitle kicker="Document" title="Resume" subtitle="Get the full breakdown of my experience and skills." />
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
          className="glass-strong rounded-3xl p-8 md:p-10 grid md:grid-cols-[1.1fr_1fr] gap-8 items-center relative overflow-hidden">
          <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-fuchsia-500/20 blur-3xl" />
          <div className="relative aspect-[8.5/11] rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 border border-blue-400/30 overflow-hidden p-6 shadow-2xl">
            <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-blue-500 via-fuchsia-500 to-purple-500" />
            <div className="font-display">
              <h3 className="text-2xl font-bold gradient-text">Hastin Magimai J</h3>
              <p className="text-xs font-mono text-blue-300 mt-1">Data Analyst • AI Web Developer</p>
            </div>
            <div className="mt-5 space-y-2.5">
              {[
                ['Education', 'B.Tech — DMI College • CGPA 8.04'],
                ['Skills', 'Power BI, Tableau, SQL, Python, Excel'],
                ['Projects', '20+ delivered'],
                ['Internships', '5 completed'],
                ['Certifications', '10+ earned'],
              ].map((row, i) => (
                <div key={i} className="flex justify-between text-xs border-b border-white/5 pb-1.5">
                  <span className="font-mono text-blue-300">{row[0]}</span>
                  <span className="text-slate-300 text-right">{row[1]}</span>
                </div>
              ))}
            </div>
            <div className="absolute bottom-6 left-6 right-6 grid grid-cols-3 gap-1.5">
              {Array.from({ length: 9 }).map((_, i) => <div key={i} className="h-1 rounded bg-gradient-to-r from-blue-500/40 to-fuchsia-500/40" />)}
            </div>
          </div>
          <div className="relative">
            <h3 className="font-display text-3xl font-bold gradient-text-blue">Want the full story?</h3>
            <p className="mt-3 text-slate-400 leading-relaxed">Download my latest resume to see every project, certification and internship in detail — formatted for recruiters and hiring managers.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#" target="_blank" rel="noreferrer" className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-fuchsia-500 font-semibold flex items-center gap-2 hover:scale-105 transition-transform glow-blue">
                <FileText className="w-4 h-4" /> View Resume
              </a>
              <a href="#" download className="px-6 py-3 rounded-xl glass border border-blue-400/40 hover:border-fuchsia-400/60 font-semibold flex items-center gap-2 transition-all">
                <Download className="w-4 h-4" /> Download PDF
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

/* ---------------- CONTACT ---------------- */
function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('')
  const submit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) })
      setStatus('sent'); setForm({ name: '', email: '', message: '' })
    } catch { setStatus('error') }
  }
  const items = [
    { icon: Mail, label: 'Email', value: 'hastinmagimai@gmail.com', href: 'mailto:hastinmagimai@gmail.com' },
    { icon: Phone, label: 'WhatsApp', value: '+91 88702 50890', href: 'https://wa.me/918870250890' },
    { icon: Linkedin, label: 'LinkedIn', value: 'hastin-magimai', href: 'https://www.linkedin.com/in/hastin-magimai-54b274278' },
    { icon: Github, label: 'GitHub', value: 'Hastin198', href: 'https://github.com/Hastin198' },
  ]
  return (
    <section id="contact" className="relative py-28">
      <div className="container max-w-6xl">
        <SectionTitle kicker="Get in touch" title="Let's Build Something" subtitle="Open to opportunities, collaborations and conversations." />
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="space-y-4">
            {items.map((it) => (
              <motion.a key={it.label} href={it.href} target="_blank" rel="noreferrer"
                initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
                whileHover={{ x: 6 }}
                className="group flex items-center gap-4 glass rounded-2xl p-5 hover:border-fuchsia-400/50 transition-all">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-fuchsia-500 grid place-items-center group-hover:scale-110 transition-transform">
                  <it.icon className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-mono text-xs uppercase tracking-wider text-blue-300">{it.label}</p>
                  <p className="font-semibold truncate">{it.value}</p>
                </div>
                <ArrowRight className="w-5 h-5 text-slate-500 group-hover:text-fuchsia-300 group-hover:translate-x-1 transition-all" />
              </motion.a>
            ))}
          </div>
          <motion.form onSubmit={submit} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="glass-strong rounded-2xl p-7 space-y-4">
            <h3 className="font-display text-2xl font-bold gradient-text-blue">Send a message</h3>
            <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Your name"
              className="w-full bg-slate-900/60 border border-blue-400/20 focus:border-fuchsia-400/60 rounded-xl px-4 py-3 outline-none transition-colors" />
            <input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="Your email"
              className="w-full bg-slate-900/60 border border-blue-400/20 focus:border-fuchsia-400/60 rounded-xl px-4 py-3 outline-none transition-colors" />
            <textarea required rows={5} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Tell me about your project or idea..."
              className="w-full bg-slate-900/60 border border-blue-400/20 focus:border-fuchsia-400/60 rounded-xl px-4 py-3 outline-none transition-colors resize-none" />
            <button disabled={status === 'sending'} className="w-full px-6 py-3.5 rounded-xl bg-gradient-to-r from-blue-500 to-fuchsia-500 font-semibold flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform glow-blue disabled:opacity-60">
              {status === 'sending' ? 'Sending...' : status === 'sent' ? 'Message sent ✓' : <>Send Message <Send className="w-4 h-4" /></>}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}

/* ---------------- FOOTER ---------------- */
function Footer() {
  return (
    <footer className="relative pt-16 pb-10 border-t border-blue-400/10">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-500/60 to-transparent" />
      <div className="container max-w-6xl text-center">
        <div className="inline-flex items-center gap-2 mb-4">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-fuchsia-500 grid place-items-center font-display font-bold glow-blue">H</div>
          <span className="font-display text-xl font-bold">Hastin<span className="text-blue-400">.</span></span>
        </div>
        <p className="font-display text-lg">Designed & Developed by <span className="gradient-text font-bold">Hastin Magimai J</span></p>
        <p className="font-mono text-sm text-blue-300 mt-1">Data Analyst | AI Web Developer</p>
        <div className="flex justify-center gap-3 mt-6">
          {[
            { icon: Linkedin, href: 'https://www.linkedin.com/in/hastin-magimai-54b274278' },
            { icon: Github, href: 'https://github.com/Hastin198' },
            { icon: Mail, href: 'mailto:hastinmagimai@gmail.com' },
            { icon: MessageCircle, href: 'https://wa.me/918870250890' },
          ].map((s, i) => (
            <a key={i} href={s.href} target="_blank" rel="noreferrer" className="w-10 h-10 grid place-items-center rounded-xl glass border border-blue-400/20 hover:border-fuchsia-400/60 hover:glow-purple transition-all">
              <s.icon className="w-4 h-4" />
            </a>
          ))}
        </div>
        <p className="mt-8 text-xs font-mono text-slate-500">Copyright © 2026 Hastin Magimai J — All rights reserved.</p>
      </div>
    </footer>
  )
}

/* ---------------- APP ---------------- */
function App() {
  const [loading, setLoading] = useState(true)
  const [active, setActive] = useState('home')

  const onNav = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  useEffect(() => {
    if (loading) return
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(en => { if (en.isIntersecting) setActive(en.target.id) })
    }, { rootMargin: '-40% 0px -55% 0px', threshold: 0 })
    NAV.forEach(n => { const el = document.getElementById(n.id); if (el) obs.observe(el) })
    return () => obs.disconnect()
  }, [loading])

  return (
    <main className="relative min-h-screen text-white">
      <CursorGlow />
      <ScrollProgress />
      <AnimatePresence>{loading && <LoadingScreen onDone={() => setLoading(false)} />}</AnimatePresence>
      <Navbar active={active} onNav={onNav} />
      <Hero onNav={onNav} />
      <Stats />
      <Education />
      <Skills />
      <Projects />
      <Certifications />
      <Experience />
      <Resume />
      <Contact />
      <Footer />
    </main>
  )
}

export default App
