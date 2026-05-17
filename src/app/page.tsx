"use client";

import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  CheckSquare, 
  Flag, 
  BookOpen, 
  Plus, 
  Search, 
  Bell, 
  Crown,
  ChevronRight,
  MoreVertical,
  Calendar,
  CheckCircle2,
  Circle,
  Clock
} from 'lucide-react';

export default function Home() {
  const [activeTab, setActiveTab] = useState('dashboard');
  
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'tasks', label: 'Daily Tasks', icon: CheckSquare },
    { id: 'milestones', label: 'Milestones', icon: Flag },
    { id: 'learning', label: 'Learning Paths', icon: BookOpen },
  ];

  return (
    <div className="flex h-screen w-full bg-[#0b0f19] text-[#f8fafc] font-sans overflow-hidden selection:bg-[#d4af37] selection:text-[#0b0f19]">
      
      {/* Sidebar */}
      <aside className="w-64 border-r border-[#1e293b] bg-[#0b0f19] flex flex-col hidden md:flex">
        <div className="h-20 flex items-center px-8 border-b border-[#1e293b]">
          <Crown className="w-8 h-8 text-[#d4af37] mr-3" />
          <h1 className="text-2xl font-bold tracking-wide text-[#f8fafc]">Aegis</h1>
        </div>
        
        <nav className="flex-1 py-8 px-4 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center px-4 py-3 rounded-lg transition-all duration-300 ${
                  isActive 
                    ? 'bg-[#131a2a] text-[#d4af37] border border-[#1e293b] shadow-[0_0_15px_rgba(212,175,55,0.05)]' 
                    : 'text-[#94a3b8] hover:bg-[#131a2a] hover:text-[#f8fafc]'
                }`}
              >
                <Icon className={`w-5 h-5 mr-4 ${isActive ? 'text-[#d4af37]' : ''}`} />
                <span className="font-medium">{item.label}</span>
                {isActive && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-[#d4af37]" />}
              </button>
            )
          })}
        </nav>

        <div className="p-6 border-t border-[#1e293b]">
          <div className="flex items-center">
            <div className="w-10 h-10 rounded-full bg-[#131a2a] border border-[#d4af37] flex items-center justify-center text-[#d4af37] font-bold">
              HA
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-[#f8fafc]">Harish</p>
              <p className="text-xs text-[#d4af37]">Premium Member</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Header */}
        <header className="h-20 border-b border-[#1e293b] bg-[#0b0f19] flex items-center justify-between px-8 md:px-12">
          <div className="flex items-center text-[#94a3b8]">
            <Search className="w-5 h-5 mr-3" />
            <input 
              type="text" 
              placeholder="Search tasks, milestones..." 
              className="bg-transparent border-none outline-none text-[#f8fafc] placeholder-[#94a3b8] w-64"
            />
          </div>
          
          <div className="flex items-center space-x-6">
            <button className="text-[#94a3b8] hover:text-[#d4af37] transition-colors relative">
              <Bell className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#d4af37] rounded-full"></span>
            </button>
            <button className="bg-[#d4af37] hover:bg-[#c5a059] text-[#0b0f19] px-5 py-2.5 rounded-lg font-semibold flex items-center transition-all shadow-[0_0_20px_rgba(212,175,55,0.2)]">
              <Plus className="w-4 h-4 mr-2" />
              New Goal
            </button>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-8 md:p-12 pb-24">
          <div className="max-w-6xl mx-auto space-y-12">
            
            {/* Welcome Section */}
            <section>
              <h2 className="text-4xl font-bold mb-2 tracking-tight text-[#f8fafc]">Welcome back, Harish</h2>
              <p className="text-[#94a3b8] text-lg">Your empire awaits. You have <span className="text-[#d4af37] font-medium">4</span> tasks to conquer today.</p>
            </section>

            {/* Dashboard Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              
              {/* Left Column (Wider) */}
              <div className="lg:col-span-2 space-y-8">
                
                {/* Active Milestones */}
                <section>
                  <div className="flex justify-between items-end mb-6">
                    <h3 className="text-xl font-semibold text-[#f8fafc] flex items-center">
                      <Flag className="w-5 h-5 mr-3 text-[#d4af37]" />
                      Active Milestones
                    </h3>
                    <button className="text-sm text-[#94a3b8] hover:text-[#d4af37] transition-colors">View All</button>
                  </div>
                  
                  <div className="bg-[#131a2a] border border-[#1e293b] rounded-2xl p-6 transition-transform hover:-translate-y-1 duration-300">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h4 className="text-lg font-medium text-[#f8fafc] mb-1">Q3 Product Launch</h4>
                        <p className="text-sm text-[#94a3b8]">Complete all beta features and marketing material.</p>
                      </div>
                      <div className="bg-[#0b0f19] px-3 py-1 rounded border border-[#1e293b] text-xs text-[#d4af37] font-medium">
                        Due in 14 days
                      </div>
                    </div>
                    
                    <div className="mt-6">
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-[#94a3b8]">Progress</span>
                        <span className="text-[#d4af37] font-bold">68%</span>
                      </div>
                      <div className="w-full h-2 bg-[#0b0f19] rounded-full overflow-hidden">
                        <div className="h-full bg-[#d4af37] rounded-full w-[68%]"></div>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Daily Roadmap */}
                <section>
                  <div className="flex justify-between items-end mb-6">
                    <h3 className="text-xl font-semibold text-[#f8fafc] flex items-center">
                      <CheckSquare className="w-5 h-5 mr-3 text-[#d4af37]" />
                      Daily Roadmap
                    </h3>
                  </div>

                  <div className="space-y-3">
                    {[
                      { id: 1, title: 'Review Q3 Design Mocks', time: '10:00 AM', done: true },
                      { id: 2, title: 'Finalize Auth Flow Integration', time: '01:00 PM', done: false },
                      { id: 3, title: 'Sync with Marketing Team', time: '03:30 PM', done: false },
                      { id: 4, title: 'Draft Release Notes', time: '05:00 PM', done: false },
                    ].map((task) => (
                      <div key={task.id} className="group bg-[#131a2a] border border-[#1e293b] hover:border-[#d4af37]/30 rounded-xl p-4 flex items-center transition-all duration-300">
                        <button className="flex-shrink-0 mr-4 text-[#94a3b8] hover:text-[#d4af37] transition-colors">
                          {task.done ? <CheckCircle2 className="w-6 h-6 text-[#d4af37]" /> : <Circle className="w-6 h-6" />}
                        </button>
                        <div className={`flex-1 ${task.done ? 'opacity-50' : ''}`}>
                          <p className={`font-medium ${task.done ? 'line-through text-[#94a3b8]' : 'text-[#f8fafc]'}`}>{task.title}</p>
                        </div>
                        <div className="flex items-center text-xs text-[#94a3b8] mr-4">
                          <Clock className="w-3 h-3 mr-1" />
                          {task.time}
                        </div>
                        <button className="opacity-0 group-hover:opacity-100 text-[#94a3b8] hover:text-[#f8fafc] transition-opacity">
                          <MoreVertical className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </section>
                
              </div>

              {/* Right Column (Narrower) */}
              <div className="space-y-8">
                
                {/* Learning Path */}
                <section>
                  <div className="flex justify-between items-end mb-6">
                    <h3 className="text-xl font-semibold text-[#f8fafc] flex items-center">
                      <BookOpen className="w-5 h-5 mr-3 text-[#d4af37]" />
                      Learning Path
                    </h3>
                  </div>
                  
                  <div className="bg-[#131a2a] border border-[#1e293b] rounded-2xl overflow-hidden group">
                    <div className="h-32 bg-[#1c263d] relative overflow-hidden">
                      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 20px 20px, #d4af37 2px, transparent 0)', backgroundSize: '40px 40px' }}></div>
                      <div className="absolute bottom-4 left-4">
                        <span className="bg-[#0b0f19]/80 backdrop-blur-sm border border-[#1e293b] text-[#f8fafc] text-xs px-2 py-1 rounded">Advanced Next.js</span>
                      </div>
                    </div>
                    <div className="p-5">
                      <h4 className="text-md font-medium text-[#f8fafc] mb-2">Mastering Server Actions</h4>
                      <p className="text-sm text-[#94a3b8] mb-4 line-clamp-2">Deep dive into data mutations and optimistic UI updates using React 19 and Next.js.</p>
                      
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-[#d4af37] font-medium">Module 3 of 8</span>
                        <button className="flex items-center text-sm text-[#f8fafc] hover:text-[#d4af37] transition-colors">
                          Continue <ChevronRight className="w-4 h-4 ml-1" />
                        </button>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Focus Timer or Stats */}
                <section>
                  <div className="bg-[#131a2a] border border-[#1e293b] rounded-2xl p-6 text-center">
                    <h4 className="text-[#94a3b8] text-sm uppercase tracking-wider mb-2">Productivity Score</h4>
                    <div className="text-5xl font-light text-[#f8fafc] my-4 font-mono">
                      84<span className="text-2xl text-[#d4af37]">%</span>
                    </div>
                    <p className="text-sm text-[#94a3b8]">You are in the top 5% of performers this week. Keep up the royal momentum.</p>
                  </div>
                </section>
                
              </div>

            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
