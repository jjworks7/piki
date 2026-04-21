import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import HomeFeed from './components/HomeFeed';
import BottomNav from './components/BottomNav';
import ProfilePage from './components/ProfilePage';
import UserProfilePage from './components/UserProfilePage';
import './index.css';

function App() {
  const [activeTab, setActiveTab] = useState('home');
  // viewingUser: null = 내 프로필 / { username, ... } = 타 유저 프로필
  const [viewingUser, setViewingUser] = useState(null);

  const navigateToUserProfile = (user) => {
    setViewingUser(user);
    setActiveTab('profile');
  };

  const navigateToMyProfile = () => {
    setViewingUser(null);
    setActiveTab('profile');
  };

  const handleTabChange = (tab) => {
    if (tab === 'profile') {
      setViewingUser(null); // 탭으로 프로필 이동 시 내 프로필
    }
    setActiveTab(tab);
  };

  const isProfilePage = activeTab === 'profile';
  const isOtherUser = isProfilePage && viewingUser !== null;

  return (
    <>
      {/* 헤더: 프로필 페이지에서는 컴포넌트 자체 헤더 사용 */}
      {!isProfilePage && (
        <header
          className="app-header"
          style={{
            padding: '1.5rem 1.5rem 1rem',
            paddingBottom: '0.5rem',
            borderBottom: '1px solid rgba(0,0,0,0.05)',
            backgroundColor: 'white',
          }}
        >
          <h1 style={{ fontSize: '1.25rem', color: 'var(--accent-color)', margin: 0 }}>pikipiki</h1>
        </header>
      )}

      <AnimatePresence mode="wait">
        {activeTab === 'home' && (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}
          >
            <HomeFeed onNavigateToUser={navigateToUserProfile} />
          </motion.div>
        )}

        {isProfilePage && !isOtherUser && (
          <motion.div
            key="myProfile"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
            style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}
          >
            <ProfilePage onNavigateToUser={navigateToUserProfile} />
          </motion.div>
        )}

        {isProfilePage && isOtherUser && (
          <motion.div
            key={`user-${viewingUser.username}`}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 30 }}
            transition={{ duration: 0.2 }}
            style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}
          >
            <UserProfilePage
              user={viewingUser}
              onBack={() => {
                // 뒤로가기: 이전 탭으로
                setViewingUser(null);
                setActiveTab('home');
              }}
              onNavigateToUser={navigateToUserProfile}
            />
          </motion.div>
        )}

        {activeTab !== 'home' && !isProfilePage && (
          <motion.div
            key="placeholder"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            style={{ flex: 1, display: 'flex', flexDirection: 'column' }}
          >
            <div
              className="main-content"
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              <p style={{ color: 'var(--text-secondary)' }}>준비 중인 화면입니다.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <BottomNav activeTab={activeTab} onChangeTab={handleTabChange} />
    </>
  );
}

export default App;
