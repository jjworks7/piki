import React, { useState } from 'react';
import { Settings } from 'lucide-react';
import { motion } from 'framer-motion';
import AppleEmoji from './AppleEmoji';
import ExpSection from './ExpSection';
import ProfileFeed from './ProfileFeed';
import FollowListSheet from './FollowListSheet';

// 내 프로필 가짜 팔로워/팔로잉 데이터
const MY_FOLLOWERS = [
  { username: 'taste_queen', level: 38, title: '취향 큐레이터', avatarEmoji: '🌸', isFollowing: true },
  { username: 'kingpiki', level: 52, title: '취향 마스터', avatarEmoji: '👑', isFollowing: true },
  { username: 'morning_rice', level: 11, title: '취향 새싹', avatarEmoji: '🍀', isFollowing: false },
];
const MY_FOLLOWING = [
  { username: 'kingpiki', level: 52, title: '취향 마스터', avatarEmoji: '👑', isFollowing: true },
  { username: 'taste_queen', level: 38, title: '취향 큐레이터', avatarEmoji: '🌸', isFollowing: true },
  { username: 'piki_daily', level: 29, title: '취향 수집가', avatarEmoji: '📚', isFollowing: true },
];

// 유저 고유 취향 컬러 팔레트 (id → gradient)
const TASTE_GRADIENTS = [
  'linear-gradient(135deg, #dbeafe 0%, #ede9fe 50%, #fce7f3 100%)',
  'linear-gradient(135deg, #dcfce7 0%, #dbeafe 60%, #ede9fe 100%)',
  'linear-gradient(135deg, #fef9c3 0%, #fce7f3 60%, #dbeafe 100%)',
];

const ProfilePage = ({ onNavigateToUser }) => {
  const [followSheet, setFollowSheet] = useState(null); // 'followers' | 'following' | null

  // 실제 서비스에서는 props / API로 수신
  const userData = {
    tasteId: 1,           // 취향 번호 (gradient 선택에 사용)
    username: 'piki_lover_24',
    level: 24,
    title: '취향 수집가',
    currentExp: 4200,
    maxExp: 5000,
    bio: '좋아하는 것들로 일상을 채우는 중 🎨\n민초단 환영 🌿🍫\npikipiki에서 나만의 취향을 공유해요!',
    postsCount: 42,
    followersCount: '1.2k',
    followingCount: 856,
    avatarEmoji: '🦊',
    isMyPage: true,
    posts: [
      {
        id: 1, type: 'text',
        content: '오늘 날씨 너무 좋다! 광화문 산책 중 ☀️',
        time: '2시간 전', likes: 12,
      },
      {
        id: 2, type: 'piki',
        title: '아침엔 밥 vs 빵',
        options: [{ emoji: '🍚', text: '밥' }, { emoji: '🍞', text: '빵' }],
        time: '5시간 전', likes: 34, comments: 8,
      },
      {
        id: 3, type: 'text',
        content: '드디어 레벨 24 달성! 취향 수집가 칭호 얻었음 ㅎㅎ',
        time: '어제', likes: 56,
      },
      {
        id: 4, type: 'piki',
        title: '여름 vs 겨울',
        options: [{ emoji: '☀️', text: '여름' }, { emoji: '❄️', text: '겨울' }],
        time: '2일 전', likes: 128, comments: 45,
      },
    ],
  };

  const tasteGradient = TASTE_GRADIENTS[userData.tasteId % TASTE_GRADIENTS.length];

  return (
    <div style={{
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      background: 'white',
      overflowY: 'auto',
      overflowX: 'hidden',
      position: 'relative',
    }}>
      {/* ── 취향 컬러 그라데이션 배경 ── */}
      <div style={{
        position: 'absolute', top: 0, left: 0,
        width: '100%', height: '260px',
        background: tasteGradient,
        opacity: 0.35,
        pointerEvents: 'none',
        zIndex: 0,
      }} />

      {/* ── 스티키 헤더 ── */}
      <header style={{
        position: 'sticky', top: 0, zIndex: 10,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0.875rem 1.5rem',
        background: 'rgba(255,255,255,0.75)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(0,0,0,0.04)',
      }}>
        <h1 style={{ fontSize: '17px', fontWeight: '800', color: 'var(--text-primary)', letterSpacing: '-0.03em', margin: 0 }}>
          {userData.username}
        </h1>
        {userData.isMyPage && (
          <button style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px', color: 'var(--text-primary)' }}>
            <Settings size={22} />
          </button>
        )}
      </header>

      {/* ── 프로필 요약 ── */}
      <div style={{ padding: '1.25rem 1.5rem 0', position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', marginBottom: '1rem' }}>
          {/* 아바타 */}
          <div style={{ position: 'relative', flexShrink: 0 }}>
            <div style={{
              width: '80px', height: '80px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #dbeafe, #e0e7ff)',
              border: '2.5px solid white',
              boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <AppleEmoji emoji={userData.avatarEmoji} size={48} />
            </div>
            {/* 레벨 뱃지 */}
            <div style={{
              position: 'absolute', bottom: '-4px', left: '50%', transform: 'translateX(-50%)',
              background: 'var(--accent-color)',
              color: 'white',
              fontSize: '10px', fontWeight: '800',
              padding: '2px 8px', borderRadius: '999px',
              boxShadow: '0 2px 8px rgba(0,122,255,0.4)',
              whiteSpace: 'nowrap',
              border: '2px solid white',
            }}>
              Lv. {userData.level}
            </div>
          </div>

          {/* 게시물 / 팔로워 / 팔로잉 */}
          <div style={{ flex: 1, display: 'flex', justifyContent: 'space-around' }}>
            {[
              { label: '게시물', value: userData.postsCount, onClick: null },
              { label: '팔로워', value: userData.followersCount, onClick: () => setFollowSheet('followers') },
              { label: '팔로잉', value: userData.followingCount, onClick: () => setFollowSheet('following') },
            ].map(({ label, value, onClick }) => (
              <button
                key={label}
                onClick={onClick}
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px', background: 'none', border: 'none', cursor: onClick ? 'pointer' : 'default', padding: '4px', fontFamily: 'inherit' }}
              >
                <span style={{ fontSize: '17px', fontWeight: '800', color: 'var(--text-primary)', letterSpacing: '-0.02em', lineHeight: '1.2' }}>{value}</span>
                <span style={{ fontSize: '12px', fontWeight: '500', color: 'var(--text-secondary)' }}>{label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* ── 경험치 바 (가장 강조) ── */}
        <div style={{ marginBottom: '1rem' }}>
          <ExpSection
            level={userData.level}
            currentExp={userData.currentExp}
            maxExp={userData.maxExp}
            title={userData.title}
          />
        </div>

        {/* ── 자기소개 ── */}
        <p style={{
          fontSize: '14px',
          color: 'var(--text-primary)',
          whiteSpace: 'pre-wrap',
          lineHeight: '1.6',
          marginBottom: '1rem',
          overflow: 'hidden',
          display: '-webkit-box',
          WebkitLineClamp: 3,
          WebkitBoxOrient: 'vertical',
        }}>
          {userData.bio}
        </p>

        {/* ── 액션 버튼 ── */}
        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.25rem' }}>
          <button style={btnStyle}>프로필 편집</button>
          <button style={btnStyle}>프로필 공유</button>
        </div>
      </div>

      {/* ── 피드 탭 ── */}
      <ProfileFeed posts={userData.posts} />

      {/* 하단 여백 */}
      <div style={{ height: '80px' }} />

      {/* 팔로워/팔로잉 바텀 시트 */}
      <FollowListSheet
        isOpen={followSheet !== null}
        onClose={() => setFollowSheet(null)}
        mode={followSheet}
        users={followSheet === 'followers' ? MY_FOLLOWERS : MY_FOLLOWING}
        onNavigateToUser={onNavigateToUser}
      />
    </div>
  );
};

// 버튼 공통 스타일 (메인 페이지 결과 동일)
const btnStyle = {
  flex: 1,
  padding: '0.6rem 1rem',
  borderRadius: '12px',
  background: '#e5e5ea',
  color: 'var(--text-primary)',
  fontSize: '14px',
  fontWeight: '700',
  border: 'none',
  cursor: 'pointer',
  fontFamily: 'inherit',
  letterSpacing: '-0.02em',
};

export default ProfilePage;
