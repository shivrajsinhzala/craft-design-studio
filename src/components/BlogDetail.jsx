import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import * as Lucide from 'lucide-react';
import PageTransition from '../components/PageTransition.jsx';
import Footer from '../components/Footer.jsx';
import { useLanguage } from '../i18n/useLanguage.js';

export default function BlogDetail({ blog, prevBlog, nextBlog, relatedBlogs }) {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const shareUrl = `https://craftdesignstudio.in/blog/${blog?.slug || ''}/`;
  const shareTitle = blog?.title || 'Craft The Design Studio';

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: shareTitle, url: shareUrl });
      } catch {}
    } else {
      handleCopyLink();
    }
  };

  // Scroll Progress Bar Tracker
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    window.scrollTo(0, 0);
    if (window.lenis) {
      window.lenis.scrollTo(0, { immediate: true });
    }
  }, [blog]);

  if (!blog) {
    return (
      <div className="container" style={{ padding: '200px var(--pad-h)', textAlign: 'center' }}>
        <h2 className="section-title">{t.blog.notFoundTitle}</h2>
        <p className="body-t" style={{ marginTop: '20px' }}>
          {t.blog.notFoundText}
        </p>
        <a href="/blog/" className="btn-dark" style={{ marginTop: '20px' }}>
          {t.blog.backToInsights}
        </a>
      </div>
    );
  }

  return (
    <PageTransition>
      <div>
        {/* Scroll Progress Bar */}
        <motion.div 
          style={{ 
            scaleX, 
            position: 'fixed', 
            top: 0, 
            left: 0, 
            right: 0, 
            height: '4px', 
            background: 'var(--yellow)', 
            transformOrigin: '0%', 
            zIndex: 9999 
          }} 
        />

        {/* HERO */}
        <div className="proj-hero" style={{ height: '70vh' }}>
          <div className="proj-hero-bg">
            <motion.img 
              initial={{ scale: 1.12 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
              src={blog.banner} 
              alt={blog.title} 
              fetchpriority="high" 
            />
          </div>
          <div className="proj-hero-overlay" aria-hidden="true" style={{ opacity: 0.75 }}></div>
          <div className="blog-hero-content">
            <motion.div 
              initial={{ y: 15, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              style={{ display: 'flex', gap: '12px', alignItems: 'center', justifyContent: 'center', marginBottom: '14px', fontFamily: 'var(--ff-mono)', fontSize: '11px', letterSpacing: '0.12em', color: 'var(--yellow)', textTransform: 'uppercase' }}
            >
              <span>{blog.date}</span>
              <span>·</span>
              <span>{blog.readTime}</span>
            </motion.div>
            <motion.h1 
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1.0, delay: 0.3 }}
              className="proj-hero-title"
              style={{ fontSize: 'clamp(2.2rem, 6vw, 4rem)', maxWidth: '900px', margin: '0 auto 16px auto', textShadow: '0 4px 24px rgba(20,18,16,0.3)' }}
            >
              {blog.title}
            </motion.h1>
            <motion.p 
              initial={{ y: 15, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="proj-hero-meta"
            >
              {t.common.by} {blog.author}
            </motion.p>
          </div>
        </div>

        {/* BREADCRUMB */}
        <motion.nav 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="proj-breadcrumb" 
          aria-label="Breadcrumb"
        >
          <a href="/">{t.common.home}</a>
          <Lucide.ChevronRight aria-hidden="true" />
          <a href="/blog/">{t.common.insights}</a>
          <Lucide.ChevronRight aria-hidden="true" />
          <span aria-current="page" style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '180px' }}>{blog.title}</span>
        </motion.nav>

        {/* ARTICLE BODY */}
        <section className="container" style={{ padding: '60px var(--pad-h) 80px var(--pad-h)', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          {t.blog.englishArticleNote && (
            <p style={{ maxWidth: '740px', width: '100%', marginBottom: '24px', padding: '12px 16px', background: 'var(--bg-cream)', border: '1px solid var(--border)', borderRadius: '4px', fontSize: '0.88rem', color: 'var(--muted)' }}>
              {t.blog.englishArticleNote}
            </p>
          )}
          <article 
            className="blog-content-body"
            style={{ 
              maxWidth: '740px', 
              width: '100%',
              fontFamily: 'var(--ff-body)',
              fontSize: '1.02rem',
              lineHeight: '1.9',
              color: 'var(--muted)'
            }}
            dangerouslySetInnerHTML={{ __html: blog.content }}
          />

          {/* SHARE ARTICLE BAR */}
          <div className="blog-share-bar" style={{ maxWidth: '740px', width: '100%' }} aria-label="Share this article">
            <span className="blog-share-label">{t.blog.shareLabel}</span>
            <div className="blog-share-actions">
              <a
                href={`https://wa.me/?text=${encodeURIComponent(`${shareTitle} — ${shareUrl}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="blog-share-btn"
              >
                <Lucide.MessageCircle size={13} aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="blog-share-btn"
              >
                <Lucide.Linkedin size={13} aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareTitle)}&url=${encodeURIComponent(shareUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="blog-share-btn"
              >
                <Lucide.Share2 size={13} aria-hidden="true" />
                <span>X / Twitter</span>
              </a>
              <button type="button" onClick={handleCopyLink} className="blog-share-btn">
                {copied ? <Lucide.Check size={13} aria-hidden="true" /> : <Lucide.Link2 size={13} aria-hidden="true" />}
                <span>{copied ? t.blog.copied : t.blog.copyLink}</span>
              </button>
              <button type="button" onClick={handleNativeShare} className="blog-share-btn" aria-label="Share via device">
                <Lucide.Send size={13} aria-hidden="true" />
                <span>{t.blog.share}</span>
              </button>
            </div>
          </div>
        </section>

        {/* NAVIGATION */}
        {(prevBlog || nextBlog) && (
          <motion.nav 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="proj-nav-bar" 
            aria-label="Article navigation"
            style={{ borderBottom: '1px solid var(--border)', paddingBottom: '40px', marginBottom: '0' }}
          >
            <div className="proj-nav-prev">
              {prevBlog ? (
                <a href={`/blog/${prevBlog.slug}/`} className="proj-nav-link" style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', textAlign: 'left' }}>
                  <Lucide.ArrowLeft aria-hidden="true" style={{ flexShrink: 0 }} />
                  <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                    <span style={{ fontSize: '9px', opacity: 0.5, letterSpacing: '0.05em' }}>{t.blog.prevArticle}</span>
                    <span style={{ fontSize: '12px', fontWeight: 500, color: 'var(--dark)', marginTop: '4px', display: '-webkit-box', WebkitLineClamp: 1, WebkitBoxOrient: 'vertical', overflow: 'hidden', textTransform: 'none', letterSpacing: 'normal' }}>{prevBlog.title}</span>
                  </span>
                </a>
              ) : (
                <span style={{ opacity: 0.3, fontFamily: 'var(--ff-mono)', fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase' }}>{t.blog.firstArticle}</span>
              )}
            </div>
            <div className="proj-nav-center">
              <a href="/blog/" className="proj-nav-all">
                {t.common.allArticles}
              </a>
            </div>
            <div className="proj-nav-next">
              {nextBlog ? (
                <a href={`/blog/${nextBlog.slug}/`} className="proj-nav-link" style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', textAlign: 'right', justifyContent: 'flex-end' }}>
                  <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                    <span style={{ fontSize: '9px', opacity: 0.5, letterSpacing: '0.05em' }}>{t.blog.nextArticle}</span>
                    <span style={{ fontSize: '12px', fontWeight: 500, color: 'var(--dark)', marginTop: '4px', display: '-webkit-box', WebkitLineClamp: 1, WebkitBoxOrient: 'vertical', overflow: 'hidden', textTransform: 'none', letterSpacing: 'normal' }}>{nextBlog.title}</span>
                  </span>
                  <Lucide.ArrowRight aria-hidden="true" style={{ flexShrink: 0 }} />
                </a>
              ) : (
                <span style={{ opacity: 0.3, fontFamily: 'var(--ff-mono)', fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase' }}>{t.blog.latestArticle}</span>
              )}
            </div>
          </motion.nav>
        )}

        {/* RELATED ARTICLES */}
        {relatedBlogs.length > 0 && (
          <section className="related-blogs-sec" style={{ background: 'var(--bg-cream)', padding: '100px var(--pad-h)', borderTop: '1px solid var(--border)' }}>
            <div className="container" style={{ padding: 0 }}>
              <div className="related-blogs-header">
                <div>
                  <span className="label" style={{ marginBottom: '12px' }}>{t.blog.readMore}</span>
                  <h2 style={{ fontFamily: 'var(--ff-display)', fontSize: 'clamp(2rem, 4vw, 2.8rem)', fontWeight: 400, color: 'var(--dark)' }}>{t.blog.relatedInsights}</h2>
                </div>
                <a href="/blog/" className="btn-dark" style={{ padding: '12px 24px', fontSize: '10px' }}>
                  <span>{t.blog.viewAllArticles}</span>
                  <Lucide.ArrowRight className="icon-xs" style={{ width: '13px', height: '13px' }} />
                </a>
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '40px' }}>
                {relatedBlogs.map((rBlog) => (
                  <motion.article 
                    key={rBlog.slug}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    style={{ 
                      background: 'var(--bg)', 
                      border: '1px solid var(--border)', 
                      borderRadius: '2px', 
                      overflow: 'hidden',
                      display: 'flex',
                      flexDirection: 'column'
                    }}
                    className="blog-card"
                  >
                    <div style={{ position: 'relative', overflow: 'hidden', aspectRatio: '16/10' }}>
                      <a href={`/blog/${rBlog.slug}/`} style={{ display: 'block', width: '100%', height: '100%' }}>
                        <img 
                          src={rBlog.banner} 
                          alt={rBlog.title} 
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
                        {rBlog.category}
                      </span>
                    </div>
                    <div style={{ padding: '28px', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                      <div style={{ display: 'flex', gap: '10px', fontFamily: 'var(--ff-mono)', fontSize: '10px', color: 'var(--muted)', marginBottom: '14px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                        <span>{rBlog.date}</span>
                        <span>·</span>
                        <span>{rBlog.readTime}</span>
                      </div>
                      <h3 style={{ fontFamily: 'var(--ff-display)', fontSize: '1.45rem', fontWeight: 400, color: 'var(--dark)', marginBottom: '12px', lineHeight: 1.3 }}>
                        <a href={`/blog/${rBlog.slug}/`} style={{ transition: 'color 0.3s' }} className="blog-title-link">
                          {rBlog.title}
                        </a>
                      </h3>
                      <p className="body-t" style={{ fontSize: '0.9rem', marginBottom: '24px', flexGrow: 1, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                        {rBlog.excerpt}
                      </p>
                      <a href={`/blog/${rBlog.slug}/`} className="btn-ghost" style={{ marginTop: 'auto', padding: '10px 20px', fontSize: '10px', justifyContent: 'center', borderWidth: '1px' }}>
                        <span>{t.common.readInsight}</span>
                        <Lucide.ArrowUpRight className="icon-xs" style={{ width: '12px', height: '12px' }} />
                      </a>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </section>
        )}

        <Footer simple={true} />
      </div>
    </PageTransition>
  );
}
