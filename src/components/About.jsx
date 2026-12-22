import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import RevealText from './RevealText.jsx';
import { useLanguage } from '../i18n/useLanguage.js';

export default function About() {
  const { t } = useLanguage();
  return (
    <main className="page-main">
      {/* Hero Section */}
      <section className="about-hero section page-hero">
        <div className="container">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="label"
          >
            {t.about.heroLabel}
          </motion.div>
          
          <h1 className="section-title" style={{ maxWidth: '1000px', marginTop: '1rem', marginBottom: '2rem' }}>
            <RevealText text={t.about.heroLine1} delay={0.1} />
            <RevealText text={t.about.heroLine2} className="yellow-t" delay={0.2} />
            <RevealText text={t.about.heroLine3} delay={0.3} />
            <RevealText text={t.about.heroLine4} delay={0.4} />
          </h1>
        </div>
      </section>

      {/* Intro Section */}
      <section className="about-intro section" style={{ paddingTop: '40px' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 400px), 1fr))', gap: '80px', alignItems: 'start' }}>
          
          <div className="about-text-content">
            <h2 className="section-title" style={{ fontSize: 'clamp(2rem, 3vw, 2.5rem)', marginBottom: '2rem' }}>
              {t.about.foundationTitle}
            </h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="body-t" 
              style={{ fontSize: '1.1rem', marginBottom: '1.5rem', opacity: 0.9 }}
            >
              {t.about.foundationP1}
            </motion.p>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="body-t" 
              style={{ fontSize: '1.1rem', marginBottom: '2rem', opacity: 0.9 }}
            >
              {t.about.foundationP2}
            </motion.p>
          </div>

          <div className="about-image-grid" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              style={{ overflow: 'hidden', borderRadius: '16px' }}
            >
              <img 
                src="/Flora 11/F11 LV ELE 01.webp" 
                alt="Luxury interior design by Craft The Design Studio" 
                style={{ width: '100%', objectFit: 'cover', aspectRatio: '4/3', transition: 'transform 0.5s' }}
                loading="eager" 
                fetchpriority="high"
                onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'}
                onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
              />
            </motion.div>
            
            <div className="about-img-grid">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                style={{ overflow: 'hidden', borderRadius: '16px' }}
              >
                <img 
                  src="/Golden Heights/GH MB 2 ELE 3.webp" 
                  alt="Bedroom interior design" 
                  style={{ width: '100%', objectFit: 'cover', aspectRatio: '1/1', transition: 'transform 0.5s' }}
                  loading="lazy" 
                  onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'}
                  onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
                style={{ overflow: 'hidden', borderRadius: '16px' }}
              >
                <img 
                  src="/Silver Heights/FL LV ELE 6.webp" 
                  alt="Living room modern interior" 
                  style={{ width: '100%', objectFit: 'cover', aspectRatio: '1/1', transition: 'transform 0.5s' }}
                  loading="lazy" 
                  onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'}
                  onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Founders Section */}
      <section className="founders-section section" style={{ background: 'var(--bg-cream)', marginTop: '60px' }}>
        <div className="container">
          <div className="label">{t.about.teamLabel}</div>
          <h2 className="section-title" style={{ marginBottom: '4rem' }}>
            <RevealText text={t.about.foundersTitle} delay={0.1} />
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 350px), 1fr))', gap: '40px' }}>
            
            {/* Founder 1 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="founder-card-box"
              style={{ background: 'var(--bg)', borderRadius: '2px', border: '1px solid var(--border-2)', position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', transition: 'border-color 0.3s, transform 0.3s' }}
              onMouseOver={e => { e.currentTarget.style.borderColor = 'var(--yellow)'; e.currentTarget.style.transform = 'translateY(-6px)'; }}
              onMouseOut={e => { e.currentTarget.style.borderColor = 'var(--border-2)'; e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              <div style={{ width: '120px', height: '120px', borderRadius: '50%', overflow: 'hidden', marginBottom: '24px', border: '2px solid var(--yellow)', flexShrink: 0 }}>
                <img src="/vhzala.webp" alt="Vishvarajsinh Zala" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <h3 style={{ fontFamily: 'var(--ff-display)', fontSize: '32px', fontWeight: '400', color: 'var(--dark)' }}>{t.common.founder1Name}</h3>
              <p style={{ fontFamily: 'var(--ff-mono)', fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--yellow)', marginTop: '8px', marginBottom: '24px' }}>{t.common.founder1Role}</p>
              <p className="body-t" style={{ fontSize: '1.05rem' }}>{t.about.founder1Bio}</p>
            </motion.div>

            {/* Founder 2 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="founder-card-box"
              style={{ background: 'var(--bg)', borderRadius: '2px', border: '1px solid var(--border-2)', position: 'relative', overflow: 'hidden', display: 'flex', flexDirection: 'column', transition: 'border-color 0.3s, transform 0.3s' }}
              onMouseOver={e => { e.currentTarget.style.borderColor = 'var(--yellow)'; e.currentTarget.style.transform = 'translateY(-6px)'; }}
              onMouseOut={e => { e.currentTarget.style.borderColor = 'var(--border-2)'; e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              <div style={{ width: '120px', height: '120px', borderRadius: '50%', overflow: 'hidden', marginBottom: '24px', border: '2px solid var(--yellow)', flexShrink: 0 }}>
                <img src="/yash.webp" alt="Yash Gharvaliya" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <h3 style={{ fontFamily: 'var(--ff-display)', fontSize: '32px', fontWeight: '400', color: 'var(--dark)' }}>{t.common.founder2Name}</h3>
              <p style={{ fontFamily: 'var(--ff-mono)', fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--yellow)', marginTop: '8px', marginBottom: '24px' }}>{t.common.founder2Role}</p>
              <p className="body-t" style={{ fontSize: '1.05rem' }}>{t.about.founder2Bio}</p>
            </motion.div>

          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section" style={{ background: 'var(--dark)', color: 'var(--bg)', textAlign: 'center' }}>
        <div className="container">
          <h2 className="section-title" style={{ color: 'var(--bg)' }}>
            <RevealText text={t.about.ctaLine1} delay={0.1} />
            <RevealText text={t.about.ctaLine2} className="yellow-t" delay={0.2} />
          </h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.5 }}
            className="body-t" 
            style={{ maxWidth: '600px', margin: '1.5rem auto 3rem', color: 'rgba(255,255,255,0.7)', fontSize: '1.1rem' }}
          >
            {t.about.ctaSub}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            <a href="/contact/" className="btn-dark" style={{ background: 'var(--yellow)', color: 'var(--dark)' }}>
              <span>{t.about.ctaBtn}</span>
              <ArrowRight className="icon-xs" />
            </a>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
