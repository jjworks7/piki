import React, { useState } from 'react';
import { Search, Heart, MessageCircle, Send, Bookmark, MoreHorizontal, Users } from 'lucide-react';
import './HomeFeed.css';

const PikiPost = ({ sectionTitle, title, options, initialComments, isHero, author, participants }) => {
  const [selectedOption, setSelectedOption] = useState(null);
  const [isLiked, setIsLiked] = useState(false);
  const [hasVoted, setHasVoted] = useState(false);
  const [results, setResults] = useState(null);
  
  const handleSelectOption = (optId) => {
    if (!hasVoted) {
      setSelectedOption(optId);
    }
  };

  const handleSubmitVote = () => {
    if (selectedOption && !hasVoted) {
      setHasVoted(true);
      
      // 임의의 선택 비율 생성 (합쳐서 100%)
      const option1Pct = Math.floor(Math.random() * 50) + 25; // 25% ~ 75%
      const option2Pct = 100 - option1Pct;
      
      setResults({
        [options[0].id]: option1Pct,
        [options[1].id]: option2Pct
      });
    }
  };

  const displayComments = (initialComments || []).slice(0, 2);
  const totalComments = initialComments ? initialComments.length * 15 : 120;
  const likesCount = participants ? Math.floor(participants * 0.15) : 0;

  const handleDetailClick = () => {
    alert("상세 페이지로 이동합니다 (준비 중)");
  };

  const renderOptionsOrResults = () => {
    if (hasVoted && results) {
      return (
        <div className="piki-results-container">
          {options.map((opt) => (
            <div key={opt.id} className={`piki-result-bar ${selectedOption === opt.id ? 'selected' : ''}`}>
              <div className="piki-result-fill" style={{ width: `${results[opt.id]}%` }}></div>
              <div className="piki-result-content">
                <span className="piki-result-text">{opt.emoji} {opt.text}</span>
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
              <span className="piki-option-emoji">{opt.emoji}</span>
              <span className="piki-option-text">{opt.text}</span>
            </button>
          ))}
        </div>
        
        {selectedOption && !hasVoted && (
          <button 
            className="piki-submit-vote-btn"
            onClick={handleSubmitVote}
          >
            선택완료
          </button>
        )}
      </div>
    );
  };

  if (isHero) {
    return (
      <div className="piki-post-container hero-post">
        {sectionTitle && (
          <div className="section-badge">
            {sectionTitle}
          </div>
        )}
        <div className="piki-post">
          <div 
            style={{ display: 'flex', alignItems: 'center', cursor: 'pointer', marginBottom: '1.5rem', position: 'relative' }}
            onClick={handleDetailClick}
          >
            <div style={{ width: '100%', textAlign: 'center' }}>
              {!hasVoted && <h2 className="post-title" style={{ margin: 0 }}>{title}</h2>}
              {hasVoted && <h2 className="post-title" style={{ margin: 0, color: 'var(--accent-color)' }}>선택 완료!</h2>}
            </div>
            <span style={{ fontSize: '1.4rem', position: 'absolute', right: 0 }}>🔍</span>
          </div>
          
          {renderOptionsOrResults()}

          {participants && (
            <div 
              className="participants-count" 
              style={{ marginTop: '1rem', cursor: 'pointer' }}
              onClick={handleDetailClick}
            >
              <Users size={16} />
              <span>{(participants + (hasVoted ? 1 : 0)).toLocaleString()}명 참여</span>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Optimized Polling App UI (Modern Card)
  return (
    <div className="piki-optimized-card">
      {sectionTitle && (
        <div className="piki-tag">{sectionTitle}</div>
      )}
      
      <div 
        style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}
        onClick={handleDetailClick}
      >
        {!hasVoted && <h2 className="piki-question" style={{ margin: 0 }}>{title}</h2>}
        {hasVoted && <h2 className="piki-question" style={{ margin: 0, color: '#007aff' }}>선택 완료!</h2>}
        <span style={{ fontSize: '1.4rem' }}>🔍</span>
      </div>

      {renderOptionsOrResults()}

      {/* Best Comment Preview */}
      {displayComments.length > 0 && (
        <div 
          className="piki-best-comment"
          style={{ cursor: 'pointer' }}
          onClick={handleDetailClick}
        >
          <span className="best-comment-author">💬 {displayComments[0].author}의 BEST 이유</span>
          <span className="best-comment-text">"{displayComments[0].text}"</span>
        </div>
      )}

      {/* Footer Info */}
      <div className="piki-card-footer">
        <div className="piki-author-info">
          <img 
            src={`https://api.dicebear.com/7.x/adventurer/svg?seed=${encodeURIComponent(author)}&backgroundColor=f0f0f0`} 
            alt={author} 
          />
          <span>{author}</span>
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
