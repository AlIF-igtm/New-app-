import { useState } from 'react';
import { X, Image, Film, Plus } from 'lucide-react';
import { motion } from 'motion/react';
import { db } from '../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { User } from 'firebase/auth';

export default function CreatePostModal({ user, onClose }: { user: User, onClose: () => void }) {
  const [caption, setCaption] = useState('');
  const [url, setUrl] = useState('');
  const [type, setType] = useState<'photo' | 'video'>('photo');
  const [loading, setLoading] = useState(false);

  const handlePost = async () => {
    if (!url || !caption) return;
    setLoading(true);
    try {
      await addDoc(collection(db, 'posts'), {
        authorId: user.uid,
        authorUsername: user.email?.split('@')[0] || 'user',
        authorPhotoURL: user.photoURL,
        caption,
        contentURL: url,
        type,
        likesCount: 0,
        commentsCount: 0,
        createdAt: new Date().toISOString(),
        isReel: type === 'video'
      });
      onClose();
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
    >
      <motion.div 
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="bg-zinc-900 w-full max-w-xl rounded-3xl overflow-hidden shadow-2xl border border-white/10"
      >
        <div className="flex items-center justify-between p-4 border-b border-white/5">
          <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full"><X /></button>
          <h2 className="text-xl font-black tracking-tight uppercase">Create Post</h2>
          <button 
            onClick={handlePost}
            disabled={loading || !url}
            className="text-blue-500 font-bold hover:text-white transition-colors disabled:opacity-50"
          >
            {loading ? 'Posting...' : 'Share'}
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="aspect-video bg-black rounded-2xl flex flex-col items-center justify-center border-2 border-dashed border-zinc-800 relative group overflow-hidden">
             {url ? (
               type === 'video' ? (
                 <video src={url} className="w-full h-full object-cover" />
               ) : (
                 <img src={url} alt="preview" className="w-full h-full object-cover" />
               )
             ) : (
               <div className="text-center space-y-2">
                 <div className="w-12 h-12 bg-zinc-800 rounded-full flex items-center justify-center mx-auto">
                    <Plus className="text-zinc-500" />
                 </div>
                 <p className="text-zinc-500 text-sm">Enter Media URL Below</p>
               </div>
             )}
             {url && (
               <button 
                 onClick={() => setUrl('')}
                 className="absolute top-2 right-2 bg-black/50 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
               >
                 <X className="w-4 h-4" />
               </button>
             )}
          </div>

          <div className="flex gap-4">
             <button 
               onClick={() => setType('photo')}
               className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border transition-all ${type === 'photo' ? 'bg-white text-black border-white' : 'border-zinc-800 text-zinc-500'}`}
             >
               <Image className="w-4 h-4" /> Photo
             </button>
             <button 
               onClick={() => setType('video')}
               className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border transition-all ${type === 'video' ? 'bg-white text-black border-white' : 'border-zinc-800 text-zinc-500'}`}
             >
               <Film className="w-4 h-4" /> Video / Reel
             </button>
          </div>

          <div className="space-y-4">
             <input 
               type="text" 
               placeholder="Paste image/video URL here..." 
               value={url}
               onChange={(e) => setUrl(e.target.value)}
               className="w-full bg-zinc-800 border-none rounded-xl p-4 text-sm focus:ring-2 focus:ring-blue-500 placeholder:text-zinc-600 transition-all"
             />
             <textarea 
               placeholder="Write a caption..." 
               rows={4}
               value={caption}
               onChange={(e) => setCaption(e.target.value)}
               className="w-full bg-zinc-800 border-none rounded-xl p-4 text-sm focus:ring-2 focus:ring-blue-500 placeholder:text-zinc-600 transition-all resize-none"
             />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
