import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { v4 as uuidv4 } from 'uuid';
import Onboarding from './components/Onboarding';
import HomeFeed from './components/HomeFeed';
import BottomNav from './components/BottomNav';
import './index.css';

// 개인 취향 질문 5가지
const surveyQuestions = [
  {
    id: 'q1',
    title: '산 VS 바다',
    options: [
      { id: 'mountain', text: '산', emoji: '⛰️' },
      { id: 'sea', text: '바다', emoji: '🌊' },
    ]
  },
  {
    id: 'q2',
    title: '와인 VS 맥주',
    options: [
      { id: 'wine', text: '와인', emoji: '🍷' },
      { id: 'beer', text: '맥주', emoji: '🍺' },
    ]
  },
  {
    id: 'q3',
    title: '고양이 VS 강아지',
    options: [
      { id: 'cat', text: '고양이', emoji: '🐱' },
      { id: 'dog', text: '강아지', emoji: '🐶' },
    ]
  },
  {
    id: 'q4',
    title: '지하철 VS 버스',
    options: [
      { id: 'subway', text: '지하철', emoji: '🚇' },
      { id: 'bus', text: '버스', emoji: '🚌' },
    ]
  },
  {
    id: 'q5',
    title: '햄버거 VS 피자',
    options: [
      { id: 'hamburger', text: '햄버거', emoji: '🍔' },
      { id: 'pizza', text: '피자', emoji: '🍕' },
    ]
  }
];

function App() {
  const [activeTab, setActiveTab] = useState('home');

  return (
    <>
      <header className="app-header" style={{ padding: '1.5rem 1.5rem 1rem', paddingBottom: '0.5rem', borderBottom: '1px solid rgba(0,0,0,0.05)', backgroundColor: 'white' }}>
        <h1 style={{ fontSize: '1.25rem', color: 'var(--accent-color)', margin: 0 }}>pikipiki</h1>
      </header>

      {activeTab === 'home' && <HomeFeed />}
      {activeTab === 'profile' && <Onboarding />}
      {/* 
        For now, only home and profile tabs are connected. 
        Profile shows the onboarding survey as requested (keep the code).
      */}
      {activeTab !== 'home' && activeTab !== 'profile' && (
        <div className="main-content" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <p style={{ color: 'var(--text-secondary)' }}>준비 중인 화면입니다.</p>
        </div>
      )}

      <BottomNav activeTab={activeTab} onChangeTab={setActiveTab} />
    </>
  );
}

export default App;
