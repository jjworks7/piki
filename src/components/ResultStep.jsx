import React from 'react';
import { motion } from 'framer-motion';
import { QRCodeSVG } from 'qrcode.react';

const ResultStep = ({ uniqueCode, onReset }) => {
  return (
    <motion.div 
      className="main-content"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, type: 'spring' }}
      style={{ alignItems: 'center', justifyContent: 'center' }}
    >
      <div className="glass-card" style={{ textAlign: 'center' }}>
        <h2 style={{ marginBottom: '1rem', color: 'var(--accent-color)' }}>설문 완료!</h2>
        <p style={{ marginBottom: '2rem' }}>참여해 주셔서 감사합니다.<br/>아래 코드를 통해 정보 동기화가 가능합니다.</p>
        
        <div style={{ background: 'white', padding: '1rem', borderRadius: '16px', display: 'inline-block', marginBottom: '1.5rem', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
          <QRCodeSVG value={uniqueCode} size={200} level="H" />
        </div>
        
        <div style={{ background: 'rgba(0,0,0,0.05)', padding: '0.75rem', borderRadius: '8px', fontSize: '0.9rem', wordBreak: 'break-all', fontFamily: 'monospace', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
          {uniqueCode}
        </div>
      </div>

      <div className="nav-buttons" style={{ width: '100%' }}>
        <button className="btn-3d btn-secondary" onClick={onReset}>
          처음으로 돌아가기
        </button>
      </div>
    </motion.div>
  );
};

export default ResultStep;
