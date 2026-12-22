import React, { useState, useEffect, useRef } from 'react';
// removed react-router-dom
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';

import { 
  ArrowRight, MapPin, Award, Phone, Home as HomeIcon, Monitor, 
  Building2, Layout, Film, MoveRight, ArrowUpRight, Instagram, Send, Heart, MessageCircle,
  ChevronDown, HelpCircle, Volume2, VolumeX, Play, Pause, Sparkles
} from 'lucide-react';
import { projectsData } from '../data/projectsData.js';
import { blogsData } from '../data/blogsData.js';
import PageTransition from '../components/PageTransition.jsx';
import RevealText from '../components/RevealText.jsx';
import Footer from '../components/Footer.jsx';
import { useLanguage } from '../i18n/useLanguage.js';

gsap.registerPlugin(ScrollTrigger);

const heroSlides = [
  {
    title: 'Flora 11',
    location: 'Morbi',
    img: '/Flora 11/F11 LV ELE 01.webp'
  },
  {
    title: 'Golden Heights',
    location: 'Morbi',
    img: '/Golden Heights/GH MB ELE 1.webp'
  },
  {
    title: 'Silver Heights',
    location: 'Morbi',
    img: '/Silver Heights/FL LV ELE 1.webp'
  },
  {
    title: 'Office Design',
    location: 'Morbi',
    img: '/Office Design/N.OFFICE ELE 01.webp'
  },
  {
    title: 'Sthapatya',
    location: 'Morbi',
    img: '/Sthapatya/ELEVATION 1.webp'
  },
  {
    title: 'Twin Tower',
    location: 'Morbi',
    img: '/Twin Tower/L1.webp'
  }
];

const serviceImages = [
  '/Silver Heights/FL LV ELE 1.webp',     // Interior Design
  '/Flora 11/F11 LV ELE 01.webp',         // 3D Interior Visualization
  '/Sthapatya/ELEVATION 1.webp',          // Architectural Visualization
  '/Golden Heights/GH MB ELE 1.webp',      // 3D Floor Plans
  '/Twin Tower/L1.webp'                   // Animation Walkthroughs
];

export default function Home() {
  const { t } = useLanguage();
  const currentPath = typeof window !== 'undefined' ? window.location.pathname : '/';
  const containerRef = useRef(null);
  const serviceIcons = [
    <HomeIcon aria-hidden="true" />,
    <Monitor aria-hidden="true" />,
    <Building2 aria-hidden="true" />,
    <Layout aria-hidden="true" />,
    <Film aria-hidden="true" />,
  ];

  const [isDesktop, setIsDesktop] = useState(typeof window !== 'undefined' ? window.innerWidth >= 768 : true);

  useEffect(() => {
    const mql = window.matchMedia('(min-width: 768px)');
    const onChange = (e) => setIsDesktop(e.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.hash) {
      setTimeout(() => {
        const target = window.location.hash;
        if (window.lenis) {
          window.lenis.scrollTo(target);
        } else {
          document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
        }
        // clear hash to prevent scrolling again on reload
        history.replaceState(null, null, ' ');
      }, 500);
    }
  }, []);

  // Form State
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });
  const [formStatus, setFormStatus] = useState('idle');

  // Hero Slider State
  const [heroIdx, setHeroIdx] = useState(0);
  const heroTimerRef = useRef(null);

  const resetHeroTimer = () => {
    if (heroTimerRef.current) clearInterval(heroTimerRef.current);
    heroTimerRef.current = setInterval(() => {
      setHeroIdx((prev) => (prev + 1) % heroSlides.length);
    }, 5500); // 5.5s autoplay interval
  };

  useEffect(() => {
    resetHeroTimer();
    return () => {
      if (heroTimerRef.current) clearInterval(heroTimerRef.current);
    };
  }, []);

  // Services Hover Preview State
  const [hoveredSvcIdx, setHoveredSvcIdx] = useState(null);
  const [openFaq, setOpenFaq] = useState(null);

  // Reel Video State
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    const nextMuted = !isMuted;
    videoRef.current.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.defaultMuted = true;
    video.muted = true;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    video.addEventListener('play', handlePlay);
    video.addEventListener('pause', handlePause);

    // Initial autoplay attempt
    const promise = video.play();
    if (promise !== undefined) {
      promise
        .then(() => setIsPlaying(true))
        .catch(() => {
          setIsPlaying(false);
        });
    }

    // Scroll-triggered play/pause via IntersectionObserver for instant response
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(video);

    return () => {
      video.removeEventListener('play', handlePlay);
      video.removeEventListener('pause', handlePause);
      observer.disconnect();
    };
  }, []);

  // Framer Motion Spring mouse tracker for Services Floating Preview
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 22, stiffness: 280, mass: 0.6 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);



  const scrollToSection = (e, target) => {
    if (e && typeof e.preventDefault === 'function') e.preventDefault();
    if (typeof window !== 'undefined') {
      if (window.lenis) {
        window.lenis.scrollTo(target);
      } else {
        document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  // ── Form Submission ──
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) return;

    setFormStatus('sending');
    
    try {
      const res = await fetch("https://formsubmit.co/ajax/4f46b0d29726ee32272aa2566fc3a788", {
        method: "POST",
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(formState)
      });
      
      if (res.ok) {
        setFormStatus('success');
        setTimeout(() => {
          setFormState({
            name: '',
            email: '',
            phone: '',
            service: '',
            message: ''
          });
          setFormStatus('idle');
        }, 4000);
      } else {
        console.error("Form submission failed");
        setFormStatus('idle');
      }
    } catch (error) {
      console.error("Form error:", error);
      setFormStatus('error');
    }
  };

  // ── GSAP ScrollTrigger Animations (Parallax & Pinning) ──
  useGSAP(() => {
    // 1. Hero Scroll Parallax
    const heroImg = document.querySelector('.hero-img');
    if (heroImg) {
      gsap.to(heroImg, {
        y: 80,
        scale: 1.08,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        }
      });
    }

    const heroLeft = document.querySelector('.hero-left');
    if (heroLeft) {
      gsap.to(heroLeft, {
        y: -50,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        }
      });
    }

    // 2. Parallax Section Transitions
    document.querySelectorAll('.section').forEach((section) => {
      const inner = section.querySelector('.container') || section;
      gsap.fromTo(inner,
        { y: 40 },
        {
          y: 0, ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'top 40%',
            scrub: true,
          }
        }
      );
    });

    // 3. Stat Counter Animation
    const counterElements = document.querySelectorAll('.count-n[data-target]');
    counterElements.forEach((el) => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top 80%',
        once: true,
        onEnter: () => {
          const target = +el.dataset.target;
          const duration = 1800;
          const t0 = performance.now();
          const tick = (now) => {
            const p = Math.min((now - t0) / duration, 1);
            el.textContent = Math.round((1 - Math.pow(1 - p, 3)) * target);
            if (p < 1) requestAnimationFrame(tick);
            else el.textContent = target;
          };
          requestAnimationFrame(tick);
        }
      });
    });

    // 4. Horizontal scroll section pinning
    const pin = document.getElementById('hPin');
    const track = document.getElementById('hTrack');
    if (pin && track) {
      const mm = gsap.matchMedia(containerRef);

      mm.add("(min-width: 768px)", () => {
        const getScrollAmount = () => {
          return track.scrollWidth - window.innerWidth;
        };

        const scrollDist = getScrollAmount();

        const hScrollTween = gsap.to(track, {
          x: () => -scrollDist,
          ease: 'none',
        });

        // Parallax depth: inner images counter-drift as track scrolls
        const projImages = track.querySelectorAll('.proj-img img');
        projImages.forEach((img) => {
          gsap.fromTo(img,
            { xPercent: 12 },
            {
              xPercent: -12,
              ease: 'none',
              scrollTrigger: {
                trigger: pin,
                start: 'top top',
                end: () => '+=' + scrollDist,
                scrub: true,
              }
            }
          );
        });

        ScrollTrigger.create({
          trigger: pin,
          pin: true,
          animation: hScrollTween,
          scrub: true, // Direct synchronization with smooth scroll (Lenis) to eliminate jerks
          end: () => '+=' + scrollDist,
          invalidateOnRefresh: true,
        });
      });

      mm.add("(max-width: 767px)", () => {
        // Reset any transforms so native CSS overflow-x takes over
        gsap.set(track, { clearProps: "transform" });
        const projImages = track.querySelectorAll('.proj-img img');
        gsap.set(projImages, { clearProps: "transform" });
      });

      ScrollTrigger.refresh();
    }

    // 5. Process Section Milestone Line Animations
    const processRows = containerRef.current?.querySelectorAll('.process-row');
    if (processRows) {
      processRows.forEach((row) => {
        ScrollTrigger.create({
          trigger: row,
          start: 'top 75%',
          onEnter: () => row.classList.add('active'),
          onLeaveBack: () => row.classList.remove('active'),
        });
      });
    }
  }, { scope: containerRef });

  return (
    <PageTransition>
      <main ref={containerRef}>


        {/* Skip link */}
        <a href="#main-content-section" className="skip-link" onClick={(e) => scrollToSection(e, '#main-content-section')}>
          {t.common.skipToContent}
        </a>

        {/* HERO */}
        <section className="hero" id="home" aria-label="Hero – Designing Interiors, Defining Elegance">
          <div className="hero-left">
            <p className="hero-eyebrow">
              <span className="eyebrow-inner" style={{ transform: 'none', opacity: 1 }}>
                {t.home.eyebrow}
              </span>
            </p>
            <h1 className="hero-title" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
              <RevealText text={t.home.heroLine1} delay={0.1} />{' '}
              <RevealText text={t.home.heroLine2} className="yellow-t" delay={0.3} />
            </h1>
            <p style={{ fontSize: 'clamp(0.95rem, 1.5vw, 1.15rem)', fontWeight: 400, color: 'var(--muted)', marginTop: '14px', marginBottom: '12px', letterSpacing: '0.02em', lineHeight: 1.5, fontFamily: 'var(--ff-body)', maxWidth: '540px' }}>
              {t.home.heroSubtitle}
            </p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="hero-actions"
            >
              <a href="#projects" onClick={(e) => scrollToSection(e, '#projects')} className="btn-dark" id="heroBtn1">
                <span>{t.home.ctaWork}</span>
                <ArrowRight className="icon-xs" aria-hidden="true" />
              </a>
              <a href="#contact" onClick={(e) => scrollToSection(e, '#contact')} className="btn-ghost" id="heroBtn2">
                {t.home.ctaStart}
              </a>
            </motion.div>
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="hero-location"
            >
              <MapPin className="icon-xs" aria-hidden="true" />
              <span>{t.common.morbiRajkot}</span>
            </motion.p>
          </div>
          <div className="hero-right">
            <motion.div 
              initial={{ clipPath: 'inset(0 0 100% 0)' }}
              animate={{ clipPath: 'inset(0 0 0% 0)' }}
              transition={{ duration: 1.5, ease: [0.19, 1, 0.22, 1] }}
              className="hero-img-frame" 
              id="heroFrame"
            >
              <div className="hero-img" style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden' }}>
                {heroSlides.map((slide, idx) => (
                  <motion.img
                    key={slide.img}
                    src={slide.img}
                    alt={`${slide.title} — ${slide.location} visualization`}
                    loading={idx === 0 ? "eager" : "lazy"}
                    fetchpriority={idx === 0 ? "high" : "auto"}
                    initial={{ opacity: 0, scale: 1.07 }}
                    animate={{
                      opacity: idx === heroIdx ? 1 : 0,
                      scale: idx === heroIdx ? 1.0 : 1.07,
                    }}
                    transition={{
                      opacity: { duration: 1.1, ease: [0.16, 1, 0.3, 1] },
                      scale: { duration: 6.0, ease: 'easeOut' },
                    }}
                    style={{
                      position: 'absolute',
                      inset: 0,
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      pointerEvents: idx === heroIdx ? 'auto' : 'none',
                    }}
                  />
                ))}
              </div>
              
              <div className="hero-img-badge" aria-hidden="true" style={{ overflow: 'hidden' }}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={heroIdx}
                    initial={{ y: 15, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -15, opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    style={{ display: 'flex', gap: '6px', alignItems: 'center' }}
                  >
                    <span>{heroSlides[heroIdx].title}</span>
                    <span>·</span>
                    <span>{heroSlides[heroIdx].location}</span>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Slider indicators */}
              <div className="hero-slider-nav" aria-label="Hero slider controls">
                {heroSlides.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setHeroIdx(idx);
                      resetHeroTimer();
                    }}
                    className={`hero-dot ${idx === heroIdx ? 'active' : ''}`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="hero-float-tag" 
              id="heroTag" 
              aria-hidden="true"
            >
              <Award className="icon-xs" aria-hidden="true" />
              <span>{t.home.floatTag}</span>
            </motion.div>
          </div>
          <div className="hero-bottom" aria-label="Studio statistics">
            <div className="hero-stat">
              <h3><span className="count-n" data-target="50">50</span><em>+</em></h3>
              <p>{t.home.stats.projects}</p>
            </div>
            <div className="hero-sep" aria-hidden="true"></div>
            <div className="hero-stat">
              <h3><span className="count-n" data-target="100">100</span><em>%</em></h3>
              <p>{t.home.stats.satisfaction}</p>
            </div>
            <div className="hero-sep" aria-hidden="true"></div>
            <div className="hero-stat">
              <h3>2</h3>
              <p>{t.home.stats.locations}</p>
            </div>
          </div>
        </section>

        {/* MARQUEE */}
        <div id="main-content-section" className="marquee-strip" aria-hidden="true">
          <div className="marquee-wrap">
            <div className="marquee-track">
              {t.home.marquee.map((item, idx) => (
                <React.Fragment key={idx}>
                  <span>{item}</span><span className="mdot">·</span>
                </React.Fragment>
              ))}
            </div>
            <div className="marquee-track" aria-hidden="true">
              {t.home.marquee.map((item, idx) => (
                <React.Fragment key={idx}>
                  <span>{item}</span><span className="mdot">·</span>
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>

        {/* ABOUT */}
        <section className="about section" id="about" aria-label="About the Studio">
          <div className="container">
            <div className="about-grid">
              <div className="about-visuals">
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 1.2, ease: [0.19, 1, 0.22, 1] }}
                  className="ab-img ab-img-1"
                >
                  <img 
                    src="/Sthapatya/ELEVATION 1.webp" 
                    alt="Sthapatya residential elevation design with modern architecture by Craft Design Studio" 
                    loading="eager" 
                    width="800" 
                    height="1000" 
                  />
                </motion.div>
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 1.2, delay: 0.2, ease: [0.19, 1, 0.22, 1] }}
                  className="ab-img ab-img-2"
                >
                  <img 
                    src="/Twin Tower/L1.webp" 
                    alt="Twin Tower luxury living room visualization with contemporary interiors" 
                    loading="eager" 
                    width="600" 
                    height="400" 
                  />
                </motion.div>
                <div className="ab-accent-box" aria-hidden="true">
                  <span className="ab-year">{t.home.est}</span>
                  <span className="ab-yr-num">2023</span>
                </div>
              </div>
              <div className="about-copy">
                <p className="label">{t.home.aboutLabel}</p>
                <h2 className="section-title" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                  <RevealText text={t.home.aboutLine1} delay={0.1} />
                  <RevealText text={t.home.aboutLine2} className="yellow-t" delay={0.2} />
                </h2>
                <motion.blockquote 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-10%' }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="about-quote"
                >
                  {t.home.aboutQuote}
                </motion.blockquote>
                <motion.p 
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-10%' }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  className="body-t"
                >
                  {t.home.aboutP1}
                </motion.p>
                <motion.p 
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-10%' }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="body-t"
                >
                  {t.home.aboutP2}
                </motion.p>
                <div className="founders">
                  <motion.div 
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-5%' }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="founder-card"
                  >
                    <div className="f-av">
                      <img src="/vhzala.webp" alt="Vishvarajsinh Zala — Co-Founder of Craft Design Studio" loading="lazy" width="72" height="72" />
                    </div>
                    <div className="f-info">
                      <h3>{t.common.founder1Name}</h3>
                      <span>{t.common.founder1Role}</span>
                      <a href="tel:+918758395671" className="f-phone" aria-label="Call Vishvarajsinh Zala at +91 87583 95671">
                        <Phone className="icon-xs" aria-hidden="true" />+91 87583 95671
                      </a>
                    </div>
                  </motion.div>
                  <motion.div 
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-5%' }}
                    transition={{ duration: 0.8, delay: 0.35 }}
                    className="founder-card"
                  >
                    <div className="f-av">
                      <img src="/yash.webp" alt="Yash Gharvaliya — Co-Founder of Craft Design Studio" loading="lazy" width="72" height="72" />
                    </div>
                    <div className="f-info">
                      <h3>{t.common.founder2Name}</h3>
                      <span>{t.common.founder2Role}</span>
                      <a href="tel:+918320695380" className="f-phone" aria-label="Call Yash Gharvaliya at +91 83206 95380">
                        <Phone className="icon-xs" aria-hidden="true" />+91 83206 95380
                      </a>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="services section section-cream" id="services" aria-label="Our Services">
          <div className="container">
            <div className="services-head">
              <div>
                <p className="label">{t.home.servicesLabel}</p>
                <h2 className="section-title">
                  <RevealText text={t.home.servicesTitle} delay={0.1} />
                </h2>
              </div>
              <p className="svc-sub">{t.home.servicesSub}</p>
            </div>
            <div className="svc-list" role="list">
              {t.home.services.map((svc, i) => (
                <motion.article 
                  key={svc.num} 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-5%' }}
                  transition={{ duration: 0.8, delay: i * 0.08 }}
                  className="svc-row" 
                  role="listitem"
                  onMouseEnter={() => setHoveredSvcIdx(i)}
                  onMouseLeave={() => setHoveredSvcIdx(null)}
                >
                  <div className="svc-left">
                    <span className="svc-n" aria-hidden="true">{svc.num}</span>
                    <div className="svc-icon-wrap" aria-hidden="true">{serviceIcons[i]}</div>
                  </div>
                  <div className="svc-mid">
                    <h3>{svc.title}</h3>
                    <p>{svc.text}</p>
                  </div>
                  <ul className="svc-tags" aria-label={`${svc.title} service features`}>
                    {svc.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </motion.article>
              ))}
            </div>
          </div>
          
          {/* Awwwards-style mouse following image preview follower */}
          {isDesktop && (
            <motion.div
              style={{
                position: 'fixed',
                left: smoothMouseX,
                top: smoothMouseY,
                pointerEvents: 'none',
                zIndex: 10,
                x: '-50%',
                y: '-50%',
              }}
            >
              <AnimatePresence>
                {hoveredSvcIdx !== null && (
                  <motion.div
                    initial={{ scale: 0, opacity: 0, rotate: -5 }}
                    animate={{ scale: 1, opacity: 1, rotate: 0 }}
                    exit={{ scale: 0, opacity: 0, rotate: 5 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    style={{
                      width: '280px',
                      height: '180px',
                      overflow: 'hidden',
                      borderRadius: '4px',
                      boxShadow: '0 24px 60px rgba(20,18,16,0.3)',
                      border: '1.5px solid #E8B84B',
                      background: '#141210'
                    }}
                  >
                    <img 
                      src={serviceImages[hoveredSvcIdx]} 
                      alt="Service category visualization preview" 
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </section>
 
        {/* CRAFT IN MOTION: EXECUTED LUXURY REEL */}
        <section className="reel-showcase section" id="execution" aria-label="On-Site Turnkey Execution">
          <div className="container">
            <div className="reel-grid">
              {/* Left Column: Narrative & Conversion */}
              <div className="reel-copy">
                <p className="label">{t.home.reelLabel}</p>
                <h2 className="section-title">
                  <RevealText text={t.home.reelLine1} delay={0.1} />
                  <RevealText text={t.home.reelLine2} className="yellow-t" delay={0.2} />
                </h2>
                <p className="body-t" style={{ marginTop: '22px' }}>
                  {t.home.reelBody}
                </p>
                
                <div className="reel-features">
                  {t.home.reelFeatures.map((feat, idx) => (
                    <div className="reel-feat-item" key={idx}>
                      <div className="feat-dot"></div>
                      <div>
                        <h4>{feat.title}</h4>
                        <p>{feat.text}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="reel-actions">
                  <a
                    href="https://wa.me/918758395671?text=Hi%20Craft%20Design%20Studio%2C%20I%20saw%20your%20living%20room%20execution%20reel%20and%20would%20like%20to%20consult%20for%20my%20space."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-dark"
                  >
                    <span>{t.home.reelWhatsapp}</span>
                    <ArrowRight className="icon-xs" aria-hidden="true" />
                  </a>
                  <a href="#projects" onClick={(e) => scrollToSection(e, '#projects')} className="btn-ghost">
                    {t.home.reelRenders}
                  </a>
                </div>
              </div>

              {/* Right Column: 9:16 Vertical Reel Player */}
              <div className="reel-player-wrapper">
                <div className="reel-ambient-glow" aria-hidden="true"></div>
                <div className="reel-phone-frame">
                  <div className="reel-video-container" onClick={togglePlay} role="region" aria-label="Video player">
                    <video
                      ref={videoRef}
                      src="/videos/craft-living-room-reel.mp4"
                      poster="/videos/craft-reel-poster.webp"
                      autoPlay
                      loop
                      muted={isMuted}
                      playsInline
                      preload="auto"
                      className="reel-video"
                      aria-label="Craft Design Studio living room turnkey execution walkthrough"
                    />

                    {/* Central Play Trigger when paused */}
                    {!isPlaying && (
                      <div className="reel-play-overlay" aria-hidden="true">
                        <Play size={26} fill="currentColor" />
                      </div>
                    )}

                    <div className="reel-controls">
                      <button
                        type="button"
                        onClick={togglePlay}
                        className="reel-btn"
                        aria-label={isPlaying ? 'Pause video' : 'Play video'}
                      >
                        {isPlaying ? <Pause size={16} /> : <Play size={16} />}
                      </button>

                      <button
                        type="button"
                        onClick={toggleMute}
                        className={`reel-btn reel-mute-btn ${!isMuted ? 'unmuted' : ''}`}
                        aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                      >
                        {isMuted ? (
                          <>
                            <VolumeX size={16} />
                            <span className="mute-hint">{t.home.tapForSound}</span>
                          </>
                        ) : (
                          <>
                            <Volume2 size={16} />
                            <span className="mute-hint">{t.home.soundOn}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURED PROJECTS — HORIZONTAL SCROLL WITH PINNED HEADING */}
        <section className="featured" id="projects" aria-label="Featured Projects">
          <div className="h-pin" id="hPin">
            <div className="featured-hd-wrapper">
              <div className="featured-hd">
                <div>
                  <p className="label">{t.home.portfolioLabel}</p>
                  <h2 className="section-title">
                    <RevealText text={t.home.featuredLine1} delay={0.1} />
                    <RevealText text={t.home.featuredLine2} className="yellow-t" delay={0.2} />
                  </h2>
                </div>
                <p className="scroll-cue">
                  <MoveRight className="icon-sm" aria-hidden="true" />&nbsp;{t.home.scrollCue}
                </p>
              </div>
            </div>
            
            <div className="h-track-container" style={{ overflow: 'visible', width: '100%' }}>
              <div className="h-track" id="hTrack" role="list" aria-label="Project gallery">
                {projectsData.map((proj, idx) => (
                  <a
                    key={proj.id}
                    className="proj-card"
                    href={`/project/${proj.id}/`}
                    role="listitem"
                    aria-label={`${proj.title} — ${proj.tag} project`}
                  >
                    <div className="proj-img">
                      <img src={proj.thumbnail} alt={`${proj.title} thumbnail`} loading="lazy" width="440" height="480" />
                      <div className="proj-img-overlay" aria-hidden="true"></div>
                    </div>
                    <div className="proj-meta">
                      <span className="proj-num" aria-hidden="true">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div className="proj-text">
                        <h3>{proj.title}</h3>
                        <p>{t.project.tags[proj.tag] || proj.tag}</p>
                      </div>
                      <div className="proj-arrow-wrap" aria-hidden="true">
                        <ArrowUpRight aria-hidden="true" />
                      </div>
                    </div>
                  </a>
                ))}
                {/* Right spacer to keep the last card from touching the right edge of the screen */}
                <div className="h-track-spacer" style={{ width: 'var(--pad-h)', flexShrink: 0 }} aria-hidden="true" />
              </div>
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section className="process section" id="process" aria-label="Our Design Process">
          <div className="container">
            <div className="process-hd">
              <p className="label">{t.home.processLabel}</p>
              <h2 className="section-title">
                <RevealText text={t.home.processTitle} delay={0.1} />
              </h2>
            </div>
            <div className="process-list" role="list">
              {t.home.processSteps.map((step, i) => (
                <motion.div 
                  key={step.num} 
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-5%' }}
                  transition={{ duration: 0.8, delay: i * 0.08 }}
                  className="process-row" 
                  role="listitem"
                >
                  <span className="proc-n" aria-hidden="true">{step.num}</span>
                  <div className="proc-line" aria-hidden="true">
                    <div className="proc-line-fill"></div>
                  </div>
                  <div className="proc-body">
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* LATEST INSIGHTS (SEO & Indexing Link Section) */}
        <section className="latest-insights section" id="insights" aria-label="Latest Design Insights">
          <div className="container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '50px' }} className="insights-head">
              <div>
                <p className="label">{t.home.insightsLabel}</p>
                <h2 className="section-title">
                  <RevealText text={t.home.insightsTitle} delay={0.1} />
                </h2>
              </div>
              <a href="/blog/" className="btn-dark" style={{ padding: '12px 24px', fontSize: '10px' }}>
                <span>{t.home.insightsAll}</span>
                <ArrowRight className="icon-xs" />
              </a>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px' }} className="insights-grid">
              {blogsData.slice(0, 3).map((blog, idx) => (
                <motion.article 
                  key={blog.slug}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  style={{ 
                    background: 'var(--bg-cream)', 
                    border: '1px solid var(--border)', 
                    borderRadius: '2px', 
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column'
                  }}
                  className="blog-card"
                >
                  <div style={{ position: 'relative', overflow: 'hidden', aspectRatio: '16/10' }}>
                    <a href={`/blog/${blog.slug}/`} style={{ display: 'block', width: '100%', height: '100%' }}>
                      <img 
                        src={blog.banner} 
                        alt={blog.title} 
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        className="zoom-hover-img"
                      />
                    </a>
                    <span style={{
                      position: 'absolute',
                      top: '16px',
                      left: '16px',
                      fontSize: '8px',
                      fontFamily: 'var(--ff-mono)',
                      padding: '4px 10px',
                      background: 'rgba(20,18,16,0.85)',
                      backdropFilter: 'blur(8px)',
                      color: '#fff',
                      borderRadius: '20px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.06em',
                      fontWeight: 500
                    }}>
                      {blog.category}
                    </span>
                  </div>
                  <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                    <div style={{ display: 'flex', gap: '10px', fontFamily: 'var(--ff-mono)', fontSize: '10px', color: 'var(--muted)', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                      <span>{blog.date}</span>
                      <span>·</span>
                      <span>{blog.readTime}</span>
                    </div>
                    <h3 style={{ fontFamily: 'var(--ff-display)', fontSize: '1.4rem', fontWeight: 400, color: 'var(--dark)', marginBottom: '12px', lineHeight: 1.3 }}>
                      <a href={`/blog/${blog.slug}/`} style={{ transition: 'color 0.3s' }} className="blog-title-link">
                        {blog.title}
                      </a>
                    </h3>
                    <p className="body-t" style={{ fontSize: '0.88rem', marginBottom: '20px', flexGrow: 1, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      {blog.excerpt}
                    </p>
                    <a href={`/blog/${blog.slug}/`} className="btn-ghost" style={{ marginTop: 'auto', padding: '8px 16px', fontSize: '10px', justifyContent: 'center', borderWidth: '1px' }}>
                      <span>{t.common.readInsight}</span>
                      <ArrowUpRight className="icon-xs" style={{ width: '12px', height: '12px' }} />
                    </a>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* INTERIOR DESIGN MORBI FAQ SECTION */}
        <section className="section section-cream" id="faq" aria-label="Frequently Asked Questions about Interior Design in Morbi">
          <div className="container" style={{ maxWidth: '960px' }}>
            <div style={{ textAlign: 'center', marginBottom: '60px' }}>
              <p className="label">{t.home.faqLabel}</p>
              <h2 className="section-title" style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.8rem)', marginBottom: '16px' }}>
                {t.home.faqTitlePrefix} <span className="yellow-t">{t.home.faqTitleHighlight}</span>
              </h2>
              <p className="body-t" style={{ maxWidth: '640px', margin: '0 auto', fontSize: '1rem', color: 'var(--muted)' }}>
                {t.home.faqSub}
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {t.home.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div 
                    key={idx}
                    style={{
                      background: 'var(--bg)',
                      border: '1px solid var(--border)',
                      borderRadius: '4px',
                      overflow: 'hidden',
                      transition: 'border-color 0.3s ease'
                    }}
                  >
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      style={{
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '24px 28px',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        textAlign: 'left',
                        gap: '16px'
                      }}
                      aria-expanded={isOpen}
                    >
                      <span style={{ fontFamily: 'var(--ff-display)', fontSize: '1.25rem', fontWeight: 500, color: 'var(--dark)' }}>
                        {faq.q}
                      </span>
                      <ChevronDown 
                        style={{ 
                          width: '20px', 
                          height: '20px', 
                          flexShrink: 0, 
                          color: 'var(--yellow)',
                          transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                          transition: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
                        }} 
                      />
                    </button>
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                          style={{ overflow: 'hidden' }}
                        >
                          <div style={{ padding: '0 28px 24px 28px', borderTop: '1px solid rgba(0,0,0,0.05)' }}>
                            <p className="body-t" style={{ fontSize: '0.98rem', lineHeight: '1.8', color: 'var(--muted)', paddingTop: '16px' }}>
                              {faq.a}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* INSTAGRAM GRID */}
        <section className="section" style={{ background: 'var(--bg)', paddingBottom: '0' }}>
          <div className="container ig-header">
            <div>
              <p className="label">{t.home.socialLabel}</p>
              <h2 className="section-title ig-title">{t.home.followPrefix} <span className="yellow-t">@craft_design_studio1</span></h2>
            </div>
            <a href="https://www.instagram.com/craft_design_studio1" target="_blank" rel="noopener noreferrer" className="btn-ghost" style={{ marginBottom: '12px' }}>
              <Instagram style={{ width: 16, height: 16, marginRight: 8 }} />
              <span>{t.home.followUs}</span>
            </a>
          </div>
          <div className="ig-grid">
            {[
              "/Flora 11/F11 LV ELE 05.webp",
              "/Golden Heights/GH MB 2 ELE 3.webp",
              "/Flora 11/MB 3 ELE 1.webp",
              "/Golden Heights/TR ELE 02.webp",
              "/Flora 11/F11 LV ELE 04.webp"
            ].map((img, i) => (
              <motion.a
                key={i}
                href="https://www.instagram.com/craft_design_studio1"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="ig-post"
                aria-label="View Instagram Post"
              >
                <img 
                  src={img} 
                  alt="Instagram Post" 
                />
                <div className="ig-overlay">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--bg)', fontWeight: '500' }}>
                    <Heart fill="currentColor" style={{ width: 24, height: 24 }} />
                    <span>{120 + i * 45}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--bg)', fontWeight: '500' }}>
                    <MessageCircle fill="currentColor" style={{ width: 24, height: 24 }} />
                    <span>{12 + i * 7}</span>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section className="contact section section-cream" id="contact" aria-label="Contact Us">
          <div className="container">
            <div className="contact-grid">
              <div className="contact-left">
                <p className="label">{t.home.contactLabel}</p>
                <h2 className="section-title" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                  <RevealText text={t.home.contactLine1} delay={0.1} />
                  <RevealText text={t.home.contactLine2} delay={0.2} />
                  <RevealText text={t.home.contactLine3} className="yellow-t" delay={0.3} />
                </h2>
                <p className="body-t">{t.home.contactSub}</p>

                <div className="c-locations">
                  <address className="c-loc">
                    <div className="c-loc-icon" aria-hidden="true">
                      <MapPin aria-hidden="true" />
                    </div>
                    <div>
                      <h3>{t.common.morbiStudio}</h3>
                      <p>{t.common.morbiAddressLine1}<br />{t.common.morbiAddressLine2}<br />{t.common.morbiAddressLine3}</p>
                      <p style={{ marginTop: '6px', fontSize: '0.85rem', opacity: 0.8 }}>{t.common.hoursShort}</p>
                    </div>
                  </address>
                  <address className="c-loc">
                    <div className="c-loc-icon" aria-hidden="true">
                      <MapPin aria-hidden="true" />
                    </div>
                    <div>
                      <h3>{t.common.rajkotStudio}</h3>
                      <p>{t.common.rajkotAddressLine1}<br />{t.common.rajkotAddressLine2}</p>
                    </div>
                  </address>
                </div>

                <div className="c-persons">
                  <div className="c-person">
                    <span>{t.common.founder1Name}</span>
                    <a href="tel:+918758395671" aria-label="Call Vishvarajsinh Zala">
                      <Phone className="icon-xs" aria-hidden="true" />+91 87583 95671
                    </a>
                  </div>
                  <div className="c-person">
                    <span>{t.common.founder2Name}</span>
                    <a href="tel:+918320695380" aria-label="Call Yash Gharvaliya">
                      <Phone className="icon-xs" aria-hidden="true" />+91 83206 95380
                    </a>
                  </div>
                </div>

                <a href="https://instagram.com/craft_design_studio1" target="_blank" rel="noopener noreferrer" className="ig-link" aria-label="Follow Craft The Design Studio on Instagram">
                  <Instagram aria-hidden="true" />
                  <span>@craft_design_studio1</span>
                </a>
              </div>

              <div className="contact-right">
                <form className="c-form" id="contactForm" onSubmit={handleFormSubmit} aria-label="Contact form">
                  <div className="form-row">
                    <div className="form-g">
                      <label htmlFor="fname">{t.form.name}</label>
                      <input
                        type="text"
                        id="fname"
                        name="name"
                        placeholder={t.form.namePlaceholder}
                        required
                        value={formState.name}
                        onChange={handleInputChange}
                        autoComplete="name"
                      />
                    </div>
                    <div className="form-g">
                      <label htmlFor="femail">{t.form.email}</label>
                      <input
                        type="email"
                        id="femail"
                        name="email"
                        placeholder={t.form.emailPlaceholder}
                        required
                        value={formState.email}
                        onChange={handleInputChange}
                        autoComplete="email"
                      />
                    </div>
                  </div>
                  <div className="form-g">
                    <label htmlFor="fphone">{t.form.phone}</label>
                    <input
                      type="tel"
                      id="fphone"
                      name="phone"
                      placeholder={t.form.phonePlaceholder}
                      value={formState.phone}
                      onChange={handleInputChange}
                      autoComplete="tel"
                    />
                  </div>
                  <div className="form-g">
                    <label htmlFor="fservice">{t.form.service}</label>
                    <select
                      id="fservice"
                      name="service"
                      value={formState.service}
                      onChange={handleInputChange}
                    >
                      <option value="">{t.form.servicePlaceholder}</option>
                      {t.form.serviceOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-g">
                    <label htmlFor="fmsg">{t.form.brief}</label>
                    <textarea
                      id="fmsg"
                      name="message"
                      rows="5"
                      placeholder={t.form.briefPlaceholder}
                      required
                      value={formState.message}
                      onChange={handleInputChange}
                    ></textarea>
                  </div>
                  <button type="submit" className="btn-dark btn-form" id="submitBtn" disabled={formStatus !== 'idle'}>
                    <span>
                      {formStatus === 'idle' && t.form.send}
                      {formStatus === 'sending' && t.form.sending}
                      {formStatus === 'success' && t.form.sentShort}
                    </span>
                    {formStatus === 'idle' && <Send className="icon-xs" aria-hidden="true" />}
                  </button>
                  <p
                    className="form-ok"
                    id="formOk"
                    role="alert"
                    style={{ display: formStatus === 'success' ? 'block' : 'none' }}
                  >
                    {t.form.successNote}
                  </p>
                </form>
              </div>
            </div>
          </div>
        </section>
        
        {/* Standard Full Footer */}
        <Footer />
      </main>
    </PageTransition>
  );
}
