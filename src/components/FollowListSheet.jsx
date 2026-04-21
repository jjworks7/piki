import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import AppleEmoji from './AppleEmoji';

/**
 * 팔로워 / 팔로잉 목록을 보여주는 바텀 시트
 * @param {boolean} isOpen
 * @param {function} onClose
 * @param {'followers'|'following'} mode
 * @param {Array} users - [{ username, level, avatarEmoji, isFollowing }]
 * @param {function} onNavigateToUser
 */
const FollowListSheet = ({ isOpen, onClose, mode, users = [], onNavigateToUser }) => {
  const title = mode === 'followers' ? '팔로워' : '팔로잉';

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* 딤 배경 */}
          <motion.div
            key="dim"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            style={{
              position: 'absolute', inset: 0, zIndex: 100,
              background: 'rgba(0,0,0,0.35)',
            }}
          />
          {/* 시트 */}
          <motion.div
            key="sheet"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            style={{
              position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 101,
              background: 'white',
              borderRadius: '20px 20px 0 0',
              maxHeight: '70%',
              display: 'flex', flexDirection: 'column',
              boxShadow: '0 -4px 24px rgba(0,0,0,0.12)',
            }}
          >
            {/* 핸들 */}
            <div style={{ display: 'flex', justifyContent: 'center', padding: '12px 0 0' }}>
              <div style={{ width: '36px', height: '4px', background: '#e5e5ea', borderRadius: '2px' }} />
            </div>

            {/* 헤더 */}
            <div style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '12px 20px 10px',
              borderBottom: '1px solid #f2f2f7',
            }}>
              <h3 style={{ fontSize: '16px', fontWeight: '700', color: 'var(--text-primary)', margin: 0 }}>
                {title}
              </h3>
              <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px', color: 'var(--text-secondary)' }}>
                <X size={20} />
              </button>
            </div>

            {/* 목록 */}
            <div style={{ overflowY: 'auto', flex: 1 }}>
              {users.map((user) => (
                <div
                  key={user.username}
                  style={{
                    display: 'flex', alignItems: 'center',
                    padding: '12px 20px',
                    borderBottom: '1px solid #f9f9f9',
                    gap: '12px',
                  }}
                >
                  {/* 아바타 */}
                  <div
                    onClick={() => { onClose(); onNavigateToUser && onNavigateToUser(user); }}
                    style={{
                      width: '44px', height: '44px', borderRadius: '50%',
                      background: 'linear-gradient(135deg, #dbeafe, #e0e7ff)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      border: '1.5px solid rgba(0,0,0,0.06)',
                      cursor: 'pointer', flexShrink: 0,
                    }}
                  >
                    <AppleEmoji emoji={user.avatarEmoji || '🦊'} size={26} />
                  </div>

                  {/* 이름 + 레벨 */}
                  <div
                    style={{ flex: 1, cursor: 'pointer' }}
                    onClick={() => { onClose(); onNavigateToUser && onNavigateToUser(user); }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <span style={{ fontSize: '14px', fontWeight: '700', color: 'var(--text-primary)' }}>
                        {user.username}
                      </span>
                      <span style={{ fontSize: '11px', fontWeight: '500', color: '#aeaeb2' }}>
                        Lv. {user.level}
                      </span>
                    </div>
                    <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{user.title}</span>
                  </div>

                  {/* 팔로우 버튼 */}
                  <button
                    style={{
                      padding: '6px 14px',
                      borderRadius: '10px',
                      border: user.isFollowing ? '1.5px solid #e5e5ea' : 'none',
                      background: user.isFollowing ? 'white' : 'var(--accent-color)',
                      color: user.isFollowing ? 'var(--text-primary)' : 'white',
                      fontSize: '13px', fontWeight: '700',
                      cursor: 'pointer', fontFamily: 'inherit',
                      flexShrink: 0,
                    }}
                  >
                    {user.isFollowing ? '팔로잉' : '팔로우'}
                  </button>
                </div>
              ))}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default FollowListSheet;
