import React, { useRef, useState } from 'react';
import PikiPost from './PikiPost';
import { ChevronDown } from 'lucide-react';
import './HomeFeed.css';

const mockFeedData = [
  {
    id: 1,
    title: '아침엔 밥 vs 빵',
    options: [{ id: 'rice', text: '밥', emoji: '🍚' }, { id: 'bread', text: '빵', emoji: '🍞' }],
    author: 'kingpiki',
    authorLevel: 52,
    participants: 12450,
    comments: [
      { id: 1, author: '한국인', text: '한국인은 밥심이죠!', time: '1시간 전', likes: 230 },
      { id: 2, author: '바쁜현대인', text: '출근 전엔 간단하게 빵이 최고예요.', time: '2시간 전', likes: 185 },
      { id: 3, author: '국밥러버', text: '뜨끈한 국물에 밥 말아먹어야 든든합니다.', time: '4시간 전', likes: 90 },
    ]
  },
  {
    id: 2,
    title: '여름 vs 겨울',
    options: [{ id: 'summer', text: '여름', emoji: '☀️' }, { id: 'winter', text: '겨울', emoji: '❄️' }],
    author: 'kingpiki',
    authorLevel: 52,
    participants: 45021,
    comments: [
      { id: 1, author: '눈사람', text: '추운 건 껴입으면 되는데 더운 건 답이 없어요.', time: '30분 전', likes: 500 },
      { id: 2, author: '물놀이', text: '바다 가고 수박 먹는 여름이 짱!', time: '1시간 전', likes: 420 },
      { id: 3, author: '모기극혐', text: '모기 때문에 무조건 겨울입니다.', time: '2시간 전', likes: 380 },
    ]
  },
  {
    id: 3,
    title: '짜장면 vs 짬뽕',
    options: [{ id: 'jjajang', text: '짜장면', emoji: '🍜' }, { id: 'jjambbong', text: '짬뽕', emoji: '🍲' }],
    author: 'kingpiki',
    authorLevel: 52,
    participants: 8900,
    comments: [
      { id: 1, author: '얼큰', text: '비 오는 날엔 무조건 짬뽕!', time: '10분 전', likes: 150 },
      { id: 2, author: '단짠', text: '짜장면 한 그릇의 행복을 모르시나요?', time: '20분 전', likes: 140 },
      { id: 3, author: '탕수육', text: '탕수육이랑 먹을 땐 짜장이 더 잘 어울려요.', time: '1시간 전', likes: 80 },
    ]
  },
  {
    id: 4,
    title: '영화관 vs 넷플릭스',
    options: [{ id: 'cinema', text: '영화관', emoji: '🍿' }, { id: 'netflix', text: '넷플릭스', emoji: '💻' }],
    author: 'kingpiki',
    authorLevel: 52,
    participants: 32100,
    comments: [
      { id: 1, author: '팝콘', text: '대형 스크린과 사운드는 포기 못하죠.', time: '5시간 전', likes: 600 },
      { id: 2, author: '집순이', text: '집에서 누워서 보는 게 최고 편해요.', time: '6시간 전', likes: 550 },
      { id: 3, author: '몰아보기', text: '주말에 넷플릭스 정주행하는 재미!', time: '10시간 전', likes: 400 },
    ]
  },
  {
    id: 5,
    title: '강아지 vs 고양이',
    options: [{ id: 'dog', text: '강아지', emoji: '🐶' }, { id: 'cat', text: '고양이', emoji: '🐱' }],
    author: 'kingpiki',
    authorLevel: 52,
    participants: 105400,
    comments: [
      { id: 1, author: '집사', text: '고양이의 매력에 한 번 빠지면 못 나옵니다.', time: '어제', likes: 1200 },
      { id: 2, author: '멍멍이', text: '주인만 바라보는 강아지가 최고죠.', time: '어제', likes: 1150 },
      { id: 3, author: '둘다좋아', text: '둘 다 너무 사랑스러워요 ㅠㅠ', time: '2일 전', likes: 890 },
    ]
  }
];

const HomeFeed = ({ onNavigateToUser }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [hasSnapped, setHasSnapped] = useState(false);
  const feedListRef = useRef(null);

  const handleScroll = (e) => {
    const scrollTop = e.target.scrollTop;
    if (scrollTop > 20) setIsScrolled(true);
    else setIsScrolled(false);

    if (scrollTop > 30 && scrollTop < 200 && !hasSnapped) {
      setHasSnapped(true);
      scrollToFeed();
    }
    if (scrollTop === 0) setHasSnapped(false);
  };

  const scrollToFeed = () => {
    feedListRef.current?.scrollIntoView({ behavior: 'smooth' });
    setHasSnapped(true);
  };

  return (
    <div className="home-feed-wrapper" onScroll={handleScroll}>
      
      {/* 히어로 섹션 */}
      <div className="hero-section" style={{ display: 'flex', flexDirection: 'column', height: '100%', width: '100%' }}>
        <div style={{ flex: 1 }}></div>

        <div style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
          <PikiPost
            sectionTitle="piki weekend"
            title="세계에서 가장 인기 있는 스포츠는?"
            options={[
              { id: 'soccer', text: '축구', emoji: '⚽' },
              { id: 'baseball', text: '야구', emoji: '⚾' }
            ]}
            isHero={true}
            participants={54321}
          />
        </div>

        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div
            className="view-more-text"
            onClick={scrollToFeed}
            style={{
              display: 'flex',
              alignItems: 'center',
              margin: 0,
              opacity: isScrolled ? 0 : 1,
              transition: 'opacity 0.3s ease-in-out',
              pointerEvents: isScrolled ? 'none' : 'auto',
              cursor: 'pointer'
            }}
          >
            <span>더 많은 piki 보기</span>
            <ChevronDown size={18} style={{ marginLeft: '4px' }} />
          </div>
        </div>
      </div>

      {/* 일반 피드 */}
      <div className="feed-list" ref={feedListRef}>
        {mockFeedData.map((feed) => (
          <PikiPost
            key={feed.id}
            sectionTitle={feed.id === 1 ? '추천 piki' : feed.id === 4 ? 'best piki' : null}
            title={feed.title}
            options={feed.options}
            author={feed.author}
            authorLevel={feed.authorLevel}
            participants={feed.participants}
            initialComments={feed.comments}
            isHero={false}
            onNavigateToUser={onNavigateToUser}
          />
        ))}
      </div>

    </div>
  );
};

export default HomeFeed;
