import React from 'react';
import { Home, Users, Search, PlusSquare, MessageCircle, User } from 'lucide-react';
import './BottomNav.css';

const BottomNav = ({ activeTab, onChangeTab }) => {
  return (
    <nav className="bottom-nav">
      <button 
        className={`nav-item ${activeTab === 'home' ? 'active' : ''}`}
        onClick={() => onChangeTab('home')}
      >
        <Home className="nav-icon" strokeWidth={activeTab === 'home' ? 2.5 : 1.5} />
      </button>
      <button 
        className={`nav-item ${activeTab === 'follow' ? 'active' : ''}`}
        onClick={() => onChangeTab('follow')}
      >
        <Users className="nav-icon" strokeWidth={activeTab === 'follow' ? 2.5 : 1.5} />
      </button>
      <button 
        className={`nav-item ${activeTab === 'search' ? 'active' : ''}`}
        onClick={() => onChangeTab('search')}
      >
        <Search className="nav-icon" strokeWidth={activeTab === 'search' ? 2.5 : 1.5} />
      </button>
      <button 
        className={`nav-item ${activeTab === 'add' ? 'active' : ''}`}
        onClick={() => onChangeTab('add')}
      >
        <PlusSquare className="nav-icon" strokeWidth={activeTab === 'add' ? 2.5 : 1.5} />
      </button>
      <button 
        className={`nav-item ${activeTab === 'chat' ? 'active' : ''}`}
        onClick={() => onChangeTab('chat')}
      >
        <MessageCircle className="nav-icon" strokeWidth={activeTab === 'chat' ? 2.5 : 1.5} />
      </button>
      <button 
        className={`nav-item ${activeTab === 'profile' ? 'active' : ''}`}
        onClick={() => onChangeTab('profile')}
      >
        <User className="nav-icon" strokeWidth={activeTab === 'profile' ? 2.5 : 1.5} />
      </button>
    </nav>
  );
};

export default BottomNav;
