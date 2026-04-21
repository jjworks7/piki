import React, { useState } from 'react';
import { ChevronLeft, MoreHorizontal, Flag, MessageCircle, ShieldOff, UserCheck, UserPlus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import AppleEmoji from './AppleEmoji';
import ExpSection from './ExpSection';
import ProfileFeed from './ProfileFeed';
import FollowListSheet from './FollowListSheet';

// kingpiki의 가짜 팔로워/팔로잉 데이터
const KINGPIKI_FOLLOWERS = [
  { username: 'piki_lover_24', level: 24, title: '취향 수집가', avatarEmoji: '🦊', isFollowing: true },
  { username: 'taste_queen', level: 38, title: '취향 큐레이터', avatarEmoji: '🌸', isFollowing: false },
  { username: 'morning_rice', level: 11, title: '취향 새싹', avatarEmoji: '🍀', isFollowing: true },
  { username: 'moviebuff99', level: 45, title: '취향 전문가', avatarEmoji: '🎬', isFollowing: false },
  { username: 'cats_meow', level: 19, title: '취향 탐험가', avatarEmoji: '🐱', isFollowing: true },
];

const KINGPIKI_FOLLOWING = [
  { username: 'taste_queen', level: 38, title: '취향 큐레이터', avatarEmoji: '🌸', isFollowing: true },
  { username: 'piki_daily', level: 29, title: '취향 수집가', avatarEmoji: '📚', isFollowing: true },
  { username: 'foodie_vibe', level: 33, title: '취향 큐레이터', avatarEmoji: '🍜', isFollowing: true },
];

const UserProfilePage = ({ user, onBack, onNavigateToUser }) => {
  const [isFollowing, setIsFollowing] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [followSheet, setFollowSheet] = useState(null); // 'followers' | 'following' | null

  const userData = {
    ...user,
    currentExp: user.currentExp ?? 9800,
    maxExp: user.maxExp ?? 10000,
    postsCount: user.postsCount ?? 318,
    followersCount: user.followersCount ?? '24.6k',
    followingCount: user.followingCount ?? 142,
    posts: [
      { id: 1, type: 'piki', title: '강아지 vs 고양이', options: [{ emoji: '🐶', text: '강아지' }, { emoji: '🐱', text: '고양이' }], time: '1시간 전', likes: 2341, comments: 189 },
      { id: 2, type: 'piki', title: '여름 vs 겨울', options: [{ emoji: '☀️', text: '여름' }, { emoji: '❄️', text: '겨울' }], time: '어제', likes: 4502, comments: 320 },
      { id: 3, type: 'text', content: '새로운 piki를 준비 중입니다. 여러분의 취향을 기다려요 👑', time: '2일 전', likes: 891 },
      { id: 4, type: 'piki', title: '영화관 vs 넷플릭스', options: [{ emoji: '🍿', text: '영화관' }, { emoji: '💻', text: '넷플릭스' }], time: '3일 전', likes: 3212, comments: 214 },
    ],
  };

  const menuActions = [
    { icon: <Flag size={18} />, label: '신고하기', color: '#ff3b30', action: () => { alert('신고 기능은 준비 중입니다.'); setShowMenu(false); } },
    { icon: <ShieldOff size={18} />, label: '차단하기', color: '#ff3b30', action: () => { alert('차단 기능은 준비 중입니다.'); setShowMenu(false); } },
    { icon: <MessageCircle size={18} />, label: '채팅 보내기', color: 'var(--text-primary)', action: () => { alert('채팅 기능은 준비 중입니다.'); setShowMenu(false); } },
  ];

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: 'white', overflowY: 'auto', overflowX: 'hidden', position: 'relative' }}>

      {/* 취향 그라데이션 배경 */}
      <div style={{
        position: 'absolute', top: 0, left: 0, width: '100%', height: '260px',
        background: 'linear-gradient(135deg, #fef9c3 0%, #fce7f3 60%, #dbeafe 100%)',
        opacity: 0.35, pointerEvents: 'none', zIndex: 0,
      }} />

      {/* 헤더 */}
      <header style={{
        position: 'sticky', top: 0, zIndex: 20,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0.875rem 1.5rem',
        background: 'rgba(255,255,255,0.8)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(0,0,0,0.04)',
      }}>
        <button onClick={onBack} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px', display: 'flex', alignItems: 'center', color: 'var(--accent-color)' }}>
          <ChevronLeft size={24} />
        </button>
        <h1 style={{ fontSize: '17px', fontWeight: '800', color: 'var(--text-primary)', letterSpacing: '-0.03em', margin: 0 }}>
          {userData.username}
        </h1>
        {/* 더보기 메뉴 */}
        <div style={{ position: 'relative' }}>
          <button
            onClick={() => setShowMenu(v => !v)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px', color: 'var(--text-secondary)' }}
          >
            <MoreHorizontal size={22} />
          </button>
          <AnimatePresence>
            {showMenu && (
              <>
                <div style={{ position: 'fixed', inset: 0, zIndex: 50 }} onClick={() => setShowMenu(false)} />
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: -8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: -8 }}
                  transition={{ duration: 0.15 }}
                  style={{
                    position: 'absolute', right: 0, top: '36px', zIndex: 51,
                    background: 'white', borderRadius: '16px',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.15)',
                    border: '1px solid rgba(0,0,0,0.06)',
                    minWidth: '160px', overflow: 'hidden',
                  }}
                >
                  {menuActions.map((item, i) => (
                    <button
                      key={i}
                      onClick={item.action}
                      style={{
                        display: 'flex', alignItems: 'center', gap: '10px',
                        width: '100%', padding: '13px 16px',
                        background: 'none', border: 'none', cursor: 'pointer',
                        fontFamily: 'inherit', fontSize: '14px', fontWeight: '600',
                        color: item.color,
                        borderBottom: i < menuActions.length - 1 ? '1px solid #f2f2f7' : 'none',
                        textAlign: 'left',
                      }}
                    >
                      {item.icon}
                      {item.label}
                    </button>
                  ))}
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* 프로필 요약 */}
      <div style={{ padding: '1.25rem 1.5rem 0', position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', marginBottom: '1rem' }}>
          {/* 아바타 */}
          <div style={{ position: 'relative', flexShrink: 0 }}>
            <div style={{
              width: '80px', height: '80px', borderRadius: '50%',
              background: 'linear-gradient(135deg, #fef9c3, #fce7f3)',
              border: '2.5px solid white',
              boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <AppleEmoji emoji={userData.avatarEmoji} size={48} />
            </div>
            <div style={{
              position: 'absolute', bottom: '-4px', left: '50%', transform: 'translateX(-50%)',
              background: 'var(--accent-color)', color: 'white',
              fontSize: '10px', fontWeight: '800', padding: '2px 8px',
              borderRadius: '999px', whiteSpace: 'nowrap', border: '2px solid white',
              boxShadow: '0 2px 8px rgba(0,122,255,0.4)',
            }}>
              Lv. {userData.level}
            </div>
          </div>

          {/* 스탯 */}
          <div style={{ flex: 1, display: 'flex', justifyContent: 'space-around' }}>
            {[
              { label: '게시물', value: userData.postsCount, onClick: null },
              { label: '팔로워', value: userData.followersCount, onClick: () => setFollowSheet('followers') },
              { label: '팔로잉', value: userData.followingCount, onClick: () => setFollowSheet('following') },
            ].map(({ label, value, onClick }) => (
              <button
                key={label}
                onClick={onClick}
                style={{
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px',
                  background: 'none', border: 'none', cursor: onClick ? 'pointer' : 'default',
                  padding: '4px', fontFamily: 'inherit',
                }}
              >
                <span style={{ fontSize: '17px', fontWeight: '800', color: 'var(--text-primary)', letterSpacing: '-0.02em', lineHeight: '1.2' }}>{value}</span>
                <span style={{ fontSize: '12px', fontWeight: '500', color: 'var(--text-secondary)' }}>{label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* 경험치 바 */}
        <div style={{ marginBottom: '1rem' }}>
          <ExpSection level={userData.level} currentExp={userData.currentExp} maxExp={userData.maxExp} title={userData.title} />
        </div>

        {/* 자기소개 */}
        <p style={{
          fontSize: '14px', color: 'var(--text-primary)', whiteSpace: 'pre-wrap',
          lineHeight: '1.6', marginBottom: '1rem',
          overflow: 'hidden', display: '-webkit-box',
          WebkitLineClamp: 3, WebkitBoxOrient: 'vertical',
        }}>
          {userData.bio}
        </p>

        {/* 액션 버튼 */}
        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.25rem' }}>
          <motion.button
            onClick={() => setIsFollowing(v => !v)}
            whileTap={{ scale: 0.97 }}
            style={{
              flex: 1, padding: '0.6rem 1rem', borderRadius: '12px',
              background: isFollowing ? '#e5e5ea' : 'var(--accent-color)',
              color: isFollowing ? 'var(--text-primary)' : 'white',
              fontSize: '14px', fontWeight: '700', border: 'none', cursor: 'pointer',
              fontFamily: 'inherit', letterSpacing: '-0.02em',
              boxShadow: isFollowing ? 'none' : '0 4px 12px rgba(0,122,255,0.3)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
              transition: 'background 0.25s, color 0.25s',
            }}
          >
            {isFollowing ? <UserCheck size={16} /> : <UserPlus size={16} />}
            {isFollowing ? '팔로잉' : '팔로우'}
          </motion.button>
          <button
            onClick={() => alert('채팅 기능은 준비 중입니다.')}
            style={{
              flex: 1, padding: '0.6rem 1rem', borderRadius: '12px',
              background: '#e5e5ea', color: 'var(--text-primary)',
              fontSize: '14px', fontWeight: '700', border: 'none', cursor: 'pointer',
              fontFamily: 'inherit', letterSpacing: '-0.02em',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
            }}
          >
            <MessageCircle size={16} />
            채팅
          </button>
        </div>
      </div>

      {/* 피드 */}
      <ProfileFeed posts={userData.posts} />
      <div style={{ height: '80px' }} />

      {/* 팔로워/팔로잉 바텀 시트 */}
      <FollowListSheet
        isOpen={followSheet !== null}
        onClose={() => setFollowSheet(null)}
        mode={followSheet}
        users={followSheet === 'followers' ? KINGPIKI_FOLLOWERS : KINGPIKI_FOLLOWING}
        onNavigateToUser={onNavigateToUser}
      />
    </div>
  );
};

export default UserProfilePage;
