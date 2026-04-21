import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

import AppleEmoji from './AppleEmoji';

const QuestionStep = ({ question, selectedOption, onSelectOption, onNext, onPrev, isFirst, isLast, currentStep, totalSteps }) => {
  const [justSelected, setJustSelected] = useState(null);

  useEffect(() => {
    let timer;
    if (justSelected) {
      timer = setTimeout(() => {
        onNext();
        setJustSelected(null);
      }, 500);
    }
    return () => clearTimeout(timer);
  }, [justSelected, onNext]);

  const handleOptionClick = (optId) => {
    if (selectedOption !== optId) {
      onSelectOption(optId);
      setJustSelected(optId);
    }
  };

  return (
    <motion.div 
      className="main-content"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
      key={question.id}
    >
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: '100%' }}>
        <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '1.5rem' }}>
          {question.description && <p>{question.description}</p>}
        
        <div className="option-grid">
          {question.options.map((opt) => (
            <button 
              key={opt.id}
              className={`option-square ${selectedOption === opt.id ? 'selected' : ''}`}
              onClick={() => handleOptionClick(opt.id)}
              style={{ overflow: 'hidden' }}
            >
              <AppleEmoji emoji={opt.emoji} size={60} className="emoji-large" />
              <span className="text-label">{opt.text}</span>
              {selectedOption === opt.id && (
                <div className="check-badge">
                  <Check size={16} />
                </div>
              )}
              {justSelected === opt.id && (
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.5, ease: "linear" }}
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    height: '6px',
                    background: 'var(--accent-color)',
                    width: '100%',
                    transformOrigin: 'left'
                  }}
                />
              )}
            </button>
          ))}
        </div>
        </div>
        
        <div className="progress-bar-container" style={{ width: '100%', marginTop: 0 }}>
          <div className="progress-bar-fill" style={{ width: `${(currentStep / totalSteps) * 100}%` }}></div>
        </div>
        <p style={{ marginTop: '0.5rem', fontSize: '0.9rem', fontWeight: '500', alignSelf: 'center' }}>
          {currentStep + 1} / {totalSteps}
        </p>
      </div>

      <div className="nav-buttons">
        <button 
          className="btn-3d btn-secondary" 
          onClick={onPrev}
          disabled={isFirst}
          style={{ visibility: isFirst ? 'hidden' : 'visible' }}
        >
          이전
        </button>
        <button 
          className="btn-3d" 
          onClick={() => {
            setJustSelected(null);
            onNext();
          }}
          disabled={!selectedOption}
        >
          {isLast ? '완료' : '다음'}
        </button>
      </div>
    </motion.div>
  );
};

export default QuestionStep;
