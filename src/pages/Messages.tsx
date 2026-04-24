import { useState } from 'react';
import { MessageCircle, Search, Edit, Send, Info, Palette, ShieldAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { clsx } from 'clsx';

const CHAT_THEMES = [
  { id: 'default', bg: 'bg-zinc-950', bubble: 'bg-blue-600' },
  { id: 'sunset', bg: 'bg-orange-950/20', bubble: 'bg-orange-600' },
  { id: 'emerald', bg: 'bg-emerald-950/20', bubble: 'bg-emerald-600' },
  { id: 'rose', bg: 'bg-rose-950/20', bubble: 'bg-rose-600' },
  { id: 'purple', bg: 'bg-purple-950/20', bubble: 'bg-purple-600' },
];

export default function Messages() {
  const [activeChat, setActiveChat] = useState<any>(null);
  const [chatTheme, setChatTheme] = useState(CHAT_THEMES[0]);
  const [showInfo, setShowInfo] = useState(false);

  const chats = [
    { id: 1, name: 'alex_j', lastMessage: 'Sent a reel', time: '2h', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alex' },
    { id: 2, name: 'sarah.k', lastMessage: 'See you tomorrow!', time: '5h', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah' },
    { id: 3, name: 'mike_r', lastMessage: 'That looks awesome', time: '1d', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=mike' },
  ];

  return (
    <div className="h-screen flex bg-black">
      {/* Sidebar */}
      <div className={activeChat ? "hidden md:flex flex-col w-full md:w-80 border-r border-zinc-800" : "flex flex-col w-full md:w-80 border-r border-zinc-800"}>
        <div className="p-6 flex items-center justify-between">
          <h2 className="text-xl font-bold tracking-tight">Messages</h2>
          <Edit className="w-6 h-6 cursor-pointer" />
        </div>
        
        <div className="px-4 mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <input 
              type="text" 
              placeholder="Search chats..." 
              className="w-full bg-zinc-900 rounded-xl py-3 pl-10 pr-4 text-sm border-none focus:ring-0 placeholder:text-zinc-600"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {chats.map((chat) => (
            <div 
              key={chat.id}
              onClick={() => {
                setActiveChat(chat);
                setShowInfo(false);
              }}
              className={`flex items-center gap-4 px-6 py-4 cursor-pointer hover:bg-zinc-900 transition-colors ${activeChat?.id === chat.id ? 'bg-zinc-900 border-r-2 border-white' : ''}`}
            >
              <div className="w-14 h-14 rounded-full overflow-hidden flex-shrink-0 bg-zinc-800">
                <img src={chat.image} alt={chat.name} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-bold text-sm truncate">{chat.name}</div>
                <div className="text-xs text-zinc-500 truncate flex items-center gap-1">
                  <span>{chat.lastMessage}</span>
                  <span>•</span>
                  <span>{chat.time}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className={clsx(
        "flex-1 flex", 
        activeChat ? chatTheme.bg : "hidden md:flex items-center justify-center text-center p-10 h-full"
      )}>
        {activeChat ? (
          <div className="flex-1 flex flex-col h-full relative">
            <div className="p-4 border-b border-zinc-800 flex items-center justify-between bg-black/80 backdrop-blur-md z-10">
               <div className="flex items-center gap-3">
                  <button className="md:hidden p-2" onClick={() => setActiveChat(null)}>←</button>
                  <div className="w-10 h-10 rounded-full overflow-hidden bg-zinc-800">
                    <img src={activeChat.image} alt={activeChat.name} />
                  </div>
                  <span className="font-bold">{activeChat.name}</span>
               </div>
               <div className="flex items-center gap-4">
                  <button 
                    onClick={() => {
                      const next = (CHAT_THEMES.indexOf(chatTheme) + 1) % CHAT_THEMES.length;
                      setChatTheme(CHAT_THEMES[next]);
                    }}
                    className="p-2 hover:bg-zinc-800 rounded-full transition-colors text-zinc-400 hover:text-white"
                  >
                    <Palette className="w-5 h-5" />
                  </button>
                  <button 
                    onClick={() => setShowInfo(!showInfo)}
                    className={clsx("p-2 rounded-full transition-colors", showInfo ? "bg-white text-black" : "text-zinc-500 hover:bg-zinc-800")}
                  >
                    <Info className="w-6 h-6" />
                  </button>
               </div>
            </div>

            <div className="flex-1 p-6 overflow-y-auto space-y-4">
               <div className="flex justify-start">
                  <div className="bg-zinc-800/80 backdrop-blur-sm border border-white/5 rounded-2xl rounded-bl-none px-4 py-2 max-w-sm text-sm">
                     Hey! Did you see the new course I posted? 🎓
                  </div>
               </div>
               <div className="flex justify-end">
                  <div className={clsx("rounded-2xl rounded-br-none px-4 py-2 max-w-sm text-sm shadow-xl", chatTheme.bubble)}>
                     Not yet, checking it out now! 🚀
                  </div>
               </div>
            </div>

            {/* Info Sidebar (Overlay on mobile) */}
            <AnimatePresence>
              {showInfo && (
                <motion.div 
                  initial={{ x: '100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '100%' }}
                  className="absolute top-16 right-0 bottom-0 w-full md:w-80 bg-zinc-900 border-l border-zinc-800 z-50 p-8 space-y-8"
                >
                  <div className="text-center space-y-4">
                    <div className="w-24 h-24 rounded-full overflow-hidden mx-auto bg-zinc-800">
                      <img src={activeChat.image} alt={activeChat.name} className="w-full h-full object-cover" />
                    </div>
                    <h3 className="text-xl font-bold tracking-tight">{activeChat.name}</h3>
                    <button className="text-xs font-bold uppercase tracking-widest text-blue-500 hover:underline">View Profile</button>
                  </div>

                  <div className="space-y-2">
                    <button className="w-full text-left px-4 py-3 hover:bg-zinc-800 rounded-xl transition-colors text-sm font-medium">Mute notifications</button>
                    <button className="w-full text-left px-4 py-3 hover:bg-zinc-800 rounded-xl transition-colors text-sm font-medium">Search in conversation</button>
                    <button 
                      onClick={() => alert(`Blocked ${activeChat.name}`)}
                      className="w-full text-left px-4 py-3 hover:bg-red-950/20 rounded-xl transition-colors text-sm font-medium text-red-500 flex items-center gap-3"
                    >
                      <ShieldAlert className="w-4 h-4" /> Block User
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="p-4 bg-black/80 backdrop-blur-md">
               <div className="flex items-center gap-4 bg-zinc-900 rounded-full px-6 py-3 border border-white/5 shadow-2xl">
                  <input 
                    type="text" 
                    placeholder="Message..." 
                    className="flex-1 bg-transparent border-none focus:ring-0 text-sm placeholder:text-zinc-600"
                  />
                  <button className="text-blue-500 font-bold uppercase tracking-widest text-xs hover:text-white transition-colors">Send</button>
               </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
             <div className="w-24 h-24 bg-zinc-900 border border-zinc-800 rounded-full flex items-center justify-center mx-auto">
                <MessageCircle className="w-12 h-12 text-white" />
             </div>
             <h2 className="text-2xl font-black italic tracking-tighter uppercase">Your Messages</h2>
             <p className="text-zinc-500 max-w-xs mx-auto">Send private photos and messages to a friend or group.</p>
             <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-bold transition-all shadow-xl shadow-blue-500/20">Send Message</button>
          </div>
        )}
      </div>
    </div>
  );
}

