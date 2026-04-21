import React, { useState } from 'react';
import { Grid, Tag, Heart, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import AppleEmoji from './AppleEmoji';

/**
 * 피드 탭 - 인스타그램 스타일 아이콘 탭 + 타임라인 콘텐츠
 */
const ProfileFeed = ({ posts }) => {
  const [activeTab, setActiveTab] = useState('posts');

  const tabs = [
    { id: 'posts', icon: <Grid size={20} /> },
    { id: 'tags',  icon: <Tag size={20} /> },
  ];

  return (
    <div style={{ width: '100%', borderTop: '1px solid #f2f2f7', background: 'white' }}>
      {/* 탭 헤더 */}
      <div style={{ display: 'flex', borderBottom: '1px solid #f2f2f7' }}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '0.75rem',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: activeTab === tab.id ? 'var(--text-primary)' : 'var(--text-secondary)',
              position: 'relative',
              transition: 'color 0.2s',
            }}
          >
            {tab.icon}
            {activeTab === tab.id && (
              <motion.div
                layoutId="profileTabBorder"
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: '1.5px',
                  background: 'var(--text-primary)',
                }}
              />
            )}
          </button>
        ))}
      </div>

      {/* 탭 콘텐츠 */}
      <AnimatePresence mode="wait">
        {activeTab === 'posts' ? (
          <motion.div
            key="posts"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {posts.map((post) => (
              <div
                key={post.id}
                style={{
                  background: 'white',
                  borderBottom: '1px solid #f2f2f7',
                  padding: '1rem 1.5rem',
                }}
              >
                {/* 포스트 헤더 */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <div style={{
                      width: '32px', height: '32px',
                      borderRadius: '50%',
                      background: 'linear-gradient(135deg, #dbeafe, #e0e7ff)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      border: '1px solid rgba(0,0,0,0.06)',
                      flexShrink: 0,
                    }}>
                      <AppleEmoji emoji="🦊" size={18} />
                    </div>
                    <span style={{ fontSize: '13px', fontWeight: '700', color: 'var(--text-primary)', letterSpacing: '-0.01em' }}>
                      piki_lover_24
                    </span>
                  </div>
                  <span style={{ fontSize: '12px', color: 'var(--text-secondary)', fontWeight: '500' }}>
                    {post.time}
                  </span>
                </div>

                {/* piki 카드 */}
                {post.type === 'piki' ? (
                  <>
                    <p style={{
                      fontSize: '15px', fontWeight: '700',
                      color: 'var(--text-primary)', letterSpacing: '-0.02em',
                      marginBottom: '0.75rem', lineHeight: '1.4',
                    }}>
                      {post.title}
                    </p>
                    {/* VS 카드 - 메인 piki-option-btn 스타일과 동일 */}
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center', gap: '0.5rem' }}>
                      <div style={{
                        background: '#f9f9f9',
                        borderRadius: '16px',
                        padding: '1rem 0.75rem',
                        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px',
                        border: '1.5px solid transparent',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                      }}>
                        <AppleEmoji emoji={post.options[0].emoji} size={28} />
                        <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-primary)' }}>
                          {post.options[0].text}
                        </span>
                      </div>
                      <span style={{
                        fontSize: '11px', fontWeight: '800',
                        color: 'var(--text-secondary)',
                        fontStyle: 'italic', padding: '0 4px',
                      }}>
                        VS
                      </span>
                      <div style={{
                        background: '#f9f9f9',
                        borderRadius: '16px',
                        padding: '1rem 0.75rem',
                        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px',
                        border: '1.5px solid transparent',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                      }}>
                        <AppleEmoji emoji={post.options[1].emoji} size={28} />
                        <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-primary)' }}>
                          {post.options[1].text}
                        </span>
                      </div>
                    </div>
                  </>
                ) : (
                  <p style={{
                    fontSize: '15px',
                    color: 'var(--text-primary)',
                    lineHeight: '1.6',
                    whiteSpace: 'pre-wrap',
                  }}>
                    {post.content}
                  </p>
                )}

                {/* 푸터 액션 */}
                <div style={{ display: 'flex', gap: '1rem', marginTop: '0.875rem', paddingTop: '0.75rem', borderTop: '1px solid #f2f2f7' }}>
                  <button style={{ display: 'flex', alignItems: 'center', gap: '5px', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)', fontSize: '13px', fontWeight: '500', fontFamily: 'inherit', padding: 0 }}>
                    <Heart size={16} /> {post.likes}
                  </button>
                  {post.comments != null && (
                    <button style={{ display: 'flex', alignItems: 'center', gap: '5px', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)', fontSize: '13px', fontWeight: '500', fontFamily: 'inherit', padding: 0 }}>
                      <MessageCircle size={16} /> {post.comments}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="tags"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              padding: '4rem 1.5rem', gap: '0.75rem',
            }}
          >
            <div style={{
              width: '56px', height: '56px', borderRadius: '50%',
              border: '2px solid #e5e5ea',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Tag size={26} strokeWidth={1.5} color="var(--text-secondary)" />
            </div>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', textAlign: 'center' }}>
              태그된 게시물이 없습니다.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProfileFeed;
