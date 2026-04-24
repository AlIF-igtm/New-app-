import { Outlet, NavLink } from 'react-router-dom';
import { Home, Search, Tv, MessageCircle, Heart, PlusSquare, Compass, UserCircle, LogOut, BookOpen } from 'lucide-react';
import { auth } from '../lib/firebase';
import { User } from 'firebase/auth';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import CreatePostModal from './CreatePostModal';
import ALUAssistant from './ALUAssistant';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function Layout({ user }: { user: User }) {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const handleLogout = () => auth.signOut();

  const navItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: Search, label: 'Search', path: '/explore' },
    { icon: Tv, label: 'Reels', path: '/reels' },
    { icon: MessageCircle, label: 'Messages', path: '/messages' },
    { icon: BookOpen, label: 'Courses', path: '/courses' },
    { icon: Heart, label: 'Notifications', path: '/notifications' },
    { icon: PlusSquare, label: 'Create', path: '#create', onClick: (e: any) => { e.preventDefault(); setIsCreateOpen(true); } },
    { icon: UserCircle, label: 'Profile', path: `/profile/${user.uid}` },
  ];

  return (
    <div className="flex h-screen bg-black text-white font-sans selection:bg-blue-500 selection:text-white">
      {/* Sidebar - Desktop */}
      <nav className="hidden md:flex flex-col w-72 border-r border-zinc-800 p-4 space-y-2">
        <div className="px-4 py-8 mb-4">
          <h1 className="text-2xl font-bold tracking-tighter italic">ConnectSphere</h1>
        </div>

        <div className="flex-1 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.label}
              to={item.path}
              onClick={item.onClick}
              className={({ isActive }) => cn(
                "flex items-center gap-4 p-3 rounded-xl transition-all duration-200 group hover:bg-zinc-900",
                item.path !== '#create' && isActive ? "font-bold text-white bg-zinc-900" : "text-zinc-400"
              )}
            >
              <item.icon className="w-7 h-7 group-hover:scale-110 transition-transform" />
              <span className="text-base">{item.label}</span>
            </NavLink>
          ))}
        </div>

        <button 
          onClick={handleLogout}
          className="flex items-center gap-4 p-3 rounded-xl text-zinc-400 hover:bg-zinc-900 hover:text-red-400 transition-all duration-200"
        >
          <LogOut className="w-7 h-7" />
          <span>Logout</span>
        </button>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto w-full max-w-4xl mx-auto md:mx-0 relative">
        <Outlet />
      </main>

      {/* ALU AI Assistant */}
      <ALUAssistant />

      {/* Create Post Modal */}
      <AnimatePresence>
        {isCreateOpen && (
          <CreatePostModal user={user} onClose={() => setIsCreateOpen(false)} />
        )}
      </AnimatePresence>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 border-t border-zinc-800 bg-black flex items-center justify-around px-4 z-50">
        {navItems.slice(0, 5).map((item) => (
          <NavLink
            key={item.label}
            to={item.path}
            onClick={item.onClick}
            className={({ isActive }) => cn(
              "flex flex-col items-center",
              item.path !== '#create' && isActive ? "text-white" : "text-zinc-500"
            )}
          >
            <item.icon className="w-6 h-6" />
          </NavLink>
        ))}
        <NavLink to={`/profile/${user.uid}`}>
          <div className="w-6 h-6 rounded-full bg-zinc-800 overflow-hidden border border-zinc-700">
             {user.photoURL && <img src={user.photoURL} alt="p" className="w-full h-full object-cover" referrerPolicy="no-referrer" />}
          </div>
        </NavLink>
      </nav>
    </div>
  );
}
