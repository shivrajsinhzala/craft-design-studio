import React, { useState } from 'react';
import { MapPin, Check, ExternalLink, PenLine, Sparkles } from 'lucide-react';

const GOOGLE_REVIEW_URL = 'https://g.page/r/CadGQKc8Z3nsEAE/review';

const PROMPTS = [
  'What did we design or visualise for you?',
  'How was it working with our team?',
  'What do you like most about the result?',
  'Is there anything we could have done better?'
];

// Copies inside the click itself, because the new Google tab takes focus right after.
async function copyText(text) {
  const previousFocus = document.activeElement;
  const helper = document.createElement('textarea');
  helper.value = text;
  helper.setAttribute('readonly', '');
  helper.style.position = 'fixed';
  helper.style.opacity = '0';
  document.body.appendChild(helper);
  helper.select();
  let copied = false;
  try {
    copied = document.execCommand('copy');
  } catch {
    copied = false;
  }
  helper.remove();
  previousFocus?.focus?.({ preventScroll: true });
  if (copied) return true;

  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

export default function ReviewForm() {
  const [reviewText, setReviewText] = useState('');
  const [copyStatus, setCopyStatus] = useState('idle'); // idle | copied | failed

  const handleChange = (event) => {
    setReviewText(event.target.value);
    setCopyStatus('idle');
  };

  // The link itself opens Google; this only copies what the customer wrote.
  const handleOpenGoogle = async () => {
    const text = reviewText.trim();
    if (!text) return;
    setCopyStatus((await copyText(text)) ? 'copied' : 'failed');
  };

  const isCopied = copyStatus === 'copied';

  return (
    <div className="review-page-wrapper">
      <div className="review-container">
        <div className="review-card">
          <div className="review-badge-group">
            <div className="review-location-badge">
              <MapPin className="review-badge-icon" />
              <span>Morbi • Rajkot, Gujarat</span>
            </div>
          </div>

          <h2 className="review-business-name">Craft Design Studio</h2>

          <h1 className="review-title">How was our service?</h1>
          <p className="review-subtitle">
            Tell us in your own words, good or bad. A line or two is enough, in any language.
          </p>

          <div className="review-box-container">
            <div className="review-box-header">
              <div className="review-box-label">
                <PenLine className="review-label-icon" />
                <span>A few things you could mention</span>
              </div>
            </div>

            <ul className="review-prompts" id="review-prompts">
              {PROMPTS.map((prompt) => (
                <li key={prompt}>{prompt}</li>
              ))}
            </ul>

            <label className="review-input-label" htmlFor="review-text">Your review</label>
            <textarea
              id="review-text"
              className="review-input"
              rows={6}
              value={reviewText}
              onChange={handleChange}
              aria-describedby="review-prompts"
            />
          </div>

          <a
            href={GOOGLE_REVIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleOpenGoogle}
            className={`review-cta-button ${isCopied ? 'copied-state' : ''}`}
            id="google-review-cta"
          >
            <span className="btn-content">
              {isCopied && <Check className="btn-icon check-icon" />}
              <span>{isCopied ? 'Copied. Open Google again' : reviewText.trim() ? 'Copy and open Google' : 'Open Google reviews'}</span>
              <ExternalLink className="btn-icon ext-icon" />
            </span>
          </a>

          <div role="status">
            {copyStatus === 'failed' && (
              <p className="copy-fallback-note">
                Your browser blocked the copy. Select your text above, copy it, then paste it on Google.
              </p>
            )}
          </div>

          <div className="review-steps-box">
            <div className="step-item">
              <div className="step-number">1</div>
              <div className="step-text">
                <strong>Write your review and tap the button</strong>
                <span>Your text is copied and Google opens.</span>
              </div>
            </div>

            <div className="step-divider" />

            <div className="step-item">
              <div className="step-number">2</div>
              <div className="step-text">
                <strong>Choose your rating on Google</strong>
                <span>Then paste your text and post it.</span>
              </div>
            </div>
          </div>

          <div className="review-card-footer">
            <Sparkles className="footer-sparkle" />
            <span>Thank you for supporting Morbi &amp; Rajkot's local creative studio!</span>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .review-page-wrapper {
          min-height: 100vh;
          width: 100%;
          background: linear-gradient(180deg, #FBF9F5 0%, #F3EFE6 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2.5rem 1rem;
          box-sizing: border-box;
          font-family: var(--ff-body, 'Inter', system-ui, sans-serif);
        }

        .review-container {
          width: 100%;
          max-width: 520px;
          margin: 0 auto;
        }

        .review-card {
          background: #FFFFFF;
          border-radius: 24px;
          padding: 2.5rem 2rem;
          box-shadow: 
            0 4px 6px -1px rgba(20, 18, 16, 0.03),
            0 20px 40px -8px rgba(20, 18, 16, 0.09),
            0 0 0 1px rgba(20, 18, 16, 0.06);
          text-align: center;
          position: relative;
          box-sizing: border-box;
        }

        .review-badge-group {
          display: flex;
          justify-content: center;
          margin-bottom: 0.75rem;
        }

        .review-location-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: rgba(232, 184, 75, 0.14);
          color: #8C6615;
          padding: 5px 14px;
          border-radius: 9999px;
          font-size: 0.8125rem;
          font-weight: 600;
          letter-spacing: 0.02em;
          border: 1px solid rgba(232, 184, 75, 0.35);
        }

        .review-badge-icon {
          width: 14px;
          height: 14px;
          color: #B2831E;
        }

        .review-business-name {
          font-family: var(--ff-display, 'Cormorant Garamond', Georgia, serif);
          font-size: 1.85rem;
          font-weight: 600;
          color: #141210;
          margin: 0 0 0.85rem 0;
          letter-spacing: -0.01em;
          line-height: 1.2;
        }

        .review-title {
          font-family: var(--ff-display, 'Cormorant Garamond', Georgia, serif);
          font-size: 2.15rem;
          font-weight: 600;
          color: #141210;
          margin: 0 0 0.5rem 0;
          line-height: 1.15;
        }

        .review-subtitle {
          font-size: 0.95rem;
          line-height: 1.5;
          color: #655A4E;
          margin: 0 0 1.5rem 0;
          padding: 0 0.5rem;
        }

        .review-box-container {
          background: #FAF8F4;
          border: 1px solid rgba(20, 18, 16, 0.09);
          border-radius: 16px;
          padding: 1rem 1.15rem 1.15rem 1.15rem;
          margin-bottom: 1.5rem;
          text-align: left;
          position: relative;
        }

        .review-box-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 0.75rem;
          padding-bottom: 0.5rem;
          border-bottom: 1px dashed rgba(20, 18, 16, 0.1);
        }

        .review-box-label {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.78rem;
          font-weight: 600;
          color: #554A3E;
          text-transform: uppercase;
          letter-spacing: 0.03em;
        }

        .review-label-icon {
          width: 14px;
          height: 14px;
          color: #E8B84B;
        }

        .review-prompts {
          margin: 0 0 1rem 0;
          padding-left: 1.15rem;
          list-style: disc;
          font-size: 0.925rem;
          line-height: 1.6;
          color: #2A2520;
        }

        .review-prompts li::marker {
          color: #B2831E;
        }

        .review-input-label {
          display: block;
          margin-bottom: 0.4rem;
          font-size: 0.875rem;
          font-weight: 600;
          color: #141210;
        }

        .review-input {
          display: block;
          width: 100%;
          min-height: 150px;
          box-sizing: border-box;
          padding: 0.85rem 1rem;
          background: #FFFFFF;
          border: 1px solid rgba(20, 18, 16, 0.45);
          border-radius: 12px;
          font-family: inherit;
          font-size: 1rem;
          line-height: 1.6;
          color: #2A2520;
          resize: vertical;
        }

        .review-input:focus-visible,
        .review-cta-button:focus-visible {
          outline: 3px solid #B2831E;
          outline-offset: 2px;
        }

        .review-cta-button {
          width: 100%;
          min-height: 58px;
          background: #141210;
          color: #FFFFFF;
          border: 2px solid transparent;
          border-radius: 14px;
          padding: 14px 20px;
          font-size: 1.05rem;
          font-weight: 600;
          letter-spacing: -0.01em;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          text-decoration: none;
          transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
          box-shadow: 0 10px 24px -6px rgba(20, 18, 16, 0.25);
          position: relative;
          box-sizing: border-box;
        }

        .review-cta-button:hover {
          background: #25221F;
          transform: translateY(-2px);
          box-shadow: 0 14px 28px -6px rgba(20, 18, 16, 0.35);
        }

        .review-cta-button:active {
          transform: translateY(0);
        }

        .review-cta-button.copied-state {
          background: #059669;
          border-color: #047857;
          box-shadow: 0 10px 24px -6px rgba(5, 150, 105, 0.4);
          transform: scale(1.02);
        }

        .btn-content {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          width: 100%;
        }

        .btn-icon {
          width: 18px;
          height: 18px;
          flex-shrink: 0;
        }

        .ext-icon {
          opacity: 0.85;
        }

        .check-icon {
          stroke-width: 2.5;
        }

        .copy-fallback-note {
          font-size: 0.8rem;
          color: #B45309;
          margin-top: 0.75rem;
          line-height: 1.4;
        }

        .review-steps-box {
          margin-top: 1.75rem;
          background: #F8F6F1;
          border-radius: 14px;
          padding: 1rem 1.25rem;
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
          text-align: left;
          border: 1px solid rgba(20, 18, 16, 0.06);
        }

        .step-item {
          display: flex;
          align-items: flex-start;
          gap: 12px;
        }

        .step-number {
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: #E8B84B;
          color: #141210;
          font-weight: 700;
          font-size: 0.8rem;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          margin-top: 1px;
        }

        .step-text {
          font-size: 0.875rem;
          line-height: 1.4;
          color: #2A2520;
          display: flex;
          flex-direction: column;
        }

        .step-text strong {
          color: #141210;
          font-weight: 600;
        }

        .step-text span {
          color: #655A4E;
          font-size: 0.82rem;
          margin-top: 1px;
        }

        .step-divider {
          height: 1px;
          background: rgba(20, 18, 16, 0.08);
          width: 100%;
        }

        .review-card-footer {
          margin-top: 1.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          font-size: 0.8rem;
          color: #8C7E6F;
          line-height: 1.4;
        }

        .footer-sparkle {
          width: 14px;
          height: 14px;
          color: #E8B84B;
          flex-shrink: 0;
        }

        @media (max-width: 480px) {
          .review-page-wrapper {
            padding: 1.25rem 0.75rem;
          }

          .review-card {
            padding: 2rem 1.25rem;
            border-radius: 20px;
          }

          .review-business-name {
            font-size: 1.6rem;
          }

          .review-title {
            font-size: 1.85rem;
          }

          .review-cta-button {
            font-size: 0.95rem;
            min-height: 54px;
            padding: 12px 14px;
          }

          .review-box-container {
            padding: 0.9rem;
          }
        }
      `}} />
    </div>
  );
}
