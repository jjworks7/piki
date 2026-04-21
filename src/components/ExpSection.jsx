import React from 'react';
import { motion } from 'framer-motion';

/**
 * 경험치 섹션 - 레벨/Exp 바를 시각적으로 강조하는 핵심 컴포넌트
 */
const ExpSection = ({ level, currentExp, maxExp, title }) => {
  const percentage = Math.min(Math.round((currentExp / maxExp) * 100), 100);

  return (
    <div style={{
      background: 'white',
      borderRadius: '20px',
      padding: '1.25rem',
      border: '1px solid rgba(0,0,0,0.05)',
      boxShadow: '0 4px 24px rgba(0,0,0,0.04)',
      width: '100%',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* 배경 액센트 */}
      <div style={{
        position: 'absolute', top: 0, right: 0,
        width: '120px', height: '120px',
        background: 'radial-gradient(circle, rgba(0,122,255,0.06) 0%, transparent 70%)',
        borderRadius: '50%',
        transform: 'translate(30px, -30px)',
        pointerEvents: 'none',
      }} />

      {/* 레벨 + 타이틀 */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span style={{
            background: 'var(--accent-color)',
            color: 'white',
            fontSize: '11px',
            fontWeight: '800',
            padding: '3px 10px',
            borderRadius: '20px',
            letterSpacing: '0.03em',
            boxShadow: '0 2px 8px rgba(0,122,255,0.3)',
          }}>
            Lv. {level}
          </span>
          <span style={{ fontSize: '15px', fontWeight: '700', color: 'var(--text-primary)', letterSpacing: '-0.02em' }}>
            {title}
          </span>
        </div>
        <span style={{ fontSize: '13px', fontWeight: '700', color: 'var(--accent-color)' }}>
          {percentage}%
        </span>
      </div>

      {/* 경험치 바 */}
      <div style={{
        height: '10px',
        background: '#e5e5ea',
        borderRadius: '999px',
        overflow: 'hidden',
        boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.08)',
      }}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          style={{
            height: '100%',
            background: 'linear-gradient(90deg, #34aadc, #007aff, #5856d6)',
            borderRadius: '999px',
          }}
        />
      </div>

      {/* EXP 수치 */}
      <div style={{ marginTop: '0.5rem', display: 'flex', justifyContent: 'flex-end' }}>
        <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-secondary)', letterSpacing: '0.02em' }}>
          {currentExp.toLocaleString()} / {maxExp.toLocaleString()} EXP
        </span>
      </div>
    </div>
  );
};

export default ExpSection;
