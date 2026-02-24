'use client';

import { useState } from 'react';
import LoginForm from './LoginForm';
import SignupForm from './SignupForm';

interface AuthTabsProps {
  theme: any;
  initialTab?: 'login' | 'signup';
}

export default function AuthTabs({ theme, initialTab = 'login' }: AuthTabsProps) {
  const [activeTab, setActiveTab] = useState(initialTab);
  const isMagikPro = theme.name === 'magikpro';

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
      {/* Tabs */}
      <div className="flex border-b border-gray-200">
        <button
          onClick={() => setActiveTab('login')}
          className={`flex-1 py-4 text-center font-semibold transition-colors relative ${
            activeTab === 'login'
              ? isMagikPro ? 'text-blue-600' : 'text-emerald-600'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Sign In
          {activeTab === 'login' && (
            <div className={`absolute bottom-0 left-0 right-0 h-0.5 ${
              isMagikPro ? 'bg-blue-600' : 'bg-emerald-600'
            }`} />
          )}
        </button>
        <button
          onClick={() => setActiveTab('signup')}
          className={`flex-1 py-4 text-center font-semibold transition-colors relative ${
            activeTab === 'signup'
              ? isMagikPro ? 'text-blue-600' : 'text-emerald-600'
              : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          Sign Up
          {activeTab === 'signup' && (
            <div className={`absolute bottom-0 left-0 right-0 h-0.5 ${
              isMagikPro ? 'bg-blue-600' : 'bg-emerald-600'
            }`} />
          )}
        </button>
      </div>

      {/* Forms */}
      <div className="p-6 md:p-8">
        {activeTab === 'login' ? (
          <LoginForm theme={theme} onToggle={() => setActiveTab('signup')} />
        ) : (
          <SignupForm theme={theme} onToggle={() => setActiveTab('login')} />
        )}
      </div>
    </div>
  );
}