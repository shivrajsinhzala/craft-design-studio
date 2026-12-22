import React from 'react';
import { motion } from 'framer-motion';

export default function RevealText({ text, className, delay = 0 }) {
  const words = String(text || '').split(' ');

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.04,
        delayChildren: delay,
      },
    },
  };

  const childVariants = {
    hidden: {
      y: '115%',
      rotate: 3,
    },
    visible: {
      y: '0%',
      rotate: 0,
      transition: {
        duration: 1.0,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <motion.span
      key={text}
      className={className}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-5%' }}
      style={{ display: 'inline-flex', flexWrap: 'wrap', overflow: 'visible' }}
    >
      {words.map((word, idx) => (
        <React.Fragment key={`${idx}-${word}`}>
          <span
            style={{
              display: 'inline-block',
              overflow: 'hidden',
              marginRight: '0.25em',
              paddingTop: '0.12em',
              marginTop: '-0.12em',
              paddingBottom: '0.28em',
              marginBottom: '-0.28em',
            }}
          >
            <motion.span
              variants={childVariants}
              style={{ display: 'inline-block', transformOrigin: 'left bottom' }}
            >
              {word}
            </motion.span>
          </span>
          {idx < words.length - 1 ? ' ' : ''}
        </React.Fragment>
      ))}
    </motion.span>
  );
}
