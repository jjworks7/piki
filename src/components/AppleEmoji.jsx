import React from 'react';

// Mapping of common emojis to their canonical hex representation for the Apple CDN
const emojiMap = {
  // Survey Questions
  '⛰️': '26f0-fe0f',
  '🌊': '1f30a',
  '🍷': '1f377',
  '🍺': '1f37a',
  '🐱': '1f431',
  '🐶': '1f436',
  '🚇': '1f687',
  '🚌': '1f68c',
  '🍔': '1f354',
  '🍕': '1f355',
  
  // Home Feed / Piki Post
  '🍚': '1f35a',
  '🍞': '1f35e',
  '☀️': '2600-fe0f',
  '❄️': '2744-fe0f',
  '🍜': '1f35c',
  '🍲': '1f372',
  '🍿': '1f37f',
  '💻': '1f4bb',
  '⚽': '26bd',
  '⚾': '26be',
  '🔍': '1f50d',
  '💬': '1f4ac',
};

const AppleEmoji = ({ emoji, size = 20, className = '' }) => {
  if (!emoji) return null;

  // Convert emoji to hex if not in map
  const getHex = (str) => {
    if (emojiMap[str]) return emojiMap[str];
    
    // Fallback logic for basic conversion
    const codes = [];
    for (const char of str) {
      const code = char.codePointAt(0);
      // Skip variation selectors in hex conversion for CDN consistency if needed, 
      // but iamcal usually prefers full forms. Let's keep it simple for now.
      codes.push(code.toString(16));
    }
    return codes.join('-');
  };

  const hex = getHex(emoji);
  const src = `https://cdn.jsdelivr.net/gh/iamcal/emoji-data@master/img-apple-64/${hex}.png`;

  return (
    <img 
      src={src} 
      alt={emoji} 
      className={`apple-emoji ${className}`}
      style={{ 
        width: size, 
        height: size, 
        display: 'inline-block', 
        verticalAlign: 'middle',
        position: 'relative',
        top: '-0.05em', // Fine-tune vertical alignment
        pointerEvents: 'none',
        userSelect: 'none'
      }}
      onError={(e) => {
        // Fallback to native emoji if image fails to load
        e.target.style.display = 'none';
        const span = document.createElement('span');
        span.textContent = emoji;
        e.target.parentNode.insertBefore(span, e.target.nextSibling);
      }}
    />
  );
};

export default AppleEmoji;
