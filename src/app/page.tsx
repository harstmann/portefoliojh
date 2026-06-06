'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import {
  Code2,
  Brain,
  MessageSquare,
  FolderKanban,
  Mail,
  Github,
  MapPin,
  Phone,
  ChevronDown,
  ExternalLink,
  GraduationCap,
  Briefcase,
  Monitor,
  Server,
  Database,
  Cpu,
  Globe,
  BookOpen,
  Languages,
  Send,
  ArrowUp,
  Menu,
  X,
  Sparkles,
  CheckCircle2,
  Clock,
  Zap,
  Users,
  LayoutDashboard,
  ShoppingCart,
  Package,
  MessageCircle,
  Building2,
  Star,
  Download,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Progress } from '@/components/ui/progress'

/* ================================================================
   TYPES
   ================================================================ */

interface NavLink {
  label: string
  href: string
}

interface ServiceItem {
  icon: React.ReactNode
  title: string
  description: string
  features: string[]
}

interface SkillCategory {
  icon: React.ReactNode
  title: string
  color: string
  skills: { name: string; level: number }[]
  tags: string[]
}

interface ProjectItem {
  title: string
  category: string
  description: string
  image: string
  tags: string[]
  link?: string
}

interface ExperienceItem {
  title: string
  company: string
  period: string
  descriptions: string[]
  icon: React.ReactNode
}

interface EducationItem {
  degree: string
  institution: string
  period: string
  icon: React.ReactNode
}

/* ================================================================
   DATA
   ================================================================ */

const navLinks: NavLink[] = [
  { label: 'Accueil', href: '#hero' },
  { label: 'Services', href: '#services' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Projets', href: '#projets' },
  { label: 'Parcours', href: '#parcours' },
  { label: 'Contact', href: '#contact' },
]

const services: ServiceItem[] = [
  {
    icon: <Code2 className="h-8 w-8" />,
    title: 'Développement Web',
    description:
      'Création de sites web modernes et performants avec les dernières technologies frontend et backend.',
    features: [
      'Applications React/Next.js',
      'Sites vitrines sur mesure',
      'APIs RESTful & GraphQL',
      'Optimisation SEO',
    ],
  },
  {
    icon: <Brain className="h-8 w-8" />,
    title: 'Intégration IA',
    description:
      'Intégration de solutions d\'intelligence artificielle pour automatiser et améliorer vos processus.',
    features: [
      'Systèmes RAG',
      'Chatbots intelligents',
      'Traitement du langage',
      'Automatisation',
    ],
  },
  {
    icon: <MessageSquare className="h-8 w-8" />,
    title: 'Consulting Tech',
    description:
      'Conseil et accompagnement dans le choix et la mise en place de solutions technologiques adaptées.',
    features: [
      'Audit technique',
      'Architecture logicielle',
      'Choix technologiques',
      'Formation équipes',
    ],
  },
  {
    icon: <FolderKanban className="h-8 w-8" />,
    title: 'Gestion de Projet',
    description:
      'Pilotage de projets de développement de la conception au déploiement, avec des méthodes éprouvées.',
    features: [
      'Méthodologie 2TUP',
      'Suivi Merise',
      'Modélisation UML',
      'Livraison dans les délais',
    ],
  },
]

const skillCategories: SkillCategory[] = [
  {
    icon: <Monitor className="h-6 w-6" />,
    title: 'Frontend',
    color: 'from-cyan-500 to-cyan-400',
    skills: [
      { name: 'React.js', level: 90 },
      { name: 'Next.js', level: 85 },
      { name: 'Vue.js', level: 75 },
      { name: 'JavaScript', level: 90 },
      { name: 'Tailwind CSS', level: 95 },
    ],
    tags: ['HTML', 'CSS', 'Bootstrap', 'TypeScript'],
  },
  {
    icon: <Server className="h-6 w-6" />,
    title: 'Backend',
    color: 'from-violet-500 to-violet-400',
    skills: [
      { name: 'Node.js / Express', level: 88 },
      { name: 'Django', level: 78 },
      { name: 'PHP', level: 75 },
      { name: 'Python', level: 82 },
    ],
    tags: ['REST API', 'GraphQL', 'WebSocket', 'Auth'],
  },
  {
    icon: <Database className="h-6 w-6" />,
    title: 'Base de données',
    color: 'from-emerald-500 to-emerald-400',
    skills: [
      { name: 'MySQL', level: 85 },
      { name: 'PostgreSQL', level: 80 },
    ],
    tags: ['Prisma', 'ORM', 'Migrations'],
  },
  {
    icon: <Cpu className="h-6 w-6" />,
    title: 'Mobile & IA',
    color: 'from-amber-500 to-amber-400',
    skills: [
      { name: 'React Native', level: 75 },
      { name: 'Flutter', level: 70 },
      { name: 'Java', level: 72 },
      { name: 'RAG / LLM', level: 80 },
    ],
    tags: ['Android', 'iOS', 'Chatbots', 'NLP'],
  },
]

const languages = [
  { name: 'Malgache', level: 100, label: 'Natif' },
  { name: 'Français', level: 90, label: 'Courant' },
  { name: 'Anglais', level: 75, label: 'Intermédiaire' },
]

const methodologies = [
  { name: '2TUP', icon: <LayoutDashboard className="h-5 w-5" /> },
  { name: 'Merise', icon: <Database className="h-5 w-5" /> },
  { name: 'UML', icon: <BookOpen className="h-5 w-5" /> },
]

const projects: ProjectItem[] = [
  {
    title: 'Fretunia',
    category: 'web',
    description:
      'Plateforme de gestion de colis entre la Chine et Madagascar, optimisant la logistique et le suivi des expéditions en temps réel.',
    image: '/project-fretunia.png',
    tags: ['Next.js', 'Node.js', 'PostgreSQL', 'React'],
    link: 'https://fretunia.com',
  },
  {
    title: 'Sites Vitrines',
    category: 'web',
    description:
      'Plus de 20 sites vitrines professionnels développés pour divers clients, améliorant leur visibilité en ligne et leur image de marque.',
    image: '/project-sites.png',
    tags: ['React', 'Next.js', 'Tailwind', 'PHP'],
  },
  {
    title: 'Système RAG',
    category: 'ia',
    description:
      'Système RAG pour les conversations et la messagerie, augmentant l\'efficacité des échanges et l\'automatisation du support.',
    image: '/project-rag.png',
    tags: ['Python', 'LLM', 'RAG', 'NLP'],
  },
  {
    title: 'E-commerce Super Music',
    category: 'web',
    description:
      'Site e-commerce pour la vente de matériel informatique, facilitant les ventes en ligne avec un système de paiement intégré.',
    image: '/project-ecommerce.png',
    tags: ['React', 'Node.js', 'MySQL', 'Stripe'],
  },
  {
    title: 'Gestion Cache Points',
    category: 'web',
    description:
      'Site de gestion de cache points développé pour Impexy, permettant le suivi et la gestion efficace des points de collecte.',
    image: '/project-impexy.png',
    tags: ['Vue.js', 'Express', 'PostgreSQL'],
  },
]

const experiences: ExperienceItem[] = [
  {
    title: 'Développeur FullStack',
    company: 'TechZone IT Solutions',
    period: '2025 - Présent',
    descriptions: [
      'Développé plus de 20 sites web, y compris fretunia.com, améliorant ainsi la visibilité en ligne',
      'Créé une plateforme de gestion de colis entre la Chine et Madagascar, optimisant la logistique',
      'Mis en place un système RAG pour les conversations et la messagerie, augmentant l\'efficacité',
      'Développements de Plus de 20 sites Vitrines',
    ],
    icon: <Briefcase className="h-5 w-5" />,
  },
  {
    title: 'Stagiaire Développeur',
    company: 'Super Music Fianarantsoa',
    period: '2024 (3 mois)',
    descriptions: [
      'Développé un site e-commerce pour la vente de matériel informatique, facilitant les ventes en ligne',
      'Collaboré avec l\'équipe sur des projets pour améliorer l\'expérience utilisateur et l\'interface',
    ],
    icon: <ShoppingCart className="h-5 w-5" />,
  },
  {
    title: 'Stagiaire Développeur',
    company: 'Impexy Toamasina',
    period: '2024 (3 mois)',
    descriptions: [
      'Développé un site pour la gestion de cache points',
    ],
    icon: <Building2 className="h-5 w-5" />,
  },
]

const education: EducationItem[] = [
  {
    degree: 'M2 en Informatique, Informatique Générale',
    institution: 'ENI (École Nationale d\'Informatique)',
    period: '2026',
    icon: <GraduationCap className="h-5 w-5" />,
  },
  {
    degree: 'Licence en Informatique, Informatique Générale',
    institution: 'ENI',
    period: '2024',
    icon: <GraduationCap className="h-5 w-5" />,
  },
  {
    degree: 'EA2I : Électronique Applications et Informatique Industriel',
    institution: 'Faculté de Science Fianarantsoa',
    period: '2019 - 2021',
    icon: <BookOpen className="h-5 w-5" />,
  },
  {
    degree: 'Baccalauréat Série D',
    institution: 'Lycée Privée Les Semeurs',
    period: '2018',
    icon: <Star className="h-5 w-5" />,
  },
]

const roleTitles = [
  'Développeur Full Stack',
  'Développeur React.js',
  'Développeur Next.js',
  'Développeur Node.js',
  'Développeur Django',
]

const techStack = [
  'React', 'Next.js', 'Vue.js', 'Node.js', 'Express', 'Django',
  'Python', 'JavaScript', 'PHP', 'TypeScript', 'MySQL', 'PostgreSQL',
]

const stats = [
  { value: '20+', label: 'Projets', icon: <FolderKanban className="h-5 w-5" /> },
  { value: '2+', label: 'Ans d\'expérience', icon: <Clock className="h-5 w-5" /> },
  { value: '15+', label: 'Technologies', icon: <Zap className="h-5 w-5" /> },
  { value: '100%', label: 'Satisfaction', icon: <CheckCircle2 className="h-5 w-5" /> },
]

/* ================================================================
   ANIMATION VARIANTS
   ================================================================ */

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: 'easeOut' },
  }),
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
}

/* ================================================================
   COMPONENTS
   ================================================================ */

function SectionHeader({ title, subtitle }: { title: string; subtitle: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={fadeInUp}
      className="text-center mb-12 md:mb-16"
    >
      <p className="font-mono text-sm text-cyan-400 mb-2 tracking-wider uppercase">
        {subtitle}
      </p>
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold gradient-text">
        {title}
      </h2>
      <div className="mt-4 mx-auto w-20 h-1 rounded-full bg-gradient-to-r from-cyan-500 to-violet-500" />
    </motion.div>
  )
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (href: string) => {
    setMobileOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'nav-blur bg-background/80 border-b border-white/5 shadow-lg shadow-black/20'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault()
              handleNavClick('#hero')
            }}
            className="font-bold text-xl gradient-text font-mono"
          >
            JH
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault()
                  handleNavClick(link.href)
                }}
                className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-md hover:bg-white/5 font-mono"
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://github.com/harstmann"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 p-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <Github className="h-5 w-5" />
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 text-muted-foreground hover:text-foreground"
            aria-label="Menu"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden nav-blur bg-background/95 border-t border-white/5"
          >
            <div className="px-4 py-3 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault()
                    handleNavClick(link.href)
                  }}
                  className="block px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-md hover:bg-white/5 font-mono"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="https://github.com/harstmann"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <Github className="h-4 w-4" /> GitHub
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}

/* Particle / Matrix background canvas */
function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationId: number
    const particles: { x: number; y: number; vx: number; vy: number; size: number; opacity: number }[] = []

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    // Create particles
    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.4 + 0.1,
      })
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particles.forEach((p, i) => {
        p.x += p.vx
        p.y += p.vy

        if (p.x < 0) p.x = canvas.width
        if (p.x > canvas.width) p.x = 0
        if (p.y < 0) p.y = canvas.height
        if (p.y > canvas.height) p.y = 0

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(6, 182, 212, ${p.opacity})`
        ctx.fill()

        // Draw connections
        particles.forEach((p2, j) => {
          if (i >= j) return
          const dx = p.x - p2.x
          const dy = p.y - p2.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 120) {
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.strokeStyle = `rgba(139, 92, 246, ${0.06 * (1 - dist / 120)})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        })
      })

      animationId = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="particle-canvas"
      aria-hidden="true"
    />
  )
}

/* Typing animation hook */
function useTypingEffect(strings: string[], typingSpeed = 80, deletingSpeed = 40, pauseDuration = 2000) {
  const [displayText, setDisplayText] = useState('')
  const [stringIndex, setStringIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentString = strings[stringIndex]

    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          setDisplayText(currentString.substring(0, displayText.length + 1))
          if (displayText.length === currentString.length) {
            setTimeout(() => setIsDeleting(true), pauseDuration)
          }
        } else {
          setDisplayText(currentString.substring(0, displayText.length - 1))
          if (displayText.length === 0) {
            setIsDeleting(false)
            setStringIndex((prev) => (prev + 1) % strings.length)
          }
        }
      },
      isDeleting ? deletingSpeed : typingSpeed
    )

    return () => clearTimeout(timeout)
  }, [displayText, isDeleting, stringIndex, strings, typingSpeed, deletingSpeed, pauseDuration])

  return displayText
}

/* Hero Section */
function HeroSection() {
  const typedText = useTypingEffect(roleTitles)

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg"
    >
      <ParticleBackground />

      {/* Gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        {/* Availability badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-6"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Disponible pour de nouveaux projets
          </span>
        </motion.div>

        {/* Avatar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="mb-6"
        >
          <div className="inline-block p-1 rounded-full bg-gradient-to-r from-cyan-500 to-violet-500">
            <img
              src="/avatar.png"
              alt="Jocelyn Hermann"
              className="w-24 h-24 rounded-full object-cover border-2 border-background"
            />
          </div>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4"
        >
          <span className="gradient-text">Jocelyn Hermann</span>
        </motion.h1>

        {/* Typing subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-lg sm:text-xl md:text-2xl text-muted-foreground mb-6 h-8"
        >
          <span>{typedText}</span>
          <span className="typing-cursor" />
        </motion.div>

        {/* Location */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="flex items-center justify-center gap-2 text-muted-foreground mb-8 text-sm font-mono"
        >
          <MapPin className="h-4 w-4 text-cyan-400" />
          Andrainjato/Fianarantsoa, Madagascar
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10"
        >
          <Button
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-gradient-to-r from-cyan-500 to-violet-500 hover:from-cyan-600 hover:to-violet-600 text-white font-mono px-6 py-3 h-auto text-base shadow-lg shadow-cyan-500/20"
          >
            <Mail className="mr-2 h-4 w-4" />
            Me Contacter
          </Button>
          <Button
            variant="outline"
            onClick={() => document.querySelector('#projets')?.scrollIntoView({ behavior: 'smooth' })}
            className="border-white/10 text-foreground hover:bg-white/5 font-mono px-6 py-3 h-auto text-base"
          >
            <FolderKanban className="mr-2 h-4 w-4" />
            Voir mes projets
          </Button>
          <a
            href="/CV_JOCELYN_Hermann.pdf"
            download
            className="inline-flex items-center justify-center gap-2 px-6 py-3 h-auto text-base font-mono rounded-md border border-white/10 text-foreground hover:bg-white/5 transition-colors"
          >
            <Download className="h-4 w-4" />
            Télécharger mon CV
          </a>
        </motion.div>

        {/* Tech stack pills */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="flex flex-wrap items-center justify-center gap-2 mb-12 max-w-2xl mx-auto"
        >
          {techStack.map((tech, i) => (
            <motion.span
              key={tech}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9 + i * 0.05 }}
              className="px-3 py-1 text-xs font-mono rounded-full bg-white/5 border border-white/10 text-muted-foreground hover:border-cyan-500/30 hover:text-cyan-400 transition-colors cursor-default"
            >
              {tech}
            </motion.span>
          ))}
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto"
        >
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="glass-card rounded-xl p-4 text-center"
            >
              <div className="flex items-center justify-center text-cyan-400 mb-1">
                {stat.icon}
              </div>
              <div className="text-2xl md:text-3xl font-bold gradient-text font-mono">
                {stat.value}
              </div>
              <div className="text-xs text-muted-foreground font-mono mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <ChevronDown className="h-6 w-6 text-muted-foreground" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

/* Services Section */
function ServicesSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="services" className="py-20 md:py-28 relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader title="Mes Services" subtitle="Ce que je propose" />

        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              variants={fadeInUp}
              custom={i}
              className="glass-card rounded-2xl p-6 group"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-500/10 to-violet-500/10 text-cyan-400 group-hover:from-cyan-500/20 group-hover:to-violet-500/20 transition-colors">
                  {service.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-cyan-400 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {service.description}
                  </p>
                  <ul className="space-y-2">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-2 text-sm text-muted-foreground"
                      >
                        <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

/* Expertise Section */
function ExpertiseSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="expertise" className="py-20 md:py-28 relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500/20 to-transparent" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader title="Mon Expertise" subtitle="Compétences techniques" />

        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12"
        >
          {skillCategories.map((category, i) => (
            <motion.div
              key={category.title}
              variants={fadeInUp}
              custom={i}
              className="glass-card rounded-2xl p-6"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className={`p-2 rounded-lg bg-gradient-to-br ${category.color} text-white`}>
                  {category.icon}
                </div>
                <h3 className="text-lg font-semibold">{category.title}</h3>
              </div>

              {/* Progress bars */}
              <div className="space-y-3 mb-4">
                {category.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm font-mono text-muted-foreground">
                        {skill.name}
                      </span>
                      <span className="text-xs font-mono text-cyan-400">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                        transition={{ duration: 1, delay: 0.2 + i * 0.1, ease: 'easeOut' }}
                        className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-violet-500"
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {category.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 text-xs font-mono rounded-full bg-white/5 border border-white/10 text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Languages & Methodologies */}
        <motion.div
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {/* Languages */}
          <motion.div variants={fadeInUp} className="glass-card rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-5">
              <div className="p-2 rounded-lg bg-gradient-to-br from-rose-500 to-pink-400 text-white">
                <Languages className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold">Langues</h3>
            </div>
            <div className="space-y-3">
              {languages.map((lang) => (
                <div key={lang.name}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-mono text-muted-foreground">
                      {lang.name}
                    </span>
                    <span className="text-xs font-mono text-violet-400">
                      {lang.label}
                    </span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={isInView ? { width: `${lang.level}%` } : { width: 0 }}
                      transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
                      className="h-full rounded-full bg-gradient-to-r from-rose-500 to-pink-400"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Methodologies & Other skills */}
          <motion.div variants={fadeInUp} className="glass-card rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-5">
              <div className="p-2 rounded-lg bg-gradient-to-br from-amber-500 to-orange-400 text-white">
                <BookOpen className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold">Méthodologies & Outils</h3>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-xs font-mono text-muted-foreground mb-2 uppercase tracking-wider">
                  Méthodes de conception
                </p>
                <div className="flex flex-wrap gap-2">
                  {methodologies.map((m) => (
                    <span
                      key={m.name}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-mono rounded-lg bg-white/5 border border-white/10 text-muted-foreground hover:border-amber-500/30 hover:text-amber-400 transition-colors"
                    >
                      {m.icon}
                      {m.name}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-mono text-muted-foreground mb-2 uppercase tracking-wider">
                  Systèmes d&apos;exploitation
                </p>
                <div className="flex flex-wrap gap-2">
                  {['Windows', 'Linux'].map((os) => (
                    <span
                      key={os}
                      className="px-3 py-1.5 text-sm font-mono rounded-lg bg-white/5 border border-white/10 text-muted-foreground"
                    >
                      {os}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-mono text-muted-foreground mb-2 uppercase tracking-wider">
                  Bureautique
                </p>
                <div className="flex flex-wrap gap-2">
                  {['Word', 'Excel', 'PowerPoint'].map((tool) => (
                    <span
                      key={tool}
                      className="px-3 py-1.5 text-sm font-mono rounded-lg bg-white/5 border border-white/10 text-muted-foreground"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

/* Projects Section */
function ProjectsSection() {
  const [filter, setFilter] = useState<'all' | 'web' | 'ia'>('all')
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  const filteredProjects =
    filter === 'all' ? projects : projects.filter((p) => p.category === filter)

  const filters: { key: 'all' | 'web' | 'ia'; label: string }[] = [
    { key: 'all', label: 'Tous' },
    { key: 'web', label: 'Web' },
    { key: 'ia', label: 'IA' },
  ]

  return (
    <section id="projets" className="py-20 md:py-28 relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader title="Mes Projets" subtitle="Réalisations" />

        {/* Filters */}
        <div className="flex items-center justify-center gap-2 mb-10">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`px-4 py-2 text-sm font-mono rounded-lg transition-all ${
                filter === f.key
                  ? 'bg-gradient-to-r from-cyan-500 to-violet-500 text-white shadow-lg shadow-cyan-500/20'
                  : 'bg-white/5 text-muted-foreground hover:bg-white/10 border border-white/10'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, i) => (
              <motion.div
                key={project.title}
                layout
                variants={fadeInUp}
                custom={i}
                className="glass-card rounded-2xl overflow-hidden group"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden bg-gradient-to-br from-cyan-500/5 to-violet-500/5">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none'
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />

                  {/* Category badge */}
                  <span className="absolute top-3 right-3 px-2 py-0.5 text-xs font-mono rounded-full bg-cyan-500/20 text-cyan-400 border border-cyan-500/20">
                    {project.category === 'ia' ? 'IA' : 'Web'}
                  </span>
                </div>

                {/* Content */}
                <div className="p-5">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-semibold group-hover:text-cyan-400 transition-colors">
                      {project.title}
                    </h3>
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-cyan-400 transition-colors"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 text-xs font-mono rounded-full bg-white/5 border border-white/10 text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}

/* Experience & Education Section (Parcours) */
function ParcoursSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="parcours" className="py-20 md:py-28 relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-violet-500/20 to-transparent" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader title="Mon Parcours" subtitle="Expérience & Formation" />

        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Experience */}
          <motion.div
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            variants={staggerContainer}
          >
            <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
              <Briefcase className="h-5 w-5 text-cyan-400" />
              Expérience Professionnelle
            </h3>
            <div className="space-y-6">
              {experiences.map((exp, i) => (
                <motion.div
                  key={exp.company}
                  variants={fadeInUp}
                  custom={i}
                  className="relative pl-10"
                >
                  {/* Timeline */}
                  <div className="timeline-dot" />
                  {i < experiences.length - 1 && <div className="timeline-line" />}

                  <div className="glass-card rounded-xl p-5">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="p-1.5 rounded-md bg-cyan-500/10 text-cyan-400">
                        {exp.icon}
                      </span>
                      <span className="text-xs font-mono text-cyan-400">{exp.period}</span>
                    </div>
                    <h4 className="font-semibold text-lg">{exp.title}</h4>
                    <p className="text-sm text-muted-foreground font-mono mb-3">
                      {exp.company}
                    </p>
                    <ul className="space-y-2">
                      {exp.descriptions.map((desc) => (
                        <li
                          key={desc}
                          className="flex items-start gap-2 text-sm text-muted-foreground"
                        >
                          <Sparkles className="h-3.5 w-3.5 text-violet-400 shrink-0 mt-0.5" />
                          {desc}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Education */}
          <motion.div
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            variants={staggerContainer}
          >
            <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
              <GraduationCap className="h-5 w-5 text-violet-400" />
              Formation
            </h3>
            <div className="space-y-6">
              {education.map((edu, i) => (
                <motion.div
                  key={edu.degree}
                  variants={fadeInUp}
                  custom={i}
                  className="relative pl-10"
                >
                  {/* Timeline */}
                  <div className="timeline-dot" />
                  {i < education.length - 1 && <div className="timeline-line" />}

                  <div className="glass-card rounded-xl p-5">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="p-1.5 rounded-md bg-violet-500/10 text-violet-400">
                        {edu.icon}
                      </span>
                      <span className="text-xs font-mono text-violet-400">{edu.period}</span>
                    </div>
                    <h4 className="font-semibold">{edu.degree}</h4>
                    <p className="text-sm text-muted-foreground font-mono">
                      {edu.institution}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

/* Contact Section */
function ContactSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const [formState, setFormState] = useState({ name: '', email: '', message: '' })
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault()
      setSending(true)
      setErrorMsg('')

      try {
        const response = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formState),
        })

        const data = await response.json()

        if (!response.ok) {
          setErrorMsg(data.error || "Une erreur est survenue")
          setSending(false)
          return
        }

        setSending(false)
        setSent(true)
        setFormState({ name: '', email: '', message: '' })
        setTimeout(() => setSent(false), 5000)
      } catch {
        setErrorMsg("Erreur de connexion au serveur")
        setSending(false)
      }
    },
    [formState]
  )

  return (
    <section id="contact" className="py-20 md:py-28 relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader title="Me Contacter" subtitle="Parlons de votre projet" />

        <motion.div
          ref={ref}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          variants={staggerContainer}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {/* Contact Form */}
          <motion.div variants={fadeInUp} custom={0}>
            <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-6 space-y-4">
              <div>
                <label className="text-sm font-mono text-muted-foreground mb-1.5 block">
                  Nom complet
                </label>
                <Input
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  placeholder="Votre nom"
                  required
                  className="bg-white/5 border-white/10 text-foreground placeholder:text-muted-foreground/50 font-mono"
                />
              </div>
              <div>
                <label className="text-sm font-mono text-muted-foreground mb-1.5 block">
                  Email
                </label>
                <Input
                  type="email"
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  placeholder="votre@email.com"
                  required
                  className="bg-white/5 border-white/10 text-foreground placeholder:text-muted-foreground/50 font-mono"
                />
              </div>
              <div>
                <label className="text-sm font-mono text-muted-foreground mb-1.5 block">
                  Message
                </label>
                <Textarea
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  placeholder="Décrivez votre projet..."
                  required
                  rows={5}
                  className="bg-white/5 border-white/10 text-foreground placeholder:text-muted-foreground/50 font-mono resize-none"
                />
              </div>
              {errorMsg && (
                <p className="text-sm font-mono text-red-400 flex items-center gap-2">
                  <X className="h-4 w-4" /> {errorMsg}
                </p>
              )}
              <Button
                type="submit"
                disabled={sending}
                className="w-full bg-gradient-to-r from-cyan-500 to-violet-500 hover:from-cyan-600 hover:to-violet-600 text-white font-mono py-3 h-auto shadow-lg shadow-cyan-500/20"
              >
                {sending ? (
                  <span className="flex items-center gap-2">
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                      className="inline-block"
                    >
                      <Sparkles className="h-4 w-4" />
                    </motion.span>
                    Envoi en cours...
                  </span>
                ) : sent ? (
                  <span className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4" /> Message envoyé avec succès !
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Send className="h-4 w-4" /> Envoyer le message
                  </span>
                )}
              </Button>
            </form>
          </motion.div>

          {/* Contact Info */}
          <motion.div variants={fadeInUp} custom={1} className="space-y-6">
            <div className="glass-card rounded-2xl p-6">
              <h3 className="text-lg font-semibold mb-4">Informations de contact</h3>
              <div className="space-y-4">
                <a
                  href="mailto:harstmannjh@gmail.com"
                  className="flex items-center gap-3 text-muted-foreground hover:text-cyan-400 transition-colors group"
                >
                  <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 group-hover:bg-cyan-500/20 transition-colors">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-mono text-muted-foreground">Email</p>
                    <p className="text-sm font-mono">harstmannjh@gmail.com</p>
                  </div>
                </a>

                <a
                  href="https://github.com/harstmann"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-muted-foreground hover:text-violet-400 transition-colors group"
                >
                  <div className="p-2 rounded-lg bg-violet-500/10 text-violet-400 group-hover:bg-violet-500/20 transition-colors">
                    <Github className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-mono text-muted-foreground">GitHub</p>
                    <p className="text-sm font-mono">github.com/harstmann</p>
                  </div>
                </a>

                <div className="flex items-center gap-3 text-muted-foreground">
                  <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-mono text-muted-foreground">Adresse</p>
                    <p className="text-sm font-mono">Andrainjato/Fianarantsoa, Madagascar</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick profile card */}
            <div className="glass-card rounded-2xl p-6">
              <h3 className="text-lg font-semibold mb-3">Profil rapide</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Développeur Full Stack passionné avec une solide formation en informatique et une
                expertise dans le développement moderne des technologies frontend et backend.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="px-2 py-1 text-xs font-mono rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  Disponible
                </span>
                <span className="px-2 py-1 text-xs font-mono rounded-full bg-violet-500/10 text-violet-400 border border-violet-500/20">
                  Freelance
                </span>
                <span className="px-2 py-1 text-xs font-mono rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  CDI
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

/* Footer */
function Footer() {
  return (
    <footer className="border-t border-white/5 py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-bold text-lg gradient-text font-mono">JH</span>
            <span className="text-sm text-muted-foreground font-mono">
              © {new Date().getFullYear()} Jocelyn Hermann
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="mailto:harstmannjh@gmail.com"
              className="text-muted-foreground hover:text-cyan-400 transition-colors"
              aria-label="Email"
            >
              <Mail className="h-5 w-5" />
            </a>
            <a
              href="https://github.com/harstmann"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-violet-400 transition-colors"
              aria-label="GitHub"
            >
              <Github className="h-5 w-5" />
            </a>
          </div>
          <p className="text-xs text-muted-foreground font-mono">
            Fait avec passion à Madagascar 🇲🇬
          </p>
        </div>
      </div>
    </footer>
  )
}

/* Scroll to top button */
function ScrollToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 500)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 z-40 p-3 rounded-full bg-gradient-to-r from-cyan-500 to-violet-500 text-white shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 transition-shadow"
          aria-label="Retour en haut"
        >
          <ArrowUp className="h-5 w-5" />
        </motion.button>
      )}
    </AnimatePresence>
  )
}

/* ================================================================
   MAIN PAGE
   ================================================================ */

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ServicesSection />
        <ExpertiseSection />
        <ProjectsSection />
        <ParcoursSection />
        <ContactSection />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  )
}
