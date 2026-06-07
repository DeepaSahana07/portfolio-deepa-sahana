import React, { useState, useEffect, useRef } from 'react'
import { 
  Github, 
  Linkedin, 
  Mail, 
  FileText, 
  ExternalLink, 
  Code2, 
  Award, 
  Cpu, 
  Layers, 
  Database, 
  Terminal, 
  Copy, 
  Check, 
  ChevronRight, 
  Menu, 
  X, 
  Sparkles, 
  BookOpen, 
  TrendingUp, 
  ArrowRight,
  Monitor,
  Workflow
} from 'lucide-react'

// Typing animation hook
const useTypewriter = (words, typingSpeed = 100, deletingSpeed = 50, delayBetweenWords = 1500) => {
  const [wordIndex, setWordIndex] = useState(0)
  const [currentText, setCurrentText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    let timer
    const currentWord = words[wordIndex]

    if (isDeleting) {
      timer = setTimeout(() => {
        setCurrentText(currentWord.substring(0, currentText.length - 1))
      }, deletingSpeed)
    } else {
      timer = setTimeout(() => {
        setCurrentText(currentWord.substring(0, currentText.length + 1))
      }, typingSpeed)
    }

    if (!isDeleting && currentText === currentWord) {
      timer = setTimeout(() => setIsDeleting(true), delayBetweenWords)
    } else if (isDeleting && currentText === '') {
      setIsDeleting(false)
      setWordIndex((prevIndex) => (prevIndex + 1) % words.length)
    }

    return () => clearTimeout(timer)
  }, [currentText, isDeleting, wordIndex, words, typingSpeed, deletingSpeed, delayBetweenWords])

  return currentText
}

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  
  // Ref links for navigation highlights
  const sections = ['home', 'projects', 'coding', 'skills', 'achievements', 'contact']
  
  const typewriterText = useTypewriter([
    "Full-Stack MERN Developer",
    "Edge AI Solutions Specialist",
    "AIML Engineering Student"
  ])

  // Email to copy
  const emailAddress = "deepasahana.g.aiml@gmail.com"

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailAddress)
    setCopiedEmail(true)
    setTimeout(() => setCopiedEmail(false), 2000)
  }

  // Smooth scroll handler
  const handleScrollTo = (id) => {
    setMobileMenuOpen(false)
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  // Monitor scroll to highlight current section
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200
      for (const section of sections) {
        const el = document.getElementById(section)
        if (el) {
          const top = el.offsetTop
          const height = el.offsetHeight
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section)
            break
          }
        }
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Projects list
  const projects = [
    {
      title: "Data-Driven Campus Placement Management & Analytics System",
      description: "A robust full-stack web application automating campus placement workflows. Designed to optimize administration efficiency with secure role-based access control, automated eligibility validation, and live visual application tracking pipelines.",
      tech: ["React.js", "Node.js", "Express.js", "MongoDB Atlas", "Tailwind CSS"],
      type: "Full-Stack Web App",
      github: "https://github.com",
      live: "https://github.com"
    },
    {
      title: "AI-Based Elephant Detection System",
      description: "An innovative real-time Edge AI system utilizing YOLOv8n deployed on a Raspberry Pi for accurate, low-latency live object detection. Integrated with a WebSockets pipeline to trigger instant, critical mobile alert notifications.",
      tech: ["YOLOv8", "Python", "Raspberry Pi", "WebSockets", "Edge AI"],
      type: "Edge AI / IoT",
      github: "https://github.com",
      live: "https://github.com"
    },
    {
      title: "MERN Stack Instagram Clone",
      description: "Developed during an internship at EduCentro. A scalable social media proof-of-concept deployed on AWS EC2. Integrates secure media uploads and storage using AWS S3 buckets with clean token authentication.",
      tech: ["MongoDB", "Express.js", "React.js", "Node.js", "AWS EC2", "AWS S3"],
      type: "Internship Project",
      github: "https://github.com",
      live: "https://github.com"
    },
    {
      title: "CLI Expense Tracker",
      description: "A secure, efficient command-line financial manager executing complete CRUD operations. Employs JDBC prepared statements for SQL injection prevention, featuring clean, category-based transaction tracking.",
      tech: ["Java", "MySQL", "JDBC", "CLI"],
      type: "System utility",
      github: "https://github.com",
      live: "https://github.com"
    }
  ]

  // Competitive Programming stats
  const codingProfiles = [
    {
      platform: "SkillRack",
      milestone: "Solved 1400+ Problems",
      badge: "Rank: 10386",
      details: "15+ Professional Certificates Completed",
      accent: "from-amber-500/20 to-orange-600/10 text-orange-400 border-orange-500/20",
      icon: <Code2 className="w-8 h-8 text-orange-400" />
    },
    {
      platform: "CodeChef",
      milestone: "Solved 450+ Problems",
      badge: "Problem Solver - Silver Badge",
      details: "Consistent active solver under pressure",
      accent: "from-slate-500/20 to-zinc-600/10 text-zinc-300 border-zinc-500/20",
      icon: <Terminal className="w-8 h-8 text-zinc-300" />
    },
    {
      platform: "LeetCode",
      milestone: "Solved 100+ DSA & Math Problems",
      badge: "50+ Days Active Streak",
      details: "Focused on Arrays, Trees, and DP optimization",
      accent: "from-yellow-500/20 to-amber-600/10 text-yellow-400 border-yellow-500/20",
      icon: <Cpu className="w-8 h-8 text-yellow-400" />
    },
    {
      platform: "HackerRank",
      milestone: "Certified in Problem Solving",
      badge: "Multiple 5-Star Badges",
      details: "Certified in Problem Solving, C++, SQL, and C",
      accent: "from-emerald-500/20 to-teal-600/10 text-emerald-400 border-emerald-500/20",
      icon: <Award className="w-8 h-8 text-emerald-400" />
    }
  ]

  // Skills toolkit
  const skillsMatrix = [
    {
      category: "Languages",
      icon: <Terminal className="w-5 h-5 text-emerald-400" />,
      items: ["C", "C++", "Python", "Java", "JavaScript (ES6+)"]
    },
    {
      category: "Web & Frameworks",
      icon: <Layers className="w-5 h-5 text-cyan-400" />,
      items: ["React.js (Vite)", "HTML5", "CSS3", "Express.js", "Node.js", "Tailwind CSS"]
    },
    {
      category: "Databases & Tools",
      icon: <Database className="w-5 h-5 text-emerald-400" />,
      items: ["MongoDB Atlas", "MySQL", "Git & GitHub", "VS Code", "AWS (EC2/S3)", "Raspberry Pi OS"]
    }
  ]

  // Achievements timeline
  const achievements = [
    {
      title: "First Place – Intra College Mini-Expo",
      organization: "B.E. CSE (AIML) Innovation Showcase",
      period: "2026",
      desc: "Awarded top honors for designing and building an Edge AI hardware prototype performing real-time safety critical monitoring.",
      badge: "Winner"
    },
    {
      title: "PayPal Career Academy Product Track Scholar",
      organization: "PayPal Career Academy",
      period: "2025 - 2026",
      desc: "Selected as one of the exclusive scholars undergoing advanced curriculum training in product architecture, system design, and industry leadership paradigms.",
      badge: "Scholar"
    },
    {
      title: "Mind Heist Technical Event – Second Place",
      organization: "PSG iTech",
      period: "2026",
      desc: "Secured runner-up position in a rigorous hackathon format testing complex logical problem solving, data structures, and debug under tight time restrictions.",
      badge: "Runner Up"
    },
    {
      title: "Class Representative & Event Coordinator",
      organization: "College Leadership Council",
      period: "4 Semesters",
      desc: "Elected student leader representing 60+ students, bridging communication with administration, and organizing technical coding events and seminars.",
      badge: "Leadership"
    }
  ]

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-emerald-500/20 selection:text-emerald-400 relative overflow-hidden">
      
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-emerald-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[45vw] h-[45vw] rounded-full bg-cyan-500/5 blur-[150px] pointer-events-none" />
      <div className="absolute top-[40%] right-[10%] w-[35vw] h-[35vw] rounded-full bg-emerald-500/5 blur-[120px] pointer-events-none" />

      {/* STICKY GLASSMORPHIC HEADER */}
      <header className="sticky top-0 z-50 w-full border-b border-slate-900/80 glassmorphic transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleScrollTo('home')}>
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center font-bold text-slate-950 font-mono shadow-lg shadow-emerald-500/20">
              D
            </div>
            <span className="text-xl font-bold tracking-tight text-white font-sans">
              DSG<span className="text-emerald-400">.</span>
            </span>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1">
            {sections.map((sec) => (
              <button
                key={sec}
                onClick={() => handleScrollTo(sec)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:text-emerald-400 capitalize ${
                  activeSection === sec 
                    ? 'text-emerald-400 bg-emerald-500/5 border border-emerald-500/10' 
                    : 'text-slate-400 border border-transparent'
                }`}
              >
                {sec === 'coding' ? 'Coding Profiles' : sec}
              </button>
            ))}
          </nav>

          {/* Resume Download CTA */}
          <div className="hidden md:block">
            <a 
              href="#" 
              onClick={(e) => {
                e.preventDefault();
                alert("Deepa Sahana G. - Resume download placeholder triggers successfully.");
              }}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-mono font-medium rounded-lg text-emerald-400 border border-emerald-500/30 bg-emerald-500/5 hover:bg-emerald-500/10 hover:border-emerald-400 active:scale-95 transition-all duration-300"
            >
              <FileText className="w-3.5 h-3.5" />
              Resume
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900 transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-900 bg-slate-950/95 backdrop-blur-xl px-4 py-6 flex flex-col gap-3 animate-fadeIn">
            {sections.map((sec) => (
              <button
                key={sec}
                onClick={() => handleScrollTo(sec)}
                className={`py-3 px-4 rounded-lg text-left text-base font-medium transition-colors capitalize ${
                  activeSection === sec 
                    ? 'text-emerald-400 bg-emerald-500/5 border-l-2 border-emerald-400' 
                    : 'text-slate-400 hover:text-white hover:bg-slate-900'
                }`}
              >
                {sec === 'coding' ? 'Coding Profiles' : sec}
              </button>
            ))}
            <a 
              href="#" 
              onClick={(e) => {
                e.preventDefault();
                alert("Deepa Sahana G. - Resume download placeholder triggers successfully.");
              }}
              className="mt-2 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg text-emerald-400 border border-emerald-500/30 bg-emerald-500/5 hover:bg-emerald-500/10 font-mono text-sm"
            >
              <FileText className="w-4 h-4" />
              Download Resume
            </a>
          </div>
        )}
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* HERO SECTION */}
        <section id="home" className="min-h-[calc(100vh-4rem)] flex flex-col justify-center py-20 relative">
          <div className="absolute top-[20%] right-[5%] w-72 h-72 rounded-full bg-emerald-500/10 blur-[80px] -z-10 animate-pulse" />
          
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 text-xs font-mono font-medium rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-8 shadow-sm">
              <Sparkles className="w-3.5 h-3.5" />
              Available for Summer Internships 2026
            </span>

            <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white mb-6 leading-tight">
              Hi, I'm <br className="sm:hidden" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400">
                Deepa Sahana G.
              </span>
            </h1>

            {/* Dynamic Typewriter */}
            <div className="h-8 mb-6 flex items-center">
              <span className="text-lg sm:text-xl font-mono text-emerald-400 font-semibold animate-typing-cursor pr-1">
                {typewriterText}
              </span>
            </div>

            <p className="text-base sm:text-lg text-slate-400 mb-10 leading-relaxed font-sans max-w-2xl">
              B.E. Computer Science and Design (AIML) Student specializing in modern, full-stack 
              <span className="text-white font-medium"> MERN Development</span> and scalable, low-latency 
              <span className="text-white font-medium"> Edge AI Solutions</span>. Building technology at the intersection of AI integration and web scaling.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button 
                onClick={() => handleScrollTo('projects')}
                className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-slate-950 font-semibold rounded-lg hover:shadow-lg hover:shadow-emerald-500/15 active:scale-98 transition-all duration-300 cursor-pointer"
              >
                View My Work
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <div className="flex items-center justify-center gap-3">
                <a 
                  href="https://github.com" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="p-3 bg-slate-900 border border-slate-800 hover:border-emerald-500/40 hover:text-emerald-400 rounded-lg transition-all duration-300 hover:-translate-y-1"
                  aria-label="GitHub Profile"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a 
                  href="https://linkedin.com" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="p-3 bg-slate-900 border border-slate-800 hover:border-emerald-500/40 hover:text-emerald-400 rounded-lg transition-all duration-300 hover:-translate-y-1"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <button 
                  onClick={() => handleScrollTo('contact')}
                  className="p-3 bg-slate-900 border border-slate-800 hover:border-emerald-500/40 hover:text-emerald-400 rounded-lg transition-all duration-300 hover:-translate-y-1"
                  aria-label="Contact Section"
                >
                  <Mail className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Micro Scroll Indicator */}
          <div className="absolute bottom-10 left-0 right-0 hidden md:flex justify-center">
            <button 
              onClick={() => handleScrollTo('projects')}
              className="flex flex-col items-center gap-2 text-slate-500 hover:text-emerald-400 transition-colors"
            >
              <span className="text-xs font-mono tracking-widest uppercase">Scroll Down</span>
              <div className="w-6 h-10 border-2 border-slate-700 rounded-full flex items-start justify-center p-1.5">
                <div className="w-1.5 h-3 bg-emerald-400 rounded-full animate-bounce" />
              </div>
            </button>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="py-24 border-t border-slate-900 relative">
          <div className="absolute top-[40%] left-[-10%] w-80 h-80 rounded-full bg-cyan-500/5 blur-[100px] pointer-events-none" />
          
          <div className="mb-16">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-8 h-px bg-emerald-500" />
              <span className="text-emerald-400 font-mono text-sm tracking-wider uppercase font-semibold">Portfolios</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-sans">
              Featured Projects
            </h2>
            <p className="text-slate-400 mt-2 max-w-lg">
              A curated catalog showcasing full-stack system architecture, API services, and hardware edge integrations.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {projects.map((proj, idx) => (
              <div 
                key={idx}
                className="group flex flex-col justify-between glassmorphic-card rounded-xl p-6 md:p-8 hover:-translate-y-1.5 hover:border-emerald-500/20 hover:shadow-xl hover:shadow-emerald-500/5 transition-all duration-300"
              >
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <span className="px-2.5 py-1 text-xs font-mono font-medium rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      {proj.type}
                    </span>
                    <span className="text-xs font-mono text-slate-500">0{idx + 1}.</span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 group-hover:text-emerald-400 transition-colors">
                    {proj.title}
                  </h3>

                  <p className="text-slate-400 text-sm sm:text-base leading-relaxed mb-6 font-sans">
                    {proj.description}
                  </p>
                </div>

                <div>
                  {/* Tech Badges */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {proj.tech.map((t, i) => (
                      <span 
                        key={i} 
                        className="px-2.5 py-0.5 text-xs font-mono font-medium rounded-full bg-slate-900 border border-slate-800 text-slate-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-4 pt-4 border-t border-slate-900">
                    <a 
                      href={proj.github} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="inline-flex items-center gap-1 text-xs font-mono text-slate-400 hover:text-white transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      Source Code
                    </a>
                    <a 
                      href={proj.live} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="inline-flex items-center gap-1 text-xs font-mono text-emerald-400 hover:text-emerald-300 ml-auto transition-colors"
                    >
                      Live Demo
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ALGORITHMIC & CODING SECTION */}
        <section id="coding" className="py-24 border-t border-slate-900 relative">
          <div className="absolute bottom-[10%] right-[-5%] w-80 h-80 rounded-full bg-emerald-500/5 blur-[100px] pointer-events-none" />

          <div className="mb-16">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-8 h-px bg-emerald-500" />
              <span className="text-emerald-400 font-mono text-sm tracking-wider uppercase font-semibold">Metrics</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-sans">
              Algorithmic & Coding Milestones
            </h2>
            <p className="text-slate-400 mt-2 max-w-lg">
              Performance metrics from intense competitive programming platforms and algorithm assessments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {codingProfiles.map((prof, idx) => (
              <div 
                key={idx}
                className={`flex flex-col justify-between rounded-xl p-6 border bg-gradient-to-b ${prof.accent} transition-all duration-300 hover:scale-[1.02]`}
              >
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <span className="text-sm font-mono tracking-wider font-semibold uppercase">{prof.platform}</span>
                    {prof.icon}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2 leading-snug">
                    {prof.milestone}
                  </h3>
                </div>

                <div className="mt-4 pt-4 border-t border-white/5">
                  <span className="inline-block text-xs font-mono font-medium px-2 py-0.5 rounded bg-white/5 text-white mb-2">
                    {prof.badge}
                  </span>
                  <p className="text-slate-400 text-xs font-sans">
                    {prof.details}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills" className="py-24 border-t border-slate-900 relative">
          <div className="mb-16">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-8 h-px bg-emerald-500" />
              <span className="text-emerald-400 font-mono text-sm tracking-wider uppercase font-semibold">Stack</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-sans">
              Skills & Toolkit Matrix
            </h2>
            <p className="text-slate-400 mt-2 max-w-lg">
              Technical proficiencies categorized by platform architecture, logical systems, and build tools.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {skillsMatrix.map((skillGroup, idx) => (
              <div 
                key={idx}
                className="glassmorphic-card rounded-xl p-6 border border-slate-800/80 hover:border-slate-700/80 transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-900">
                  <div className="p-2 bg-slate-900 rounded-lg">
                    {skillGroup.icon}
                  </div>
                  <h3 className="text-lg font-bold text-white font-sans">
                    {skillGroup.category}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {skillGroup.items.map((skill, i) => (
                    <div 
                      key={i}
                      className="group flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-sm font-mono text-slate-300 hover:text-emerald-400 hover:border-emerald-500/30 transition-all duration-200 cursor-default"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 group-hover:scale-125 transition-transform" />
                      {skill}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ACHIEVEMENTS & LEADERSHIP TIMELINE */}
        <section id="achievements" className="py-24 border-t border-slate-900 relative">
          <div className="mb-16">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-8 h-px bg-emerald-500" />
              <span className="text-emerald-400 font-mono text-sm tracking-wider uppercase font-semibold">Milestones</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-sans">
              Achievements & Leadership
            </h2>
            <p className="text-slate-400 mt-2 max-w-lg">
              Track record of honors, educational scholarships, hackathon rankings, and class representation.
            </p>
          </div>

          {/* Stepper Timeline Layout */}
          <div className="relative border-l border-slate-800 ml-4 md:ml-6 space-y-10 py-2">
            {achievements.map((item, idx) => (
              <div key={idx} className="relative pl-8 sm:pl-10 group">
                
                {/* Stepper Dot */}
                <div className="absolute -left-[9px] top-1.5 w-4.5 h-4.5 rounded-full bg-slate-950 border border-slate-800 flex items-center justify-center group-hover:border-emerald-400 group-hover:bg-emerald-500/20 transition-all duration-300">
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-700 group-hover:bg-emerald-400 transition-all duration-300" />
                </div>

                {/* Timeline Card */}
                <div className="glassmorphic-card rounded-xl p-5 md:p-6 transition-all duration-300 hover:border-slate-800 hover:-translate-x-0.5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                    <span className="px-2 py-0.5 text-xs font-mono font-medium rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 w-fit">
                      {item.badge}
                    </span>
                    <span className="text-sm font-mono text-slate-500">{item.period}</span>
                  </div>

                  <h3 className="text-lg md:text-xl font-bold text-white mb-1 group-hover:text-emerald-400 transition-colors">
                    {item.title}
                  </h3>
                  <h4 className="text-xs sm:text-sm font-mono text-slate-400 font-semibold mb-3">
                    {item.organization}
                  </h4>

                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed font-sans">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="py-24 border-t border-slate-900 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] rounded-full bg-emerald-500/5 blur-[120px] pointer-events-none" />

          <div className="max-w-4xl mx-auto glassmorphic rounded-2xl p-8 md:p-12 border border-slate-800/60 shadow-xl shadow-slate-950/50">
            <div className="text-center mb-10">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-mono font-medium rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-4">
                <Workflow className="w-3.5 h-3.5" />
                Collaborations
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-3">
                Let's Build Something Together
              </h2>
              <p className="text-slate-400 text-sm sm:text-base max-w-lg mx-auto">
                Seeking summer internships, coding collaborations, or full-stack and AI project development. Drop a message!
              </p>
            </div>

            <div className="flex flex-col md:flex-row items-stretch gap-6 justify-center">
              
              {/* Contact Email Action Card */}
              <div className="flex-1 glassmorphic-card border border-slate-800/80 rounded-xl p-6 flex flex-col justify-between items-center text-center">
                <div className="w-12 h-12 rounded-lg bg-emerald-500/10 flex items-center justify-center mb-4 border border-emerald-500/20">
                  <Mail className="w-6 h-6 text-emerald-400" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white mb-1">Direct Professional Email</h3>
                  <p className="text-slate-400 text-xs font-mono mb-4">{emailAddress}</p>
                </div>
                <div className="flex gap-2 w-full mt-2">
                  <a 
                    href={`mailto:${emailAddress}`}
                    className="flex-1 inline-flex justify-center items-center gap-2 px-4 py-2.5 text-xs font-mono font-semibold rounded-lg bg-emerald-500 text-slate-950 hover:bg-emerald-400 active:scale-95 transition-all duration-300"
                  >
                    Send Email
                  </a>
                  <button 
                    onClick={handleCopyEmail}
                    className="p-2.5 rounded-lg border border-slate-800 hover:border-slate-700 bg-slate-900 text-slate-400 hover:text-white transition-all duration-300 flex items-center justify-center cursor-pointer"
                    aria-label="Copy email address"
                  >
                    {copiedEmail ? <Check className="w-4 h-4 text-emerald-400 animate-scaleIn" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
                {copiedEmail && (
                  <span className="text-[10px] text-emerald-400 font-mono mt-2 animate-pulse">
                    Email address copied to clipboard!
                  </span>
                )}
              </div>

              {/* Connections Card */}
              <div className="flex-1 glassmorphic-card border border-slate-800/80 rounded-xl p-6 flex flex-col justify-between items-center text-center">
                <div className="w-12 h-12 rounded-lg bg-cyan-500/10 flex items-center justify-center mb-4 border border-cyan-500/20">
                  <Monitor className="w-6 h-6 text-cyan-400" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white mb-1">Professional Profiles</h3>
                  <p className="text-slate-400 text-xs mb-4">View github activity and linkedin network</p>
                </div>
                <div className="flex gap-2 w-full mt-2">
                  <a 
                    href="https://github.com" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="flex-1 inline-flex justify-center items-center gap-2 px-4 py-2.5 text-xs font-mono font-semibold rounded-lg bg-slate-900 border border-slate-800 hover:bg-slate-800 text-white transition-all duration-300"
                  >
                    <Github className="w-4 h-4" />
                    GitHub
                  </a>
                  <a 
                    href="https://linkedin.com" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="flex-1 inline-flex justify-center items-center gap-2 px-4 py-2.5 text-xs font-mono font-semibold rounded-lg bg-slate-900 border border-slate-800 hover:bg-slate-800 text-white transition-all duration-300"
                  >
                    <Linkedin className="w-4 h-4" />
                    LinkedIn
                  </a>
                </div>
              </div>

            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-slate-900 py-8 relative z-10 bg-slate-950/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <p className="text-sm text-slate-500 font-mono">
              &copy; {new Date().getFullYear()} Deepa Sahana G. All rights reserved.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-mono text-slate-600">
            <span>Built with React + Tailwind v4</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span>Designed for Premium Performance</span>
          </div>
        </div>
      </footer>

      {/* Scroll to Top Arrow */}
      {activeSection !== 'home' && (
        <button 
          onClick={() => handleScrollTo('home')}
          className="fixed bottom-6 right-6 p-3 rounded-lg bg-slate-900 border border-slate-800 hover:border-emerald-400 text-slate-400 hover:text-emerald-400 z-50 transition-all duration-300 shadow-xl"
          aria-label="Scroll to top"
        >
          <X className="w-5 h-5 rotate-180" style={{ transform: 'rotate(45deg)' }} /> {/* Custom simple arrow representation or custom icon */}
          <span className="sr-only">Top</span>
        </button>
      )}
    </div>
  )
}

export default App
