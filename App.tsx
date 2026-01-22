
import React, { useState, useEffect, useMemo } from 'react';
import { CHALLENGES, QUOTES, MILESTONES } from './constants';
import { UserState, DayProgress, Challenge } from './types';
import { storageService } from './services/storageService';
import Header from './components/Header';
import ProgressBar from './components/ProgressBar';
import ChallengeCard from './components/ChallengeCard';
import MilestoneCard from './components/MilestoneCard';
// Add Target to the imports from lucide-react
import { ChevronLeft, ChevronRight, Share2, Crown, Zap, RotateCcw, Target } from 'lucide-react';

const App: React.FC = () => {
  const [state, setState] = useState<UserState>(storageService.loadState());
  const [activeDay, setActiveDay] = useState<number>(1);
  const [showMilestone, setShowMilestone] = useState<number | null>(null);
  const [showSettings, setShowSettings] = useState(false);
  const [showShareModal, setShowShareModal] = useState<number | null>(null);

  // Initialize start date if not present
  useEffect(() => {
    if (!state.startDate) {
      const newState = { ...state, startDate: new Date().toISOString() };
      setState(newState);
      storageService.saveState(newState);
    }
    
    // Auto-select latest incomplete day or current day
    const completedDays = Object.keys(state.progress).map(Number);
    const lastCompleted = completedDays.length > 0 ? Math.max(...completedDays) : 0;
    const nextDay = Math.min(100, lastCompleted + 1);
    setActiveDay(nextDay);
  }, []);

  // Update storage whenever state changes
  useEffect(() => {
    storageService.saveState(state);
  }, [state]);

  const stats = useMemo(() => {
    // Explicitly cast Object.values to DayProgress[] to ensure 'status' is recognized
    const completed = (Object.values(state.progress) as DayProgress[]).filter(p => p.status === 'completed').length;
    
    // Simple streak calculation
    let streak = 0;
    // In a real app we'd compare consecutive dates, here we check consecutive day keys
    for (let i = activeDay; i >= 1; i--) {
      if (state.progress[i]?.status === 'completed') {
        streak++;
      } else if (i !== activeDay) {
        break;
      }
    }
    
    return { completed, streak };
  }, [state.progress, activeDay]);

  const activeChallenge = CHALLENGES.find(c => c.day === activeDay) || CHALLENGES[0];
  const activeProgress = state.progress[activeDay] || { status: 'none' };

  const handleUpdateStatus = (day: number, status: 'completed' | 'skipped', reflection?: string) => {
    const newState = {
      ...state,
      progress: {
        ...state.progress,
        [day]: { status, reflection, completedAt: new Date().toISOString() }
      }
    };
    setState(newState);

    if (status === 'completed') {
      // Check for milestones
      const milestone = MILESTONES.find(m => m.day === day);
      if (milestone) {
        setShowMilestone(day);
      }
      
      // Auto move to next day after a short delay
      if (day < 100) {
        setTimeout(() => setActiveDay(prev => Math.min(100, prev + 1)), 800);
      }
    }
  };

  const currentQuote = useMemo(() => QUOTES[activeDay % QUOTES.length], [activeDay]);

  const resetProgress = () => {
    if (confirm("Are you sure? This will wipe all 100 days of progress.")) {
      const newState = storageService.resetState();
      setState(newState);
      setActiveDay(1);
      setShowSettings(false);
    }
  };

  const togglePremium = () => {
    setState(prev => ({ ...prev, isPremium: !prev.isPremium }));
  };

  return (
    <div className="min-h-screen pb-20 max-w-md mx-auto bg-slate-50 relative flex flex-col">
      <Header onOpenSettings={() => setShowSettings(true)} isPremium={state.isPremium} />

      <main className="flex-1 px-4 py-6 overflow-y-auto">
        <ProgressBar completedCount={stats.completed} streak={stats.streak} />

        {/* Day Navigation */}
        <div className="flex items-center justify-between mb-6 bg-white rounded-2xl p-2 shadow-sm border border-slate-100">
          <button 
            disabled={activeDay === 1}
            onClick={() => setActiveDay(prev => prev - 1)}
            className="p-3 text-slate-400 disabled:opacity-30 hover:text-indigo-600 transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div className="text-center">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Active Focus</p>
            <p className="text-lg font-black text-slate-900">Day {activeDay} of 100</p>
          </div>
          <button 
            disabled={activeDay === 100}
            onClick={() => setActiveDay(prev => prev + 1)}
            className="p-3 text-slate-400 disabled:opacity-30 hover:text-indigo-600 transition-colors"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Today's Quote */}
        <div className="mb-8 px-4 text-center italic text-slate-500">
          <p className="text-sm leading-relaxed">&ldquo;{currentQuote}&rdquo;</p>
        </div>

        {/* Main Challenge UI */}
        <ChallengeCard 
          challenge={activeChallenge} 
          progress={activeProgress}
          onUpdateStatus={handleUpdateStatus}
          onShare={(day) => setShowShareModal(day)}
        />

        {/* Quick Day Jumper (Mobile Friendly Scroll) */}
        <div className="mt-10">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Quick Navigation</h4>
            <span className="text-[10px] text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">Last week</span>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-4 no-scrollbar">
            {CHALLENGES.slice(Math.max(0, activeDay - 4), Math.min(100, activeDay + 3)).map(c => {
              const p = state.progress[c.day]?.status;
              return (
                <button
                  key={c.day}
                  onClick={() => setActiveDay(c.day)}
                  className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center font-bold text-sm border-2 transition-all ${
                    activeDay === c.day 
                      ? 'bg-indigo-600 border-indigo-600 text-white scale-110 shadow-lg shadow-indigo-100' 
                      : p === 'completed'
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-600'
                        : 'bg-white border-slate-100 text-slate-400'
                  }`}
                >
                  {c.day}
                </button>
              );
            })}
          </div>
        </div>
      </main>

      {/* Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/40 backdrop-blur-sm">
          <div className="bg-white w-full max-w-md rounded-t-[32px] p-8 shadow-2xl animate-in slide-in-from-bottom duration-300">
            <div className="w-12 h-1.5 bg-slate-100 rounded-full mx-auto mb-8" />
            <h2 className="text-2xl font-black text-slate-900 mb-8">Settings</h2>
            
            <div className="space-y-4 mb-10">
              <button 
                onClick={togglePremium}
                className="w-full flex items-center justify-between p-4 bg-amber-50 rounded-2xl border border-amber-100 group transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-amber-100 rounded-xl text-amber-600">
                    <Crown className="w-5 h-5" />
                  </div>
                  <div className="text-left">
                    <p className="font-bold text-amber-900">Premium Mode</p>
                    <p className="text-xs text-amber-700">Advanced career resources & tools</p>
                  </div>
                </div>
                <div className={`w-12 h-6 rounded-full transition-colors relative ${state.isPremium ? 'bg-amber-500' : 'bg-slate-300'}`}>
                   <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${state.isPremium ? 'left-7' : 'left-1'}`} />
                </div>
              </button>

              <div className="p-4 bg-slate-50 rounded-2xl flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-white rounded-xl text-indigo-600 shadow-sm">
                    <Zap className="w-5 h-5" />
                  </div>
                  <div className="text-left">
                    <p className="font-bold text-slate-900">Push Notifications</p>
                    <p className="text-xs text-slate-500">Daily growth reminders</p>
                  </div>
                </div>
                <div className="text-xs font-bold text-slate-300">Soon</div>
              </div>

              <button 
                onClick={resetProgress}
                className="w-full flex items-center gap-4 p-4 text-red-500 hover:bg-red-50 rounded-2xl transition-colors"
              >
                <div className="p-2 bg-red-100 rounded-xl">
                  <RotateCcw className="w-5 h-5" />
                </div>
                <span className="font-bold">Reset 100-Day Challenge</span>
              </button>
            </div>

            <button 
              onClick={() => setShowSettings(false)}
              className="w-full bg-slate-900 text-white font-bold py-5 rounded-3xl"
            >
              Done
            </button>
          </div>
        </div>
      )}

      {/* Share Modal */}
      {showShareModal !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-900/80 backdrop-blur-md">
          <div className="bg-white rounded-[40px] w-full max-sm overflow-hidden shadow-2xl p-8 text-center">
            <div className="mb-8 p-6 bg-indigo-600 rounded-3xl text-white relative overflow-hidden">
               <div className="absolute top-0 right-0 p-4 opacity-10">
                 <Target className="w-32 h-32" />
               </div>
               <p className="text-[10px] font-bold uppercase tracking-widest mb-1">Career Achievement</p>
               <h3 className="text-3xl font-black mb-1">DAY {showShareModal}</h3>
               <p className="text-sm font-medium opacity-80">100 Days of Career Growth</p>
               <div className="mt-6 flex items-center justify-center gap-2">
                 <span className="h-[1px] w-8 bg-white/30" />
                 <span className="text-[10px] uppercase font-black">COMPLETED</span>
                 <span className="h-[1px] w-8 bg-white/30" />
               </div>
            </div>
            
            <h3 className="text-xl font-bold text-slate-900 mb-2">Awesome Work!</h3>
            <p className="text-slate-500 text-sm mb-8">Your professional network is going to be impressed by your consistency.</p>
            
            <div className="flex gap-3">
              <button 
                onClick={() => setShowShareModal(null)}
                className="flex-1 border-2 border-slate-100 text-slate-900 font-bold py-4 rounded-2xl hover:bg-slate-50"
              >
                Dismiss
              </button>
              <button 
                onClick={() => {
                  alert('Share functionality would trigger native sharing API here.');
                  setShowShareModal(null);
                }}
                className="flex-1 bg-indigo-600 text-white font-bold py-4 rounded-2xl shadow-lg shadow-indigo-100"
              >
                Share Card
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Milestone Overlay */}
      {showMilestone && (
        <MilestoneCard 
          milestone={MILESTONES.find(m => m.day === showMilestone)!} 
          onClose={() => setShowMilestone(null)} 
        />
      )}
    </div>
  );
};

export default App;
