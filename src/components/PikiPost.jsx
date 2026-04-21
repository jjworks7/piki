import React, { useState } from 'react';
import { ChevronRight, Users } from 'lucide-react';
import AppleEmoji from './AppleEmoji';
import './HomeFeed.css';

// kingpiki 유저 데이터 (프로필 이동 시 전달)
export const KINGPIKI_USER = {
  username: 'kingpiki',
  level: 52,
  title: '취향 마스터',
  currentExp: 9800,
  maxExp: 10000,
  bio: '취향으로 세상을 연결합니다 👑\npikipiki 공식 출제자\n매주 새로운 piki를 업로드해요!',
  postsCount: 318,
  followersCount: '24.6k',
  followingCount: 142,
  avatarEmoji: '👑',
  isMyPage: false,
};

const PikiPost = ({ sectionTitle, title, options, initialComments, isHero, author, authorLevel, participants, onNavigateToUser }) => {
  const [selectedOption, setSelectedOption] = useState(null);
  const [hasVoted, setHasVoted] = useState(false);
  const [results, setResults] = useState(null);

  const handleSelectOption = (optId) => {
    if (!hasVoted) setSelectedOption(optId);
  };

  const handleSubmitVote = () => {
    if (selectedOption && !hasVoted) {
      setHasVoted(true);
      const option1Pct = Math.floor(Math.random() * 50) + 25;
      setResults({
        [options[0].id]: option1Pct,
        [options[1].id]: 100 - option1Pct,
      });
    }
  };

  const displayComments = (initialComments || []).slice(0, 1);
  const totalComments = initialComments ? initialComments.length * 15 : 120;

  const handleDetailClick = () => alert('상세 페이지로 이동합니다 (준비 중)');

  const handleAuthorClick = (e) => {
    e.stopPropagation();
    if (author === 'kingpiki' && onNavigateToUser) {
      onNavigateToUser(KINGPIKI_USER);
    }
  };

  const renderOptionsOrResults = () => {
    if (hasVoted && results) {
      return (
        <div className="piki-results-container">
          {options.map((opt) => (
            <div key={opt.id} className={`piki-result-bar ${selectedOption === opt.id ? 'selected' : ''}`}>
              <div className="piki-result-fill" style={{ width: `${results[opt.id]}%` }}></div>
              <div className="piki-result-content">
                <span className="piki-result-text">
                  <AppleEmoji emoji={opt.emoji} size={18} style={{ marginRight: '6px' }} /> {opt.text}
                </span>
                <span className="piki-result-percentage">{results[opt.id]}%</span>
              </div>
            </div>
          ))}
        </div>
      );
    }

    return (
      <div className="piki-options-wrapper">
        <div className="piki-options-container">
          {options.map((opt) => (
            <button
              key={opt.id}
              className={`piki-option-btn ${selectedOption === opt.id ? 'selected' : ''}`}
              onClick={() => handleSelectOption(opt.id)}
            >
              <AppleEmoji emoji={opt.emoji} size={28} className="piki-option-emoji" />
              <span className="piki-option-text">{opt.text}</span>
            </button>
          ))}
        </div>
        {selectedOption && !hasVoted && (
          <button className="piki-submit-vote-btn" onClick={handleSubmitVote}>
            선택완료
          </button>
        )}
      </div>
    );
  };

  /* ── Author 표시 (닉네임 + 레벨) ── */
  const AuthorLine = () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
      <img
        src={`https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(author)}&backgroundColor=f0f0f0`}
        alt={author}
        style={{ width: '24px', height: '24px', borderRadius: '50%', background: '#f0f0f0' }}
      />
      <button
        onClick={handleAuthorClick}
        style={{
          background: 'none', border: 'none', padding: 0,
          cursor: author === 'kingpiki' ? 'pointer' : 'default',
          fontFamily: 'inherit',
          display: 'flex', alignItems: 'center', gap: '5px',
        }}
      >
        <span style={{
          fontSize: '13px', fontWeight: '700',
          color: author === 'kingpiki' ? 'var(--accent-color)' : '#3a3a3c',
          textDecoration: author === 'kingpiki' ? 'none' : 'none',
        }}>
          {author}
        </span>
        {authorLevel && (
          <span style={{ fontSize: '11px', fontWeight: '500', color: '#aeaeb2' }}>
            Lv. {authorLevel}
          </span>
        )}
      </button>
    </div>
  );

  /* ── Hero ── */
  if (isHero) {
    return (
      <div className="piki-post-container hero-post">
        {sectionTitle && <div className="section-badge">{sectionTitle}</div>}
        <div className="piki-post">
          <button
            onClick={handleDetailClick}
            style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              width: '100%', background: 'none', border: 'none', padding: 0,
              cursor: 'pointer', textAlign: 'left', marginBottom: '1.5rem',
            }}
          >
            <h2 className="post-title" style={{ margin: 0, color: hasVoted ? 'var(--accent-color)' : 'var(--text-primary)', flex: 1 }}>
              {hasVoted ? '선택 완료!' : title}
            </h2>
            <ChevronRight size={20} strokeWidth={2.5} style={{ color: 'var(--text-secondary)', flexShrink: 0, marginLeft: '0.5rem' }} />
          </button>

          {renderOptionsOrResults()}

          {participants && (
            <div className="participants-count" style={{ marginTop: '1rem', cursor: 'pointer' }} onClick={handleDetailClick}>
              <Users size={16} />
              <span>{(participants + (hasVoted ? 1 : 0)).toLocaleString()}명 참여</span>
            </div>
          )}
        </div>
      </div>
    );
  }

  /* ── Optimized Card ── */
  return (
    <div className="piki-optimized-card">
      {sectionTitle && <div className="piki-tag">{sectionTitle}</div>}

      {/* 제목 – 클릭 → 상세 페이지 */}
      <button
        onClick={handleDetailClick}
        style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          width: '100%', background: 'none', border: 'none', padding: 0,
          cursor: 'pointer', textAlign: 'left', gap: '0.5rem',
        }}
      >
        <h2 className="piki-question" style={{ margin: 0, flex: 1, color: hasVoted ? '#007aff' : '#1c1c1e' }}>
          {hasVoted ? '선택 완료!' : title}
        </h2>
        <ChevronRight size={20} strokeWidth={2.5} style={{ color: '#c7c7cc', flexShrink: 0 }} />
      </button>

      {renderOptionsOrResults()}

      {/* Best Comment */}
      {displayComments.length > 0 && (
        <div className="piki-best-comment" style={{ cursor: 'pointer' }} onClick={handleDetailClick}>
          <span className="best-comment-author">
            <AppleEmoji emoji="💬" size={14} style={{ marginRight: '4px' }} />
            {displayComments[0].author}의 BEST 이유
          </span>
          <span className="best-comment-text">"{displayComments[0].text}"</span>
        </div>
      )}

      {/* Footer: 닉네임+레벨 / 참여수·댓글수 */}
      <div className="piki-card-footer">
        <div className="piki-author-info" style={{ cursor: 'default' }}>
          <AuthorLine />
        </div>
        <div className="piki-stats-info">
          <span style={{ cursor: 'pointer' }} onClick={handleDetailClick}>
            {(participants + (hasVoted ? 1 : 0)).toLocaleString()}명 참여
          </span>
          <span>•</span>
          <span style={{ cursor: 'pointer' }} onClick={handleDetailClick}>
            댓글 {totalComments}
          </span>
        </div>
      </div>
    </div>
  );
};

export default PikiPost;
