import { useState } from 'react';
import { MessageCircle, Search, Edit, Send, Info, Palette, ShieldAlert, Users, X, Plus, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { clsx } from 'clsx';

const CHAT_THEMES = [
  { id: 'default', bg: 'bg-zinc-950', bubble: 'bg-blue-600' },
  { id: 'sunset', bg: 'bg-orange-950/20', bubble: 'bg-orange-600' },
  { id: 'emerald', bg: 'bg-emerald-950/20', bubble: 'bg-emerald-600' },
  { id: 'rose', bg: 'bg-rose-950/20', bubble: 'bg-rose-600' },
  { id: 'purple', bg: 'bg-purple-950/20', bubble: 'bg-purple-600' },
];

const MOCK_USERS = [
  { id: 'u1', name: 'alex_j', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alex' },
  { id: 'u2', name: 'sarah.k', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah' },
  { id: 'u3', name: 'mike_r', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=mike' },
  { id: 'u4', name: 'emma_w', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=emma' },
  { id: 'u5', name: 'david_b', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=david' },
];

export default function Messages() {
  const [activeChat, setActiveChat] = useState<any>(null);
  const [chatTheme, setChatTheme] = useState(CHAT_THEMES[0]);
  const [showInfo, setShowInfo] = useState(false);
  const [messageText, setMessageText] = useState('');
  const [isGroupModalOpen, setIsGroupModalOpen] = useState(false);
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
  const [groupName, setGroupName] = useState('');

  const [messages, setMessages] = useState<any[]>([
    { id: 'm1', sender: 'them', text: 'Hey! Did you see the new course I posted? 🎓' },
    { id: 'm2', sender: 'me', text: 'Not yet, checking it out now! 🚀' }
  ]);

  const [chats, setChats] = useState<any[]>([
    { id: 1, name: 'alex_j', lastMessage: 'Sent a reel', time: '2h', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alex', type: 'individual' },
    { id: 2, name: 'sarah.k', lastMessage: 'See you tomorrow!', time: '5h', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah', type: 'individual' },
    { id: 3, name: 'mike_r', lastMessage: 'That looks awesome', time: '1d', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=mike', type: 'individual' },
  ]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageText.trim()) return;
    const newMsg = { id: Date.now().toString(), sender: 'me', text: messageText };
    setMessages([...messages, newMsg]);
    setMessageText('');
  };

  const unsend = (id: string) => {
    if (confirm('Unsend this message?')) {
      setMessages(messages.filter(m => m.id !== id));
    }
  };

  const createGroup = () => {
    if (!groupName || selectedUsers.length < 2) return;
    const newGroup = {
      id: Date.now(),
      name: groupName,
      lastMessage: 'Group created',
      time: 'Just now',
      image: `https://api.dicebear.com/7.x/initials/svg?seed=${groupName}`,
      type: 'group',
      participants: selectedUsers
    };
    setChats([newGroup, ...chats]);
    setIsGroupModalOpen(false);
    setSelectedUsers([]);
    setGroupName('');
  };

  const toggleUserSelection = (userId: string) => {
    setSelectedUsers(prev => 
      prev.includes(userId) ? prev.filter(id => id !== userId) : [...prev, userId]
    );
  };

  return (
    <div className="h-screen flex bg-black">
      {/* Sidebar */}
      <div className={activeChat ? "hidden md:flex flex-col w-full md:w-80 border-r border-zinc-800" : "flex flex-col w-full md:w-80 border-r border-zinc-800"}>
        <div className="p-6 flex items-center justify-between">
          <h2 className="text-xl font-bold tracking-tight">Messages</h2>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setIsGroupModalOpen(true)}
              className="p-2 hover:bg-zinc-800 rounded-full transition-colors text-zinc-400 hover:text-white"
              title="Create Group Chat"
            >
              <Users className="w-5 h-5" />
            </button>
            <Edit className="w-6 h-6 cursor-pointer text-zinc-400 hover:text-white" />
          </div>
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
              <div className="relative">
                <div className="w-14 h-14 rounded-full overflow-hidden flex-shrink-0 bg-zinc-800 border border-white/5">
                  <img src={chat.image} alt={chat.name} className="w-full h-full object-cover" />
                </div>
                {chat.type === 'group' && (
                  <div className="absolute -bottom-1 -right-1 bg-black p-1 rounded-full border border-zinc-800">
                    <Users className="w-3 h-3 text-blue-500" />
                  </div>
                )}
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

      <div className={clsx(
        "flex-1 flex", 
        activeChat ? chatTheme.bg : "hidden md:flex items-center justify-center text-center p-10 h-full"
      )}>
        {activeChat ? (
          <div className="flex-1 flex flex-col h-full relative">
            <div className="p-4 border-b border-zinc-800 flex items-center justify-between bg-black/80 backdrop-blur-md z-12">
               <div className="flex items-center gap-3">
                  <button className="md:hidden p-2" onClick={() => setActiveChat(null)}>←</button>
                  <div className="w-10 h-10 rounded-full overflow-hidden bg-zinc-800 border border-white/10">
                    <img src={activeChat.image} alt={activeChat.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold">{activeChat.name}</span>
                    {activeChat.type === 'group' && (
                      <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Group Chat</span>
                    )}
                  </div>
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
               {messages.map((m) => (
                 <div key={m.id} className={clsx("flex group", m.sender === 'me' ? "justify-end" : "justify-start")}>
                    <div className="relative group/bubble flex flex-col">
                      {activeChat.type === 'group' && m.sender !== 'me' && (
                        <span className="text-[10px] text-zinc-500 mb-1 ml-1 uppercase font-bold">alex_j</span>
                      )}
                      <div className={clsx(
                        "rounded-2xl px-4 py-2 max-w-sm text-sm shadow-xl transition-all",
                        m.sender === 'me' ? `${chatTheme.bubble} rounded-br-none` : "bg-zinc-800/80 backdrop-blur-sm border border-white/5 rounded-bl-none"
                      )}>
                        {m.text}
                      </div>
                      {m.sender === 'me' && (
                        <button 
                          onClick={() => unsend(m.id)}
                          className="opacity-0 group-hover/bubble:opacity-100 absolute -left-12 top-1/2 -translate-y-1/2 text-[10px] text-zinc-500 hover:text-white uppercase font-bold tracking-widest transition-opacity"
                        >
                          Unsend
                        </button>
                      )}
                    </div>
                 </div>
               ))}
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

                  <div className="space-y-4">
                    <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500 px-4">Options</h4>
                    <div className="space-y-1">
                      <button className="w-full text-left px-4 py-3 hover:bg-zinc-800 rounded-xl transition-colors text-sm font-medium">Mute notifications</button>
                      <button className="w-full text-left px-4 py-3 hover:bg-zinc-800 rounded-xl transition-colors text-sm font-medium">Search in conversation</button>
                      {activeChat.type === 'group' && (
                        <button className="w-full text-left px-4 py-3 hover:bg-zinc-800 rounded-xl transition-colors text-sm font-medium">View Group Participants</button>
                      )}
                      <button 
                        onClick={() => alert(`Blocked ${activeChat.name}`)}
                        className="w-full text-left px-4 py-3 hover:bg-red-950/20 rounded-xl transition-colors text-sm font-medium text-red-500 flex items-center gap-3"
                      >
                        <ShieldAlert className="w-4 h-4" /> Block User
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="p-4 bg-black/80 backdrop-blur-md">
               <form onSubmit={handleSend} className="flex items-center gap-4 bg-zinc-900 rounded-full px-6 py-3 border border-white/5 shadow-2xl">
                  <input 
                    type="text" 
                    placeholder="Message..." 
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    className="flex-1 bg-transparent border-none focus:ring-0 text-sm placeholder:text-zinc-600"
                  />
                  <button type="submit" className="text-blue-500 font-bold uppercase tracking-widest text-xs hover:text-white transition-colors">Send</button>
               </form>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
             <div className="w-24 h-24 bg-zinc-900 border border-zinc-800 rounded-full flex items-center justify-center mx-auto">
                <MessageCircle className="w-12 h-12 text-white" />
             </div>
             <h2 className="text-2xl font-black italic tracking-tighter uppercase">Your Messages</h2>
             <p className="text-zinc-500 max-w-xs mx-auto">Send private photos and messages to a friend or group.</p>
             <button onClick={() => setIsGroupModalOpen(true)} className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full font-bold transition-all shadow-xl shadow-blue-500/20">Send Message</button>
          </div>
        )}
      </div>

      {/* Group Chat Modal */}
      <AnimatePresence>
        {isGroupModalOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-zinc-900 border border-white/10 w-full max-w-md rounded-3xl overflow-hidden shadow-2xl"
            >
              <div className="p-6 border-b border-white/5 flex items-center justify-between">
                <h3 className="text-xl font-bold tracking-tight">New Group Chat</h3>
                <button onClick={() => setIsGroupModalOpen(false)} className="p-2 hover:bg-white/5 rounded-full transition-colors text-zinc-500">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-6">
                <div>
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500 block mb-2 px-1">Group Name</label>
                  <input 
                    type="text" 
                    placeholder="Enter group name..."
                    value={groupName}
                    onChange={(e) => setGroupName(e.target.value)}
                    className="w-full bg-black rounded-xl p-4 border border-zinc-800 focus:border-blue-500 transition-colors placeholder:text-zinc-700"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500 block mb-2 px-1">Suggested Participants</label>
                  <div className="space-y-1 max-h-60 overflow-y-auto no-scrollbar">
                    {MOCK_USERS.map((user) => (
                      <div 
                        key={user.id}
                        onClick={() => toggleUserSelection(user.id)}
                        className={clsx(
                          "flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all",
                          selectedUsers.includes(user.id) ? "bg-white/10" : "hover:bg-white/5"
                        )}
                      >
                        <div className="flex items-center gap-3">
                          <img src={user.image} alt={user.name} className="w-10 h-10 rounded-full bg-zinc-800" />
                          <span className="font-bold text-sm">{user.name}</span>
                        </div>
                        <div className={clsx(
                          "w-5 h-5 rounded-full border flex items-center justify-center transition-all",
                          selectedUsers.includes(user.id) ? "bg-blue-600 border-blue-600" : "border-zinc-700"
                        )}>
                          {selectedUsers.includes(user.id) && <Check className="w-3 h-3 text-white" />}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4">
                  <button 
                    onClick={createGroup}
                    disabled={!groupName || selectedUsers.length < 2}
                    className="w-full bg-blue-600 disabled:opacity-50 disabled:grayscale py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-blue-700 transition-colors shadow-xl shadow-blue-500/20"
                  >
                    <Plus className="w-5 h-5" /> Create Group
                  </button>
                  <p className="text-center text-[10px] text-zinc-600 mt-4 uppercase font-bold tracking-widest">
                    Select at least 2 users to start a group
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}


