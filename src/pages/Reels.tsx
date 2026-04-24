import { useState, useEffect } from 'react';
import { collection, query, where, limit, getDocs } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Tv, Heart, MessageCircle, Send, Music } from 'lucide-react';
import { motion } from 'motion/react';

export default function Reels() {
  const [reels, setReels] = useState<any[]>([]);

  useEffect(() => {
    const fetch = async () => {
      const q = query(collection(db, 'posts'), where('type', '==', 'video'), limit(10));
      const snap = await getDocs(q);
      setReels(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    };
    fetch();
  }, []);

  return (
    <div className="h-screen overflow-y-scroll snap-y snap-mandatory bg-black no-scrollbar">
      {reels.length > 0 ? reels.map((reel) => (
        <div key={reel.id} className="h-full w-full snap-start relative flex items-center justify-center bg-zinc-900">
           <video 
             src={reel.contentURL} 
             className="h-full w-full object-cover"
             autoPlay
             loop
             muted
             playsInline
           />
           
           <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

           {/* Info Overlay */}
           <div className="absolute bottom-10 left-6 right-16 space-y-4">
             <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full border-2 border-white overflow-hidden bg-zinc-800">
                   <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${reel.authorUsername}`} alt="p" />
                </div>
                <span className="font-bold text-lg drop-shadow-lg">{reel.authorUsername}</span>
                <button className="px-5 py-1.5 border border-white rounded-lg text-xs font-bold uppercase tracking-widest backdrop-blur-md">Follow</button>
             </div>
             <p className="text-sm drop-shadow-md max-w-xs">{reel.caption}</p>
             <div className="flex items-center gap-2 text-sm font-medium">
                <Music className="w-4 h-4" />
                <span className="marquee">Original Audio • {reel.authorUsername}</span>
             </div>
           </div>

           {/* Actions Overlay */}
           <div className="absolute bottom-10 right-4 flex flex-col items-center gap-6">
              <div className="flex flex-col items-center gap-1 group cursor-pointer">
                 <div className="bg-zinc-900/40 p-3 rounded-full backdrop-blur-md group-hover:scale-110 transition-transform">
                    <Heart className="w-8 h-8" />
                 </div>
                 <span className="text-xs font-bold">{reel.likesCount || 0}</span>
              </div>
              <div className="flex flex-col items-center gap-1 group cursor-pointer">
                 <div className="bg-zinc-900/40 p-3 rounded-full backdrop-blur-md group-hover:scale-110 transition-transform">
                    <MessageCircle className="w-8 h-8" />
                 </div>
                 <span className="text-xs font-bold">{reel.commentsCount || 0}</span>
              </div>
              <div className="cursor-pointer hover:scale-110 transition-transform">
                 <div className="bg-zinc-900/40 p-3 rounded-full backdrop-blur-md">
                    <Send className="w-8 h-8" />
                 </div>
              </div>
           </div>
        </div>
      )) : (
        <div className="h-full flex flex-col items-center justify-center text-center p-10">
           <Tv className="w-16 h-16 text-zinc-800 mb-4" />
           <h2 className="text-2xl font-black italic tracking-tighter uppercase mb-2">No Reels Yet</h2>
           <p className="text-zinc-500 max-w-xs">Be the first to post a vertical video to start the trend!</p>
        </div>
      )}
    </div>
  );
}
