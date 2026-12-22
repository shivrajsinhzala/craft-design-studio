import React from 'react';
import { ArrowRight, MapPin, Phone, CheckCircle2, Building2, Eye, Layers } from 'lucide-react';
import { useLanguage } from '../i18n/useLanguage.js';

export default function RajkotPage({ featuredProjects = [], rajkotBlogs = [] }) {
  const { t } = useLanguage();
  const r = t.rajkot;
  const cardIcons = [
    <Building2 style={{ width: '32px', height: '32px', color: 'var(--yellow)', marginBottom: '20px' }} aria-hidden="true" />,
    <Layers style={{ width: '32px', height: '32px', color: 'var(--yellow)', marginBottom: '20px' }} aria-hidden="true" />,
    <Eye style={{ width: '32px', height: '32px', color: 'var(--yellow)', marginBottom: '20px' }} aria-hidden="true" />,
  ];

  return (
    <main style={{ paddingTop: '140px', background: 'var(--bg)', minHeight: '100vh' }}>
      {/* HERO SECTION */}
      <section className="container" style={{ marginBottom: '80px' }}>
        <nav aria-label="Breadcrumb" style={{ marginBottom: '24px', fontFamily: 'var(--ff-mono)', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--muted)' }}>
          <a href="/" style={{ color: 'var(--muted)', textDecoration: 'none' }}>{t.common.home}</a>
          <span style={{ margin: '0 8px' }}>/</span>
          <span style={{ color: 'var(--yellow)' }}>{r.breadcrumb}</span>
        </nav>

        <div style={{ maxWidth: '900px' }}>
          <p className="label" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <MapPin style={{ width: '14px', height: '14px', color: 'var(--yellow)' }} aria-hidden="true" />
            {r.locationEyebrow}
          </p>
          <h1 className="section-title" style={{ fontSize: 'clamp(2.6rem, 5.5vw, 4.6rem)', fontWeight: 300, lineHeight: 1.15, marginBottom: '24px' }}>
            {r.heroPrefix} <span className="yellow-t">{r.heroCity}</span>
          </h1>
          <p className="body-t" style={{ fontSize: '1.15rem', lineHeight: 1.8, color: 'var(--muted)', maxWidth: '760px', marginBottom: '36px' }}>
            {r.heroBody}
          </p>
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <a href="/contact/" className="btn-dark" style={{ padding: '14px 28px', fontSize: '11px' }}>
              <span>{r.ctaConsult}</span>
              <ArrowRight style={{ width: '14px', height: '14px' }} aria-hidden="true" />
            </a>
            <a href="tel:+918758395671" className="btn-ghost" style={{ padding: '14px 24px', fontSize: '11px' }}>
              <Phone style={{ width: '14px', height: '14px', marginRight: '6px' }} aria-hidden="true" />
              <span>{r.ctaCall}</span>
            </a>
          </div>
        </div>
      </section>

      {/* KEY STATS STRIP */}
      <section style={{ background: 'var(--bg-cream)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', padding: '48px 0', marginBottom: '100px' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '32px', textAlign: 'center' }}>
          <div>
            <div style={{ fontFamily: 'var(--ff-display)', fontSize: '3rem', color: 'var(--dark)', fontWeight: 500 }}>50+</div>
            <p style={{ fontFamily: 'var(--ff-mono)', fontSize: '11px', textTransform: 'uppercase', color: 'var(--muted)', marginTop: '6px' }}>{r.stat1Label}</p>
          </div>
          <div>
            <div style={{ fontFamily: 'var(--ff-display)', fontSize: '3rem', color: 'var(--dark)', fontWeight: 500 }}>100%</div>
            <p style={{ fontFamily: 'var(--ff-mono)', fontSize: '11px', textTransform: 'uppercase', color: 'var(--muted)', marginTop: '6px' }}>{r.stat2Label}</p>
          </div>
          <div>
            <div style={{ fontFamily: 'var(--ff-display)', fontSize: '3rem', color: 'var(--dark)', fontWeight: 500 }}>{r.stat3Val}</div>
            <p style={{ fontFamily: 'var(--ff-mono)', fontSize: '11px', textTransform: 'uppercase', color: 'var(--muted)', marginTop: '6px' }}>{r.stat3Label}</p>
          </div>
          <div>
            <div style={{ fontFamily: 'var(--ff-display)', fontSize: '3rem', color: 'var(--dark)', fontWeight: 500 }}>{r.stat4Val}</div>
            <p style={{ fontFamily: 'var(--ff-mono)', fontSize: '11px', textTransform: 'uppercase', color: 'var(--muted)', marginTop: '6px' }}>{r.stat4Label}</p>
          </div>
        </div>
      </section>

      {/* EDITORIAL CONTENT */}
      <section className="container" style={{ marginBottom: '120px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '64px', alignItems: 'center' }}>
          <div>
            <p className="label">{r.advLabel}</p>
            <h2 className="section-title" style={{ fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', marginBottom: '24px', lineHeight: 1.2 }}>
              {r.advTitlePrefix} <span className="yellow-t">{r.advTitleHighlight}</span>
            </h2>
            <p className="body-t" style={{ marginBottom: '20px', lineHeight: 1.8, fontSize: '1.05rem' }}>
              {r.advP1}
            </p>
            <p className="body-t" style={{ marginBottom: '32px', lineHeight: 1.8, fontSize: '1.05rem' }}>
              {r.advP2}
            </p>

            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {r.bullets.map((bullet, idx) => (
                <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '12px', fontFamily: 'var(--ff-body)', color: 'var(--dark)' }}>
                  <CheckCircle2 style={{ width: '18px', height: '18px', color: 'var(--yellow)', flexShrink: 0 }} aria-hidden="true" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          <div style={{ borderRadius: '4px', overflow: 'hidden', border: '1px solid var(--border)' }}>
            <img
              src="/Twin Tower/L1.webp"
              alt="Interior design project in Rajkot by Craft The Design Studio"
              style={{ width: '100%', height: 'auto', display: 'block', objectFit: 'cover' }}
            />
          </div>
        </div>
      </section>

      {/* CORE SERVICES IN RAJKOT */}
      <section style={{ background: 'var(--bg-cream)', padding: '100px 0', marginBottom: '120px', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <p className="label">{r.svcLabel}</p>
            <h2 className="section-title" style={{ fontSize: 'clamp(2.2rem, 4vw, 3.4rem)' }}>
              {r.svcTitle}
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
            {r.svcCards.map((card, idx) => (
              <div key={idx} style={{ background: 'var(--bg)', padding: '36px', border: '1px solid var(--border)', borderRadius: '4px' }}>
                {cardIcons[idx]}
                <h3 style={{ fontFamily: 'var(--ff-display)', fontSize: '1.6rem', marginBottom: '14px', color: 'var(--dark)' }}>{card.title}</h3>
                <p className="body-t" style={{ fontSize: '0.95rem', lineHeight: 1.7, color: 'var(--muted)' }}>
                  {card.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PORTFOLIO */}
      <section className="container" style={{ marginBottom: '120px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '48px', flexWrap: 'wrap', gap: '20px' }}>
          <div>
            <p className="label">{r.portLabel}</p>
            <h2 className="section-title" style={{ fontSize: 'clamp(2.2rem, 4vw, 3.4rem)' }}>
              {r.portTitlePrefix} <span className="yellow-t">{r.portTitleHighlight}</span>
            </h2>
          </div>
          <a href="/#projects" className="btn-ghost" style={{ padding: '10px 20px', fontSize: '11px' }}>
            <span>{r.portBtn}</span>
            <ArrowRight style={{ width: '12px', height: '12px', marginLeft: '6px' }} aria-hidden="true" />
          </a>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '32px' }}>
          {featuredProjects.map((project) => (
            <article key={project.id} style={{ background: 'var(--bg-cream)', border: '1px solid var(--border)', borderRadius: '4px', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              <div style={{ position: 'relative', aspectRatio: '16/10', overflow: 'hidden' }}>
                <a href={`/project/${project.id}/`} style={{ display: 'block', width: '100%', height: '100%' }}>
                  <img
                    src={project.banner}
                    alt={`${project.title} - Interior Design by Craft The Design Studio`}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.8s ease' }}
                    className="zoom-hover-img"
                  />
                </a>
                <span style={{ position: 'absolute', top: '16px', left: '16px', fontSize: '9px', fontFamily: 'var(--ff-mono)', padding: '4px 10px', background: 'rgba(20,18,16,0.85)', color: '#fff', borderRadius: '20px', textTransform: 'uppercase' }}>
                  {project.location}
                </span>
              </div>
              <div style={{ padding: '24px' }}>
                <p style={{ fontFamily: 'var(--ff-mono)', fontSize: '10px', textTransform: 'uppercase', color: 'var(--yellow)', marginBottom: '8px' }}>
                  {t.project.tags[project.tag] || project.tag}
                </p>
                <h3 style={{ fontFamily: 'var(--ff-display)', fontSize: '1.5rem', marginBottom: '12px', color: 'var(--dark)' }}>
                  <a href={`/project/${project.id}/`} style={{ color: 'inherit', textDecoration: 'none' }}>{project.title}</a>
                </h3>
                <p className="body-t" style={{ fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '20px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                  {project.description}
                </p>
                <a href={`/project/${project.id}/`} className="btn-ghost" style={{ padding: '8px 16px', fontSize: '10px', width: '100%', justifyContent: 'center' }}>
                  <span>{r.exploreProject}</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* RAJKOT SEO BLOG GUIDES */}
      {rajkotBlogs.length > 0 && (
        <section style={{ background: 'var(--bg-cream)', padding: '80px 0', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', marginBottom: '120px' }}>
          <div className="container">
            <div style={{ marginBottom: '40px' }}>
              <p className="label">{r.guidesLabel}</p>
              <h2 className="section-title" style={{ fontSize: 'clamp(2rem, 3.5vw, 2.8rem)' }}>
                {r.guidesTitle}
              </h2>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
              {rajkotBlogs.map((b) => (
                <a
                  key={b.slug}
                  href={`/blog/${b.slug}/`}
                  style={{ display: 'block', background: 'var(--bg)', padding: '24px', border: '1px solid var(--border)', borderRadius: '4px', textDecoration: 'none', transition: 'border-color 0.3s ease' }}
                >
                  <p style={{ fontFamily: 'var(--ff-mono)', fontSize: '10px', color: 'var(--yellow)', textTransform: 'uppercase', marginBottom: '8px' }}>{b.category}</p>
                  <h3 style={{ fontFamily: 'var(--ff-display)', fontSize: '1.25rem', color: 'var(--dark)', lineHeight: 1.35, marginBottom: '10px' }}>{b.title}</h3>
                  <span style={{ fontFamily: 'var(--ff-mono)', fontSize: '10px', color: 'var(--muted)', textTransform: 'uppercase' }}>{t.common.readGuide} →</span>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* STUDIO ADDRESS & CONTACT CTA */}
      <section className="container" style={{ marginBottom: '120px' }}>
        <div style={{ background: 'var(--dark)', color: '#fff', padding: 'clamp(40px, 6vw, 70px)', borderRadius: '4px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '48px', alignItems: 'center' }}>
          <div>
            <p className="label" style={{ color: 'var(--yellow)' }}>{r.visitLabel}</p>
            <h2 className="section-title" style={{ color: '#fff', fontSize: 'clamp(2rem, 3.5vw, 3rem)', marginBottom: '20px' }}>
              {r.visitTitle}
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.8, marginBottom: '24px' }}>
              {r.visitBody}
            </p>
            <address style={{ fontStyle: 'normal', color: 'rgba(255,255,255,0.9)', lineHeight: 1.7, marginBottom: '28px' }}>
              <strong>Craft The Design Studio</strong><br />
              {t.common.rajkotAddressLine1}<br />
              {t.common.rajkotAddressLine2Pin}
            </address>
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              <a href="tel:+918758395671" className="btn-dark" style={{ background: 'var(--yellow)', color: 'var(--dark)', borderColor: 'var(--yellow)', padding: '12px 24px', fontSize: '11px' }}>
                <span>{r.ctaCall}</span>
              </a>
              <a href="/contact/" className="btn-ghost" style={{ color: '#fff', borderColor: 'rgba(255,255,255,0.3)', padding: '12px 24px', fontSize: '11px' }}>
                <span>{r.sendEnquiry}</span>
              </a>
            </div>
          </div>

          <div style={{ background: 'rgba(255,255,255,0.05)', padding: '32px', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '4px' }}>
            <h3 style={{ fontFamily: 'var(--ff-display)', fontSize: '1.6rem', marginBottom: '16px', color: '#fff' }}>{r.operatingHours}</h3>
            <p style={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.8, marginBottom: '16px' }}>
              {t.common.hoursLong}
            </p>
            <p style={{ fontFamily: 'var(--ff-mono)', fontSize: '11px', textTransform: 'uppercase', color: 'var(--yellow)', marginBottom: '8px' }}>{r.emailLabel}</p>
            <p style={{ color: '#fff', marginBottom: '20px' }}>hello@craftdesignstudio.in</p>
            <a
              href="/"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--yellow)', fontFamily: 'var(--ff-mono)', fontSize: '11px', textTransform: 'uppercase', textDecoration: 'none' }}
            >
              <span>{r.morbiHqLink}</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
