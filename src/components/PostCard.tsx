import { useState } from 'react';
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal } from 'lucide-react';
import { motion } from 'motion/react';
import { formatDistanceToNow } from 'date-fns';
import { db, auth } from '../lib/firebase';
import { doc, setDoc, deleteDoc, updateDoc, increment } from 'firebase/firestore';

export default function PostCard({ post }: { post: any }) {
  const [liked, setLiked] = useState(false); // Should check real state
  const [likesCount, setLikesCount] = useState(post.likesCount || 0);

  const handleDelete = async () => {
    if (!auth.currentUser || auth.currentUser.uid !== post.authorId) return;
    if (confirm('Are you sure you want to delete this post?')) {
      try {
        await deleteDoc(doc(db, 'posts', post.id));
      } catch (e) {
        console.error(e);
      }
    }
  };

  const handleLike = async () => {
    if (!auth.currentUser) return;
    const likeRef = doc(db, 'posts', post.id, 'likes', auth.currentUser.uid);
    try {
      if (liked) {
        setLiked(false);
        setLikesCount(prev => prev - 1);
        await deleteDoc(likeRef);
        await updateDoc(doc(db, 'posts', post.id), { likesCount: increment(-1) });
      } else {
        setLiked(true);
        setLikesCount(prev => prev + 1);
        await setDoc(likeRef, { createdAt: new Date().toISOString(), userId: auth.currentUser.uid });
        await updateDoc(doc(db, 'posts', post.id), { likesCount: increment(1) });
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="bg-black border border-zinc-900 rounded-2xl overflow-hidden shadow-2xl"
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-yellow-400 to-fuchsia-600 p-[2px]">
            <div className="w-full h-full rounded-full bg-black p-[2px] overflow-hidden">
               <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${post.authorUsername}`} alt="av" className="w-full h-full object-cover" />
            </div>
          </div>
          <div>
            <div className="font-bold text-sm tracking-tight">{post.authorUsername}</div>
            <div className="text-zinc-500 text-[10px] uppercase font-bold tracking-widest leading-none">
              {post.createdAt ? formatDistanceToNow(new Date(post.createdAt), { addSuffix: true }) : 'just now'}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {auth.currentUser?.uid === post.authorId && (
            <button 
              onClick={handleDelete}
              className="text-red-500/50 hover:text-red-500 text-[10px] font-bold uppercase tracking-widest transition-colors mr-2"
            >
              Delete
            </button>
          )}
          <button className="text-zinc-500 hover:text-white transition-colors">
            <MoreHorizontal className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Media */}
      <div className="aspect-square bg-zinc-900 relative group overflow-hidden">
        {post.type === 'video' ? (
          <video 
            src={post.contentURL} 
            className="w-full h-full object-cover"
            controls
            playsInline
          />
        ) : (
          <img 
            src={post.contentURL} 
            alt="post" 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
            referrerPolicy="no-referrer"
          />
        )}
      </div>

      {/* Actions */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <motion.button 
              whileTap={{ scale: 1.5 }}
              onClick={handleLike}
              className={liked ? "text-red-500" : "text-white hover:text-zinc-400"}
            >
              <Heart className={`w-7 h-7 ${liked ? "fill-current" : ""}`} />
            </motion.button>
            <button className="text-white hover:text-zinc-400 transition-colors">
              <MessageCircle className="w-7 h-7" />
            </button>
            <button className="text-white hover:text-zinc-400 transition-colors">
              <Send className="w-7 h-7" />
            </button>
          </div>
          <button className="text-white hover:text-zinc-400 transition-colors">
            <Bookmark className="w-7 h-7" />
          </button>
        </div>

        {/* Stats & Caption */}
        <div className="space-y-1">
          <div className="font-bold text-sm">{likesCount.toLocaleString()} likes</div>
          <div className="text-sm">
            <span className="font-bold mr-2">{post.authorUsername}</span>
            <span className="text-zinc-200">{post.caption}</span>
          </div>
          {post.commentsCount > 0 && (
            <button className="text-zinc-500 text-sm py-1">
              View all {post.commentsCount} comments
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
