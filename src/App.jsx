'use client';

import React, { useState, useEffect, useRef } from 'react';
import './App.css';

// Components
import MobileHeader from './components/MobileHeader';
import Sidebar from './components/Sidebar';
import ProfileTab from './components/tabs/ProfileTab';
import ExperienceTab from './components/tabs/ExperienceTab';
import SystemsTab from './components/tabs/SystemsTab';
import ReferencesTab from './components/tabs/ReferencesTab';
import ChatTab from './components/tabs/ChatTab';
import BottomNav from './components/BottomNav';
import NetworkBackground from './components/NetworkBackground';

export default function App() {
  const [activeTab, setActiveTab] = useState('profile');
  const [theme, setTheme] = useState('dark');
  const [messages, setMessages] = useState([]);
  const mainRef = useRef(null);

  useEffect(() => {
    document.documentElement.className = theme === 'light' ? 'theme-light' : 'theme-dark';
  }, [theme]);

  // Scroll to top on both inner glass container and mobile window viewport when changing tabs
  useEffect(() => {
    if (mainRef.current) {
      mainRef.current.scrollTo({ top: 0 });
    }
    window.scrollTo({ top: 0 });
  }, [activeTab]);

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile':
        return <ProfileTab />;
      case 'experience':
        return <ExperienceTab />;
      case 'systems':
        return <SystemsTab />;
      case 'references':
        return <ReferencesTab />;
      case 'assistant':
        return <ChatTab messages={messages} setMessages={setMessages} />;
      default:
        return <ProfileTab />;
    }
  };

  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden relative">
      {/* Background Architectural Layer & Dynamic Gradient Overlay */}
      <NetworkBackground />
      <div className="bg-overlay"></div>

      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Mobile Top Header Navigation */}
      <MobileHeader 
        theme={theme} 
        setTheme={setTheme} 
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Responsive Layout Container (Clipping viewport scroll on mobile so text never goes under header) */}
      <div className="flex-1 pt-16 lg:pt-5 pb-24 lg:pb-5 px-4 lg:px-10 overflow-hidden flex items-start justify-center z-10">
        <div className="w-full h-full max-w-[1400px] grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-5 lg:gap-6 lg:items-stretch lg:h-full">

          {/* Desktop Executive Sidebar */}
          <Sidebar 
            activeTab={activeTab} 
            setActiveTab={setActiveTab} 
            theme={theme} 
            setTheme={setTheme} 
          />

          {/* Primary Viewport Content Glass Panel */}
          <main className="glass-panel glass-panel-strong overflow-hidden flex flex-col h-full rounded-3xl border border-white/10 relative">
            <div 
              ref={mainRef}
              className="p-6 sm:p-8 lg:p-10 lg:pb-24 flex-1 overflow-y-auto custom-scrollbar scroll-smooth flex flex-col justify-between"
            >
              {renderTabContent()}
            </div>
          </main>

        </div>
      </div>
    </div>
  );
}
