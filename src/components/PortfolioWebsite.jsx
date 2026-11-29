import React, { useState, useEffect, useRef } from 'react';
import emailjs from '@emailjs/browser';
import { 
  ArrowUpRight, 
  ExternalLink, 
  Github, 
  Linkedin, 
  Mail, 
  MapPin,
  Terminal, 
  Layers, 
  Code2, 
  CheckCircle2, 
  Send,
  Building2,
  Calendar,
  Menu,
  X,
  Briefcase,
  Monitor,
  Smartphone,
  ShieldCheck,
  Cpu,
  Boxes,
  Loader2,
  AlertCircle,
  Download,
  Globe,
  ArrowUp,
  Copy,
  Check
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Hero3DBackground from './Hero3DBackground';
import TechIcon from './TechIcon';
import { 
  BRAND, 
  ABOUT_DATA, 
  PROJECTS_DATA, 
  JOURNEY_DATA 
} from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

// Helper for Project Mockup Visual Container with Real Live Portfolio Image
function ProjectVisualPreview({ project }) {
  return (
    <div className="w-full rounded-xl bg-gradient-to-br from-[#211720] via-[#1A1219] to-[#130D12] border border-[#3A2934] overflow-hidden flex flex-col justify-between shadow-2xl relative group mx-auto">
      {/* Top browser bar */}
      <div className="flex items-center justify-between border-b border-[#3A2934]/80 px-3 sm:px-4 py-2 sm:py-2.5 bg-[#170E16]/80 backdrop-blur-sm z-10">
        <div className="flex items-center space-x-1.5 sm:space-x-2">
          <span className="w-2 sm:w-2.5 h-2 sm:h-2.5 rounded-full bg-[#A85D78]" />
          <span className="w-2 sm:w-2.5 h-2 sm:h-2.5 rounded-full bg-[#D9A7B8]" />
          <span className="w-2 sm:w-2.5 h-2 sm:h-2.5 rounded-full bg-[#B6FF59]" />
          <span className="text-[10px] sm:text-[11px] font-mono text-[#A99BA3] ml-1.5 sm:ml-2 truncate max-w-[150px] sm:max-w-xs">
            {project.liveUrl || `https://${project.id}.app`}
          </span>
        </div>
        <span className="text-[9px] sm:text-[10px] font-mono px-1.5 sm:px-2 py-0.5 rounded bg-[#130D12] border border-[#3A2934] text-[#B6FF59]">
          Live Project
        </span>
      </div>

      {/* Real Project Image from live portfolio - Uniform 16:10 / 16:9 aspect box so ALL images align identical */}
      <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#130D12] flex items-center justify-center p-1.5 sm:p-2.5">
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover object-top rounded-lg border border-[#3A2934]/60 transition-transform duration-500 group-hover:scale-[1.02] block"
          />
        ) : (
          <div className="py-12 text-center">
            <h4 className="font-heading font-bold text-xl text-[#F5EFF2] mb-1">{project.title}</h4>
            <p className="text-xs font-mono text-[#D9A7B8]">{project.tagline}</p>
          </div>
        )}
      </div>

      {/* Bottom metadata */}
      <div className="flex items-center justify-between px-3 sm:px-4 py-2 border-t border-[#3A2934]/80 text-[10px] sm:text-[11px] font-mono text-[#A99BA3] bg-[#170E16]/90">
        <span className="truncate">{project.tagline}</span>
        <span className="text-[#B6FF59] font-medium flex-shrink-0 ml-2">{project.badge}</span>
      </div>
    </div>
  );
}

export default function PortfolioWebsite({ isEmbeddedInMonitor = false }) {
  const [contactState, setContactState] = useState({ name: '', email: '', subject: '', message: '' });
  const [formErrors, setFormErrors] = useState({});
  const [formStatus, setFormStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [statusMessage, setStatusMessage] = useState('');
  const [activeSection, setActiveSection] = useState('about');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const containerRef = useRef(null);
  const formRef = useRef(null);

  // Universal Email Opener: Opens Gmail Web Compose if on desktop or triggers default mail app
  const openDirectEmail = (e) => {
    if (e) e.preventDefault();
    const mailtoUrl = `mailto:${BRAND.email}?subject=Project%20Inquiry%20-%20Amna%20Jameel`;
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(BRAND.email)}&su=${encodeURIComponent('Project Inquiry - Amna Jameel')}`;
    
    // Check if on mobile or desktop
    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    if (isMobile) {
      window.location.href = mailtoUrl;
    } else {
      // On laptop/desktop, open Gmail compose tab which ALWAYS works even without an email app installed
      const win = window.open(gmailUrl, '_blank', 'noopener,noreferrer');
      if (!win) {
        window.location.href = mailtoUrl;
      }
    }
  };

  // Active section indicator while scrolling
  useEffect(() => {
    if (isEmbeddedInMonitor) return;
    const sections = ['about', 'projects', 'experience', 'contact'];
    
    const handleScroll = () => {
      const scrollPos = window.scrollY + 220;
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isEmbeddedInMonitor]);

  // GSAP SCROLL ANIMATIONS (WITH ROBUST LIFECYCLE, FONT/IMAGE SYNC AND CLEANUP)
  useEffect(() => {
    if (isEmbeddedInMonitor) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let isDisposed = false;
    let refreshRafId = null;

    const ctx = gsap.context(() => {
      // 1. HERO ENTRANCE (Runs on mount with slight stagger)
      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.9 } });
      heroTl
        .from('.gsap-hero-title', { y: 30, opacity: 0, delay: 0.1 })
        .from('.gsap-hero-desc', { y: 20, opacity: 0 }, '-=0.6')
        .from('.gsap-hero-btns', { y: 15, opacity: 0 }, '-=0.6')
        .from('.gsap-hero-image', { scale: 0.95, opacity: 0, duration: 1 }, '-=0.9');

      // Mobile Hero Photo Scroll Animation: starts slightly smaller (4-5px compact scale 0.93), smoothly scales up to normal size on scroll
      const mm = gsap.matchMedia();
      mm.add("(max-width: 1023px)", () => {
        gsap.to('.gsap-hero-image-target', {
          scale: 1,
          ease: 'power1.out',
          scrollTrigger: {
            trigger: '#hero-section',
            start: 'top top',
            end: 'bottom 50%',
            scrub: 0.5,
            invalidateOnRefresh: true
          }
        });
      });

      // 2. ABOUT REVEAL
      gsap.from('.gsap-about-img', {
        scrollTrigger: {
          trigger: '#about',
          start: 'top 80%',
          toggleActions: 'play none none none'
        },
        x: -30,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out'
      });

      gsap.from('.gsap-about-content > *', {
        scrollTrigger: {
          trigger: '#about',
          start: 'top 75%',
          toggleActions: 'play none none none'
        },
        y: 25,
        opacity: 0,
        stagger: 0.12,
        duration: 0.8,
        ease: 'power3.out'
      });

      // 3. STACKED CARDS SHOWCASE FOR PROJECTS (Desktop & Laptop sticky stacking, Mobile scroll reveal & float)
      const projectRows = gsap.utils.toArray('.gsap-project-row');
      if (window.innerWidth >= 768) {
        projectRows.forEach((row, i) => {
          if (i < projectRows.length - 1) {
            gsap.to(row, {
              scale: 0.94,
              opacity: 0.6,
              transformOrigin: 'top center',
              ease: 'none',
              scrollTrigger: {
                trigger: projectRows[i + 1],
                start: 'top 80%',
                end: 'top 30%',
                scrub: true
              }
            });
          }
        });
      } else {
        // Mobile Animation: Smooth spring slide-up, scale and fade-in per card as you scroll
        projectRows.forEach((row) => {
          gsap.fromTo(
            row,
            {
              y: 50,
              opacity: 0.2,
              scale: 0.94
            },
            {
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 0.7,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: row,
                start: 'top 88%',
                end: 'top 45%',
                scrub: 0.5
              }
            }
          );
        });
      }

      // 4. MY JOURNEY TIMELINE PROGRESSIVE REVEAL
      // Animate the line drawing down with scrub linked directly to scroll
      gsap.fromTo(
        '.gsap-timeline-progress-line',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          transformOrigin: 'top center',
          scrollTrigger: {
            trigger: '#experience-timeline-container',
            start: 'top 75%',
            end: 'bottom 80%',
            scrub: true
          }
        }
      );

      // Animate each milestone dot and journey card individually as scroll arrives
      const journeyItems = gsap.utils.toArray('.gsap-journey-step');
      journeyItems.forEach((step, idx) => {
        const dot = step.querySelector('.gsap-timeline-dot');
        const card = step.querySelector('.gsap-journey-card');
        const isEven = idx % 2 === 0;

        // Animate the card: slide & fade in with slight directional nuance
        gsap.fromTo(
          card,
          {
            opacity: 0,
            y: 35,
            x: window.innerWidth >= 768 ? (isEven ? 30 : -30) : 20
          },
          {
            opacity: 1,
            y: 0,
            x: 0,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: step,
              start: 'top 80%',
              toggleActions: 'play reverse play reverse'
            }
          }
        );

        // Animate the dot: smoothly transitions from muted to rose (#A85D78) with gentle scale and subtle glow
        gsap.fromTo(
          dot,
          {
            borderColor: '#3A2934',
            backgroundColor: '#130D12',
            scale: 0.85,
            boxShadow: '0 0 0 rgba(168, 93, 120, 0)'
          },
          {
            borderColor: '#A85D78',
            backgroundColor: '#291923',
            scale: 1.15,
            boxShadow: '0 0 12px rgba(168, 93, 120, 0.55)',
            duration: 0.45,
            ease: 'back.out(2)',
            scrollTrigger: {
              trigger: step,
              start: 'top 80%',
              toggleActions: 'play reverse play reverse'
            }
          }
        );
      });

      // 5. CONTACT SECTION: METICULOUS TWO-COLUMN GSAP REVEALS
      const contactTl = gsap.timeline({
        scrollTrigger: {
          trigger: '#contact',
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      });

      contactTl
        .from('.gsap-contact-badge', { opacity: 0, y: 15, duration: 0.4, ease: 'power2.out' })
        .from('.gsap-contact-title', { opacity: 0, y: 30, duration: 0.6, ease: 'power3.out' }, '-=0.2')
        .from('.gsap-contact-desc', { opacity: 0, y: 20, duration: 0.5, ease: 'power3.out' }, '-=0.3')
        .from('.gsap-contact-email-card', { opacity: 0, x: -25, duration: 0.6, ease: 'power3.out' }, '-=0.3')
        .from('.gsap-contact-links a', { opacity: 0, scale: 0.9, stagger: 0.1, duration: 0.4, ease: 'back.out(1.5)' }, '-=0.3')
        .from('.gsap-contact-card', { opacity: 0, x: 35, duration: 0.7, ease: 'power3.out' }, '-=0.7');

    }, containerRef);

    // Coordinate refresh with browser layout stabilization and font/image loading
    const safeRefresh = () => {
      if (isDisposed) return;
      refreshRafId = requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    };

    // 1. Initial animation frame
    safeRefresh();

    // 2. Refresh after web fonts load
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        safeRefresh();
      }).catch(() => {});
    }

    // 3. Refresh after images finish loading
    const imgs = containerRef.current ? containerRef.current.querySelectorAll('img') : [];
    let pendingImages = 0;
    imgs.forEach((img) => {
      if (!img.complete) {
        pendingImages++;
        img.addEventListener('load', () => {
          pendingImages--;
          if (pendingImages <= 0) safeRefresh();
        }, { once: true });
        img.addEventListener('error', () => {
          pendingImages--;
          if (pendingImages <= 0) safeRefresh();
        }, { once: true });
      }
    });

    // 4. Window resize listener to keep triggers accurate
    window.addEventListener('resize', safeRefresh, { passive: true });

    return () => {
      isDisposed = true;
      if (refreshRafId) cancelAnimationFrame(refreshRafId);
      window.removeEventListener('resize', safeRefresh);
      ctx.revert();
    };
  }, [isEmbeddedInMonitor]);

  // Form Validation & Submission Handling
  const validateForm = () => {
    const errors = {};
    if (!contactState.name.trim()) {
      errors.name = 'Your name is required';
    }
    if (!contactState.email.trim()) {
      errors.email = 'Your email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactState.email.trim())) {
      errors.email = 'Please provide a valid email address';
    }
    if (!contactState.subject.trim()) {
      errors.subject = 'Subject is required';
    }
    if (!contactState.message.trim()) {
      errors.message = 'Please enter your message';
    } else if (contactState.message.trim().length < 10) {
      errors.message = 'Message must be at least 10 characters long';
    }
    return errors;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setContactState(prev => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formStatus === 'submitting') return;

    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormErrors({});
    setFormStatus('submitting');
    setStatusMessage('');

    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

      if (!serviceId || !templateId || !publicKey) {
        throw new Error(
          'EmailJS environment variables are not configured. Please set VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY in your Vercel project settings.'
        );
      }

      // Send via official @emailjs/browser using form DOM reference
      if (formRef.current) {
        await emailjs.sendForm(serviceId, templateId, formRef.current, publicKey);
      } else {
        await emailjs.send(
          serviceId,
          templateId,
          {
            name: contactState.name,
            email: contactState.email,
            subject: contactState.subject,
            message: contactState.message,
            to_email: 'i.amnajameel@gmail.com'
          },
          publicKey
        );
      }

      // Show success and reset form fields ONLY after verified success
      setFormStatus('success');
      setContactState({ name: '', email: '', subject: '', message: '' });
      setStatusMessage('Thank you! Your message has been sent successfully. I will get back to you shortly.');
    } catch (err) {
      console.error('EmailJS error:', err);
      setFormStatus('error');
      setStatusMessage(
        err?.text || err?.message || 'Failed to send message. Please try again or email directly at i.amnajameel@gmail.com'
      );
    }
  };

  const navItems = [
    { id: 'about', label: 'About', href: '#about' },
    { id: 'projects', label: 'Projects', href: '#projects' },
    { id: 'experience', label: 'My Journey', href: '#experience' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ];

  // IF EMBEDDED IN 3D MONITOR SCREEN
  if (isEmbeddedInMonitor) {
    return (
      <div className="w-full h-full bg-[#130D12] text-[#F5EFF2] flex flex-col justify-between p-6 select-none overflow-hidden relative font-sans">
        <div className="flex items-center justify-between border-b border-[#3A2934] pb-3 z-10">
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#A85D78]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#D9A7B8]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#B6FF59]" />
            <span className="text-xs font-mono tracking-wider text-[#A99BA3] ml-2">amna-jameel.dev</span>
          </div>
          <div className="flex items-center gap-2 text-xs font-medium text-[#F5EFF2]">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-[#211720] text-[#B6FF59] border border-[#3A2934] font-mono text-[11px]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#B6FF59] animate-pulse" />
              MERN Stack & AI
            </span>
          </div>
        </div>

        <div className="my-auto py-3 z-10 text-center max-w-xl mx-auto flex flex-col items-center">
          <h1 className="text-3xl md:text-4xl font-heading font-bold text-[#F5EFF2] tracking-tight mb-2">
            Amna Jameel
          </h1>

          <p className="text-sm md:text-base font-medium text-[#D9A7B8] mb-2 font-mono">
            Full-Stack Web Developer | MERN Stack | Exploring AI
          </p>

          <p className="text-xs md:text-sm text-[#A99BA3] max-w-md mx-auto leading-relaxed mb-6 font-sans">
            Building responsive websites and practical web applications with modern JavaScript technologies.
          </p>

          <div className="inline-flex items-center gap-2 px-6 py-2 rounded bg-[#A85D78] text-white text-xs font-mono shadow-md">
            <span>Entering Digital Portfolio...</span>
            <span className="w-2 h-2 rounded-full bg-[#B6FF59] animate-ping" />
          </div>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-[#3A2934] text-[11px] font-mono text-[#A99BA3] z-10">
          <div>Status: Live System Synchronized</div>
          <div className="text-[#D9A7B8]">Amna Jameel Portfolio</div>
        </div>
      </div>
    );
  }

  // ACTUAL PORTFOLIO WEBSITE
  return (
    <div 
      ref={containerRef}
      className="min-h-screen bg-[#130D12] text-[#F5EFF2] font-sans selection:bg-[#A85D78] selection:text-white relative"
    >
      {/* ---------------- 1. NAVIGATION BAR ---------------- */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-[#130D12]/92 border-b border-[#3A2934] transition-all">
        <div className="max-w-7xl 2xl:max-w-[1536px] mx-auto px-6 sm:px-8 py-3.5 flex items-center justify-between">
          
          {/* Logo on far left: Just "Amna Jameel" without subtitle */}
          <a href="#" className="flex items-center group flex-shrink-0">
            <span className="font-heading font-bold text-xl sm:text-2xl tracking-tight text-[#F5EFF2] group-hover:text-[#D9A7B8] transition-colors">
              Amna Jameel
            </span>
          </a>

          {/* Navigation layout in center/right: About, Projects, My Journey, Toolkit, Contact */}
          <nav className="hidden md:flex items-center space-x-7 lg:space-x-9">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`text-[15px] font-heading font-medium tracking-wide transition-colors relative py-1 ${
                    isActive 
                      ? 'text-[#B6FF59] font-semibold' 
                      : 'text-[#C9BDC4] hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#B6FF59] rounded-full" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Far right: "Get in Touch" button */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center justify-center px-6 py-2 rounded-lg bg-[#A85D78] text-white hover:bg-[#8D4660] text-sm font-heading font-semibold tracking-wide transition-all shadow-md hover:shadow-[#A85D78]/25 hover:-translate-y-0.5 active:translate-y-0"
            >
              Get in Touch
            </a>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded text-[#A99BA3] hover:text-[#F5EFF2] hover:bg-[#211720] transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#211720] border-b border-[#3A2934] px-6 py-5 space-y-4 font-heading text-base">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block py-1.5 transition-colors ${
                  activeSection === item.id ? 'text-[#B6FF59] font-semibold' : 'text-[#C9BDC4]'
                }`}
              >
                {item.label}
              </a>
            ))}
            <div className="pt-2">
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-block w-full text-center py-2.5 rounded-lg bg-[#A85D78] text-white text-sm font-semibold"
              >
                Get in Touch
              </a>
            </div>
          </div>
        )}
      </header>

      {/* ---------------- 2. HERO SECTION ---------------- */}
      <section 
        id="hero-section" 
        className="relative min-h-[calc(100vh-65px)] lg:h-[calc(100vh-65px)] lg:min-h-[580px] lg:max-h-[820px] flex items-center justify-center pt-8 sm:pt-10 pb-0 lg:py-0 max-w-7xl 2xl:max-w-[1536px] mx-auto px-6 sm:px-8 z-10 overflow-hidden"
      >
        
        {/* 3D Perspective Architectural Grid Background */}
        <Hero3DBackground />

        <div className="relative z-10 w-full grid lg:grid-cols-12 gap-3 sm:gap-4 lg:gap-10 2xl:gap-14 items-center">
          
          {/* Left Column: Prominent Name, Description, and CTA Buttons (order-1 ensures text appears first on mobile) */}
          <div className="order-1 lg:order-1 lg:col-span-7 flex flex-col justify-center pt-2 sm:pt-4 lg:pt-0">
            {/* Unique Headline: Solid Ivory AMNA with Rich Rose-Tinted Solid JAMEEL */}
            <h1 className="gsap-hero-title text-5xl xs:text-6xl sm:text-7xl md:text-8xl lg:text-7xl xl:text-8xl 2xl:text-9xl font-heading font-black tracking-tight leading-[0.92] sm:leading-[0.94] mb-3 sm:mb-4 select-none">
              <span className="block text-[#F5EFF2] drop-shadow-[0_4px_16px_rgba(0,0,0,0.5)]">
                Amna
              </span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#D9A7B8] via-[#F5EFF2] to-[#A85D78] mt-1 filter drop-shadow-[0_4px_20px_rgba(168,93,120,0.4)]">
                Jameel
              </span>
            </h1>

            {/* Custom Electric Lime Subtitle */}
            <div className="text-base xs:text-lg sm:text-xl md:text-2xl font-heading font-bold text-[#B6FF59] mb-4 sm:mb-5 tracking-tight flex items-center gap-2.5">
              <span>MERN Stack Developer &amp; Creative Web Engineer</span>
            </div>

            <p className="gsap-hero-desc text-base sm:text-lg lg:text-lg xl:text-xl text-[#C9BDC4] leading-relaxed mb-5 sm:mb-6 xl:mb-8 max-w-2xl font-sans font-normal">
              {BRAND.description}
            </p>

            <div className="gsap-hero-btns flex flex-wrap items-center gap-3.5 sm:gap-4 mb-2 lg:mb-0">
              <a
                href={BRAND.cvUrl || "/Amna_Jameel_CV.pdf"}
                download="Amna_Jameel_CV.pdf"
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg bg-[#A85D78] text-white text-[14px] sm:text-[15px] font-heading font-semibold hover:bg-[#8D4660] transition-all shadow-lg hover:shadow-[#A85D78]/30 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
              >
                <span>Download CV</span>
                <Download className="w-4 h-4 text-[#B6FF59]" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-[#3A2934] bg-[#211720]/80 backdrop-blur-sm text-[#F5EFF2] hover:border-[#D9A7B8] hover:text-white text-[14px] sm:text-[15px] font-heading font-semibold transition-all hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>Work With Me</span>
                <Briefcase className="w-4 h-4 text-[#D9A7B8]" />
              </a>
            </div>
          </div>

          {/* Right Column: Exact Uploaded Photograph (Properly centered & lifted) */}
          <div className="order-2 lg:order-2 lg:col-span-5 flex justify-center items-center lg:items-center pb-4 lg:pb-0">
            <div className="gsap-hero-image gsap-hero-image-target relative w-full max-w-[320px] sm:max-w-[360px] lg:max-w-[360px] xl:max-w-[420px] flex items-center justify-center will-change-transform scale-[0.93] lg:scale-100 -translate-y-3 sm:-translate-y-5 lg:-translate-y-4">
              
              {/* Atmospheric dual-layer halo glow */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-[#A85D78]/25 via-[#D9A7B8]/15 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />
              
              {/* Subtle architectural circular frame accent */}
              <div className="absolute w-[280px] sm:w-[320px] lg:w-[320px] xl:w-[360px] h-[280px] sm:h-[320px] lg:h-[320px] xl:h-[360px] rounded-full border border-[#A85D78]/20 bg-[#211720]/40 -z-10" />

              {/* Exact Original Portrait - fully centered and visible without bottom-sag */}
              <div className="relative w-full aspect-[4/5] max-h-[400px] sm:max-h-[440px] lg:max-h-[420px] xl:max-h-[480px] flex items-center justify-center select-none overflow-hidden">
                <img
                  src={BRAND.photo}
                  alt="Amna Jameel"
                  className="w-full h-full object-contain object-center filter drop-shadow-[0_20px_40px_rgba(0,0,0,0.7)] block"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- 3. ABOUT SECTION (REWRITTEN COMPLETELY) ---------------- */}
      <section id="about" className="py-20 lg:py-24 bg-[#291923] border-y border-[#3A2934] relative z-10">
        <div className="max-w-6xl 2xl:max-w-7xl mx-auto px-6 sm:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 2xl:gap-16 items-center">
            
            {/* Left Column: Portrait (Hidden on mobile/tablet, shown only on laptop/desktop lg:) */}
            <div className="hidden lg:block lg:col-span-5">
              <div className="gsap-about-img relative p-5 rounded bg-[#211720] border border-[#3A2934] shadow-sm">
                <div className="aspect-[4/5] rounded overflow-hidden relative">
                  <img
                    src={BRAND.photo}
                    alt="Amna Jameel Portrait"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="mt-4 p-3.5 rounded bg-[#130D12] border border-[#3A2934] text-xs font-mono text-[#A99BA3]">
                  <span className="text-[#B6FF59] font-bold">Focus: </span>
                  Clean interfaces, structured backend systems, and practical AI applications.
                </div>
              </div>
            </div>

            {/* Right Column: Heading: About Me | Subheading & Authentic Narrative (takes full width on mobile) */}
            <div className="lg:col-span-7 w-full gsap-about-content">
              <h2 className="text-3xl sm:text-5xl font-heading font-bold text-[#F5EFF2] mb-3">
                {ABOUT_DATA.heading}
              </h2>

              <p className="text-lg sm:text-xl font-heading font-medium text-[#D9A7B8] mb-6">
                {ABOUT_DATA.subheading}
              </p>

              <div className="space-y-4 text-base text-[#F5EFF2]/85 leading-relaxed mb-8 font-sans">
                {ABOUT_DATA.paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              {/* Four Clean Information Blocks: CORE STACK, FOCUS AREAS, PHILOSOPHY, AVAILABILITY */}
              <div className="grid sm:grid-cols-2 gap-4 pt-6 border-t border-[#3A2934]">
                {ABOUT_DATA.blocks.map((block, idx) => (
                  <div key={idx} className="p-4 rounded bg-[#211720] border border-[#3A2934] hover:border-[#A85D78] transition-colors">
                    <div className="text-xs font-mono text-[#B6FF59] uppercase tracking-wider mb-1.5 font-bold">
                      {block.title}
                    </div>
                    <div className="text-sm font-semibold text-[#F5EFF2] leading-snug">
                      {block.content}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- 4. PROJECTS SECTION (STACKED SCROLL CARDS SHOWCASE) ---------------- */}
      <section id="projects" className="pt-20 pb-20 sm:pb-28 lg:pt-24 lg:pb-48 max-w-7xl 2xl:max-w-[1536px] mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-2xl mb-16">
          <h2 className="text-3xl sm:text-5xl font-heading font-bold text-[#F5EFF2] mb-3">
            Projects.
          </h2>
          <p className="text-base text-[#A99BA3] font-sans">
            A curated showcase of full-stack web applications, enterprise systems, and AI prototypes.
          </p>
        </div>

        {/* Project Cards Container: Stacked sticky on laptop/desktop, comfortable scrolling flow on mobile */}
        <div className="space-y-6 sm:space-y-8 md:space-y-16">
          {PROJECTS_DATA.map((project, idx) => {
            const isAlternate = idx % 2 === 1;
            const isLast = idx === PROJECTS_DATA.length - 1;

            return (
              <div
                key={project.id}
                onClick={() => {
                  // Only open modal on mobile devices (< 768px)
                  if (typeof window !== 'undefined' && window.innerWidth < 768) {
                    setSelectedProject(project);
                  }
                }}
                className={`gsap-project-row relative md:sticky p-5 sm:p-7 md:p-10 rounded-2xl bg-[#211720] md:bg-[#211720]/95 backdrop-blur-md border border-[#3A2934] shadow-xl md:shadow-2xl will-change-transform md:cursor-default cursor-pointer hover:border-[#A85D78]/60 transition-colors ${
                  isLast ? 'z-30 md:z-40' : 'z-10'
                }`}
                style={{
                  top: typeof window !== 'undefined' && window.innerWidth >= 768 ? `calc(7rem + ${idx * 14}px)` : undefined,
                  zIndex: idx + 10,
                }}
              >
                <div className="grid lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-12 items-center">
                  {/* Left: Project Visual Preview */}
                  <div 
                    className={`lg:col-span-6 ${
                      isAlternate ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div className="w-full">
                      <ProjectVisualPreview project={project} />
                    </div>
                  </div>

                  {/* Right: Project Details Panel */}
                  <div 
                    className={`lg:col-span-6 ${
                      isAlternate ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div>
                      {/* Top: Project Number */}
                      <div className="flex items-center justify-between mb-3 sm:mb-4">
                        <span className="text-xs font-mono font-bold text-[#B6FF59]">
                          PROJECT // {project.num}
                        </span>
                      </div>

                      {/* Project Title & Tagline */}
                      <h3 className="text-xl sm:text-2xl md:text-3xl font-heading font-bold text-[#F5EFF2] mb-1 sm:mb-1.5 leading-tight">
                        {project.title}
                      </h3>
                      <p className="text-xs sm:text-sm font-mono text-[#D9A7B8] mb-2.5 sm:mb-3.5">
                        {project.tagline}
                      </p>

                      {/* Short Description */}
                      <p className="text-xs sm:text-sm text-[#A99BA3] leading-relaxed mb-4 sm:mb-6 font-sans">
                        {project.description}
                      </p>

                      {/* Technology Stack */}
                      <div className="mb-4 sm:mb-6">
                        <div className="text-[11px] sm:text-xs font-mono text-[#A99BA3] uppercase tracking-wider mb-2 font-medium">
                          Technology Stack:
                        </div>
                        <div className="flex flex-wrap gap-1.5 sm:gap-2">
                          {project.technologies.map((tech, tIdx) => (
                            <span
                              key={tIdx}
                              className="text-[11px] sm:text-xs font-mono px-2 sm:px-2.5 py-0.5 sm:py-1 rounded bg-[#130D12] border border-[#3A2934] text-[#D9A7B8]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Action Buttons: Verified Live Demo from source portfolio */}
                      <div className="flex flex-wrap items-center gap-3 pt-3 sm:pt-4 border-t border-[#3A2934]">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1.5 sm:gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-lg bg-[#A85D78] text-white text-xs font-heading font-semibold hover:bg-[#8D4660] transition-colors shadow-sm"
                          >
                            <span>Live Demo</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}

                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1.5 sm:gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-lg bg-[#130D12] border border-[#3A2934] text-[#F5EFF2] text-xs font-heading font-semibold hover:border-[#D9A7B8] transition-colors"
                          >
                            <Github className="w-3.5 h-3.5" />
                            <span>View Source Code</span>
                          </a>
                        )}

                        {/* Mobile quick tap button */}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedProject(project);
                          }}
                          className="md:hidden inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#130D12] border border-[#3A2934] text-[#D9A7B8] text-xs font-heading font-medium"
                        >
                          <span>Full Details</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ---------------- 5. MY JOURNEY (CENTRAL VERTICAL TIMELINE) ---------------- */}
      <section 
        id="experience" 
        className="relative z-30 py-20 sm:py-24 lg:py-28 bg-gradient-to-b from-[#180E17] via-[#24131F] to-[#120B11] border-y border-[#3A2934] overflow-hidden clear-both"
      >
        {/* Distinctive ambient backdrop lighting for My Journey */}
        <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-[#130D12] to-transparent pointer-events-none" />
        <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-[#A85D78]/10 blur-[100px] pointer-events-none" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 rounded-full bg-[#B6FF59]/5 blur-[120px] pointer-events-none" />

        <div className="max-w-6xl 2xl:max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
          <div className="max-w-2xl mb-12 sm:mb-16 mx-auto text-center">
            <h2 className="text-3xl sm:text-5xl font-heading font-bold text-[#F5EFF2]">
              My Journey.
            </h2>
            <p className="text-sm sm:text-base text-[#A99BA3] mt-2">
              Academic foundation, professional internships, and continuous independent technical exploration.
            </p>
          </div>

          {/* Central Vertical Timeline */}
          <div id="experience-timeline-container" className="relative max-w-4xl 2xl:max-w-5xl mx-auto">
            {/* Base Track (Muted Line) */}
            <div className="absolute left-3.5 sm:left-4 md:left-1/2 top-4 bottom-4 w-[2px] bg-[#3A2934] md:-translate-x-1/2 rounded-full" />

            {/* Active Progress Line (Draws progressively in #A85D78 dusty rose as you scroll) */}
            <div className="gsap-timeline-progress-line absolute left-3.5 sm:left-4 md:left-1/2 top-4 bottom-4 w-[2px] bg-gradient-to-b from-[#A85D78] via-[#D9A7B8] to-[#A85D78] md:-translate-x-1/2 rounded-full origin-top shadow-[0_0_8px_rgba(168,93,120,0.6)]" />

            <div className="space-y-8 sm:space-y-12 md:space-y-16">
              {JOURNEY_DATA.map((item, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <div
                    key={idx}
                    className={`gsap-journey-step relative flex flex-col md:flex-row items-start ${
                      isEven ? 'md:flex-row-reverse' : ''
                    }`}
                  >
                    {/* Milestone Dot with Dynamic Activation */}
                    <div className="gsap-timeline-dot absolute left-3.5 sm:left-4 md:left-1/2 -translate-x-1/2 top-5 w-3.5 sm:w-4 h-3.5 sm:h-4 rounded-full bg-[#130D12] border-2 border-[#3A2934] z-20 will-change-transform" />

                    {/* Timeline Content Card */}
                    <div className="pl-9 sm:pl-10 md:pl-0 md:w-1/2 md:px-8 w-full">
                      <div className="gsap-journey-card p-5 sm:p-7 rounded-xl bg-[#211720] border border-[#3A2934] hover:border-[#A85D78]/80 transition-colors shadow-lg will-change-transform">
                        <h3 className="text-base sm:text-lg md:text-xl font-heading font-bold text-[#F5EFF2] mb-1 leading-snug">
                          {item.title}
                        </h3>

                        <div className="text-xs font-mono text-[#D9A7B8] mb-2 sm:mb-3">
                          {item.institution}
                        </div>

                        <p className="text-xs sm:text-sm text-[#A99BA3] leading-relaxed font-sans">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- 6. CONTACT SECTION (REAL GSAP ANIMATIONS & 2-COLUMN LAYOUT) ---------------- */}
      <section id="contact" className="py-20 lg:py-24 bg-[#130D12] border-t border-[#3A2934] text-[#F5EFF2] relative z-10 overflow-hidden">
        <div className="max-w-6xl 2xl:max-w-7xl mx-auto px-6 sm:px-8">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* LEFT SIDE — INTRODUCTION */}
            <div className="lg:col-span-5 gsap-contact-info">
              <span className="gsap-contact-badge text-xs font-mono font-bold text-[#B6FF59] uppercase tracking-wider block mb-3">
                Get in Touch
              </span>

              <h2 className="gsap-contact-title text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-[#F5EFF2] leading-tight mb-5">
                Let's Build Something Together.
              </h2>

              <p className="gsap-contact-desc text-base text-[#C9BDC4] leading-relaxed mb-8 font-sans">
                Have a project in mind, looking for a developer, or simply want to connect? I'd love to hear from you. Let's discuss how we can turn your ideas into something meaningful.
              </p>

              {/* Contact Email & Details Block */}
              <div className="gsap-contact-email-card p-5 sm:p-6 rounded-xl bg-[#211720] border border-[#3A2934] mb-8 space-y-4 shadow-lg">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 border-b border-[#3A2934]/60 pb-3">
                  <span className="text-xs font-mono text-[#D9A7B8] uppercase">Direct Email</span>
                  <a 
                    href={`mailto:${BRAND.email}?subject=Inquiry%20from%20Portfolio`}
                    onClick={openDirectEmail}
                    className="text-sm font-mono font-semibold text-[#B6FF59] hover:underline break-all cursor-pointer"
                  >
                    {BRAND.email}
                  </a>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <span className="text-xs font-mono text-[#D9A7B8] uppercase">Location</span>
                  <span className="text-sm font-mono text-[#F5EFF2] flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#B6FF59]" />
                    {BRAND.location || "Bahawalpur, Pakistan"}
                  </span>
                </div>
              </div>

              {/* Social / Professional Platform Links */}
              <div>
                <span className="text-xs font-mono text-[#A99BA3] uppercase tracking-wider block mb-3">
                  Professional Platforms
                </span>
                <div className="gsap-contact-links flex flex-wrap items-center gap-3">
                  <a
                    href={BRAND.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#211720] border border-[#3A2934] hover:border-[#D9A7B8] hover:text-[#B6FF59] text-xs font-mono text-[#F5EFF2] transition-colors"
                  >
                    <Linkedin className="w-4 h-4 text-[#D9A7B8]" />
                    <span>LinkedIn</span>
                  </a>

                  <a
                    href={BRAND.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#211720] border border-[#3A2934] hover:border-[#D9A7B8] hover:text-[#B6FF59] text-xs font-mono text-[#F5EFF2] transition-colors"
                  >
                    <Github className="w-4 h-4 text-[#D9A7B8]" />
                    <span>GitHub</span>
                  </a>

                  <a
                    href={`mailto:${BRAND.email}?subject=Project%20Inquiry%20-%20Amna%20Jameel`}
                    onClick={openDirectEmail}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#211720] border border-[#3A2934] hover:border-[#D9A7B8] hover:text-[#B6FF59] text-xs font-mono text-[#F5EFF2] transition-colors cursor-pointer"
                  >
                    <Mail className="w-4 h-4 text-[#D9A7B8]" />
                    <span>Direct Email</span>
                  </a>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE — CONTACT FORM */}
            <div className="lg:col-span-7 gsap-contact-form">
              <div className="gsap-contact-card p-7 sm:p-10 rounded-2xl bg-[#211720] border border-[#3A2934] shadow-2xl relative">
                
                {formStatus === 'success' ? (
                  <div className="py-10 text-center space-y-4">
                    <div className="w-14 h-14 rounded-full bg-[#A85D78]/25 border border-[#A85D78] text-[#B6FF59] flex items-center justify-center mx-auto shadow-inner">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <h3 className="font-heading font-bold text-2xl sm:text-3xl text-[#F5EFF2]">
                      Message Received!
                    </h3>
                    <p className="text-sm text-[#C9BDC4] max-w-md mx-auto leading-relaxed">
                      {statusMessage}
                    </p>
                    <div className="pt-4">
                      <button
                        type="button"
                        onClick={() => {
                          setFormStatus('idle');
                          setStatusMessage('');
                        }}
                        className="px-6 py-2.5 rounded-lg border border-[#3A2934] bg-[#130D12] text-xs font-heading font-semibold text-[#D9A7B8] hover:border-[#D9A7B8] transition-colors cursor-pointer"
                      >
                        Send Another Note
                      </button>
                    </div>
                  </div>
                ) : (
                  <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-5">
                    
                    {/* Error Banner */}
                    {formStatus === 'error' && (
                      <div className="p-4 rounded-lg bg-red-950/40 border border-red-800/60 flex items-start gap-3 text-red-200 text-xs">
                        <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                        <div>{statusMessage}</div>
                      </div>
                    )}

                    {/* Row 1: Name and Email */}
                    <div className="grid sm:grid-cols-2 gap-5">
                      {/* Name */}
                      <div className="gsap-form-field">
                        <label 
                          htmlFor="contact-name" 
                          className="block text-xs font-mono uppercase tracking-wider text-[#D9A7B8] mb-2 font-medium"
                        >
                          Your Name <span className="text-[#B6FF59]">*</span>
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          value={contactState.name}
                          onChange={handleInputChange}
                          placeholder="e.g. Alex Morgan"
                          className={`w-full px-4 py-3 rounded-lg bg-[#130D12] border text-sm text-[#F5EFF2] placeholder-[#A99BA3]/40 focus:outline-none transition-colors ${
                            formErrors.name 
                              ? 'border-red-500/80 focus:border-red-500' 
                              : 'border-[#3A2934] focus:border-[#A85D78]'
                          }`}
                        />
                        {formErrors.name && (
                          <p className="mt-1.5 text-xs text-red-400 font-sans flex items-center gap-1">
                            {formErrors.name}
                          </p>
                        )}
                      </div>

                      {/* Email */}
                      <div className="gsap-form-field">
                        <label 
                          htmlFor="contact-email" 
                          className="block text-xs font-mono uppercase tracking-wider text-[#D9A7B8] mb-2 font-medium"
                        >
                          Your Email <span className="text-[#B6FF59]">*</span>
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          value={contactState.email}
                          onChange={handleInputChange}
                          placeholder="e.g. alex@company.com"
                          className={`w-full px-4 py-3 rounded-lg bg-[#130D12] border text-sm text-[#F5EFF2] placeholder-[#A99BA3]/40 focus:outline-none transition-colors ${
                            formErrors.email 
                              ? 'border-red-500/80 focus:border-red-500' 
                              : 'border-[#3A2934] focus:border-[#A85D78]'
                          }`}
                        />
                        {formErrors.email && (
                          <p className="mt-1.5 text-xs text-red-400 font-sans flex items-center gap-1">
                            {formErrors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Subject */}
                    <div className="gsap-form-field">
                      <label 
                        htmlFor="contact-subject" 
                        className="block text-xs font-mono uppercase tracking-wider text-[#D9A7B8] mb-2 font-medium"
                      >
                        Subject <span className="text-[#B6FF59]">*</span>
                      </label>
                      <input
                        id="contact-subject"
                        name="subject"
                        type="text"
                        value={contactState.subject}
                        onChange={handleInputChange}
                        placeholder="e.g. Full-Stack Web Development Opportunity"
                        className={`w-full px-4 py-3 rounded-lg bg-[#130D12] border text-sm text-[#F5EFF2] placeholder-[#A99BA3]/40 focus:outline-none transition-colors ${
                          formErrors.subject 
                            ? 'border-red-500/80 focus:border-red-500' 
                            : 'border-[#3A2934] focus:border-[#A85D78]'
                        }`}
                      />
                      {formErrors.subject && (
                        <p className="mt-1.5 text-xs text-red-400 font-sans flex items-center gap-1">
                          {formErrors.subject}
                        </p>
                      )}
                    </div>

                    {/* Message */}
                    <div className="gsap-form-field">
                      <label 
                        htmlFor="contact-message" 
                        className="block text-xs font-mono uppercase tracking-wider text-[#D9A7B8] mb-2 font-medium"
                      >
                        Your Message <span className="text-[#B6FF59]">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={5}
                        value={contactState.message}
                        onChange={handleInputChange}
                        placeholder="Tell me about your project, timeline, or what you are looking to build together..."
                        className={`w-full px-4 py-3 rounded-lg bg-[#130D12] border text-sm text-[#F5EFF2] placeholder-[#A99BA3]/40 focus:outline-none transition-colors leading-relaxed ${
                          formErrors.message 
                            ? 'border-red-500/80 focus:border-red-500' 
                            : 'border-[#3A2934] focus:border-[#A85D78]'
                        }`}
                      />
                      {formErrors.message && (
                        <p className="mt-1.5 text-xs text-red-400 font-sans flex items-center gap-1">
                          {formErrors.message}
                        </p>
                      )}
                    </div>

                    {/* Submit Button */}
                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={formStatus === 'submitting'}
                        className="w-full inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-lg bg-[#A85D78] text-white text-base font-heading font-bold hover:bg-[#8D4660] disabled:opacity-60 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-[#A85D78]/30 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer border border-[#D9A7B8]/30"
                      >
                        {formStatus === 'submitting' ? (
                          <>
                            <Loader2 className="w-5 h-5 animate-spin text-[#B6FF59]" />
                            <span>Sending Message...</span>
                          </>
                        ) : (
                          <>
                            <span>Send Message</span>
                            <Send className="w-5 h-5 text-[#B6FF59]" />
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- 8. PREMIUM FOOTER ---------------- */}
      <footer className="pt-16 pb-12 border-t border-[#3A2934] bg-[#0E0A0E] text-[#A99BA3] relative z-10">
        <div className="max-w-7xl 2xl:max-w-[1536px] mx-auto px-6 sm:px-8">
          
          {/* Main Footer Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-[#3A2934]/60">
            
            {/* Column 1: Identity & Bio (5 cols) */}
            <div className="lg:col-span-5 space-y-4">
              <a href="#" className="inline-block">
                <span className="font-heading font-extrabold text-2xl tracking-tight text-[#F5EFF2] hover:text-[#D9A7B8] transition-colors">
                  Amna Jameel
                </span>
              </a>
              <p className="text-sm text-[#C9BDC4] max-w-sm leading-relaxed font-sans">
                Full-Stack Web Developer crafting high-performance user interfaces, reliable backend systems, and modern digital applications.
              </p>
              
              <div className="flex flex-col gap-2 pt-2">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#B6FF59] animate-pulse" />
                  <span className="text-xs font-mono text-[#D9A7B8]">
                    Open for Opportunities &amp; Freelance Projects
                  </span>
                </div>
                
                <div className="flex items-center gap-2 text-xs font-mono text-[#C9BDC4]">
                  <MapPin className="w-3.5 h-3.5 text-[#B6FF59] flex-shrink-0" />
                  <span>Bahawalpur, Pakistan</span>
                </div>
              </div>
            </div>

            {/* Column 2: Quick Navigation (3 cols) */}
            <div className="lg:col-span-3 space-y-3">
              <div className="text-xs font-mono uppercase tracking-wider text-[#F5EFF2] font-bold">
                Navigation
              </div>
              <ul className="space-y-2 text-sm font-sans">
                <li>
                  <a href="#about" className="hover:text-[#B6FF59] transition-colors inline-block py-0.5">About Me</a>
                </li>
                <li>
                  <a href="#projects" className="hover:text-[#B6FF59] transition-colors inline-block py-0.5">Featured Projects</a>
                </li>
                <li>
                  <a href="#experience" className="hover:text-[#B6FF59] transition-colors inline-block py-0.5">Journey &amp; Education</a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-[#B6FF59] transition-colors inline-block py-0.5">Contact Me</a>
                </li>
              </ul>
            </div>

            {/* Column 3: Connect & Platform Hub (4 cols) */}
            <div className="lg:col-span-4 space-y-3">
              <div className="text-xs font-mono uppercase tracking-wider text-[#F5EFF2] font-bold">
                Connect &amp; Collaborate
              </div>
              <p className="text-xs text-[#A99BA3] font-sans">
                Connect across professional platforms or send a direct email regarding project inquiries.
              </p>

              {/* Direct Email Display */}
              <div className="pt-0.5">
                <a 
                  href={`mailto:${BRAND.email}`}
                  className="text-xs font-mono text-[#B6FF59] hover:underline inline-flex items-center gap-1.5"
                >
                  <Mail className="w-3.5 h-3.5 text-[#D9A7B8]" />
                  <span>{BRAND.email}</span>
                </a>
              </div>
              
              <div className="flex flex-wrap gap-2 pt-1 font-mono text-xs">
                <a 
                  href={BRAND.linkedin} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="px-3 py-1.5 rounded bg-[#211720] border border-[#3A2934] text-[#F5EFF2] hover:border-[#D9A7B8] hover:text-[#B6FF59] transition-colors inline-flex items-center gap-1.5"
                  title="LinkedIn Profile"
                >
                  <Linkedin className="w-3.5 h-3.5 text-[#D9A7B8]" />
                  <span>LinkedIn</span>
                </a>
                <a 
                  href={BRAND.github} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="px-3 py-1.5 rounded bg-[#211720] border border-[#3A2934] text-[#F5EFF2] hover:border-[#D9A7B8] hover:text-[#B6FF59] transition-colors inline-flex items-center gap-1.5"
                  title="GitHub Profile"
                >
                  <Github className="w-3.5 h-3.5 text-[#D9A7B8]" />
                  <span>GitHub</span>
                </a>
                <a 
                  href={`mailto:${BRAND.email}`} 
                  className="px-3 py-1.5 rounded bg-[#211720] border border-[#3A2934] text-[#F5EFF2] hover:border-[#D9A7B8] hover:text-[#B6FF59] transition-colors inline-flex items-center gap-1.5"
                  title="Send Direct Email"
                >
                  <Mail className="w-3.5 h-3.5 text-[#D9A7B8]" />
                  <span>Email</span>
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Bar: Copyright & Back to Top */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono">
            <div>
              © {new Date().getFullYear()} <span className="text-[#F5EFF2] font-semibold">Amna Jameel</span>. All rights reserved.
            </div>
            
            <div className="flex items-center gap-6">
              <span className="text-[#A99BA3]/60">Built with React &amp; Tailwind CSS</span>
              <a 
                href="#" 
                className="inline-flex items-center gap-1 text-[#D9A7B8] hover:text-[#B6FF59] transition-colors"
                title="Scroll to top"
              >
                <span>Back to top</span>
                <ArrowUp className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* ---------------- INTERACTIVE PROJECT DETAILS MODAL ---------------- */}
      {selectedProject && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-fade-in"
          onClick={() => setSelectedProject(null)}
        >
          <div 
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#1A1219] border border-[#A85D78]/60 rounded-2xl p-6 sm:p-8 shadow-2xl text-[#F5EFF2]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Close Button */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-5 right-5 p-2 rounded-lg bg-[#130D12] border border-[#3A2934] text-[#D9A7B8] hover:text-white hover:border-[#A85D78] transition-colors cursor-pointer"
              aria-label="Close Project Modal"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Project Header */}
            <div className="mb-6 pr-10">
              <div className="flex items-center gap-2.5 mb-2">
                <span className="text-xs font-mono font-bold text-[#B6FF59]">
                  PROJECT // {selectedProject.num}
                </span>
                <span className={`text-xs font-mono px-3 py-0.5 rounded border ${selectedProject.badgeColor}`}>
                  {selectedProject.badge}
                </span>
              </div>
              <h2 className="text-2xl sm:text-4xl font-heading font-extrabold text-[#F5EFF2] tracking-tight">
                {selectedProject.title}
              </h2>
              <p className="text-sm font-mono text-[#D9A7B8] mt-1">
                {selectedProject.tagline}
              </p>
            </div>

            {/* Project Visual / Thumbnail */}
            {selectedProject.image && (
              <div className="w-full rounded-xl overflow-hidden border border-[#3A2934] bg-[#130D12] mb-6 shadow-lg">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full max-h-[360px] object-cover object-top"
                />
              </div>
            )}

            {/* Project Description */}
            <div className="mb-6">
              <h4 className="text-xs font-mono uppercase tracking-wider text-[#D9A7B8] mb-2 font-semibold">
                Overview & Architecture:
              </h4>
              <p className="text-sm sm:text-base text-[#C9BDC4] leading-relaxed font-sans">
                {selectedProject.description}
              </p>
            </div>

            {/* Technologies */}
            <div className="mb-8">
              <h4 className="text-xs font-mono uppercase tracking-wider text-[#A99BA3] mb-3 font-semibold">
                Technologies Used:
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedProject.technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className="text-xs font-mono px-3 py-1.5 rounded bg-[#130D12] border border-[#3A2934] text-[#D9A7B8]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Actions: Direct Live Link and GitHub Link */}
            <div className="flex flex-wrap items-center gap-4 pt-6 border-t border-[#3A2934]">
              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg bg-[#A85D78] text-white text-sm font-heading font-semibold hover:bg-[#8D4660] transition-all shadow-lg shadow-[#A85D78]/25 hover:-translate-y-0.5"
                >
                  <span>Open Live Website</span>
                  <ExternalLink className="w-4 h-4 text-[#B6FF59]" />
                </a>
              )}

              {selectedProject.githubUrl && (
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg bg-[#211720] border border-[#3A2934] text-[#F5EFF2] text-sm font-heading font-semibold hover:border-[#D9A7B8] hover:text-[#B6FF59] transition-all shadow-lg hover:-translate-y-0.5"
                >
                  <Github className="w-4 h-4 text-[#D9A7B8]" />
                  <span>View Source Code</span>
                </a>
              )}

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="px-5 py-3 rounded-lg bg-[#130D12] border border-[#3A2934] text-[#F5EFF2] text-sm font-heading font-semibold hover:border-[#D9A7B8] transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
