import { useState, useEffect } from 'react';
import { collection, query, orderBy, onSnapshot, limit } from 'firebase/firestore';
import { db } from '../lib/firebase';
import PostCard from '../components/PostCard';
import StoryBar from '../components/StoryBar';
import { motion, AnimatePresence } from 'motion/react';

export default function Home() {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'posts'), orderBy('createdAt', 'desc'), limit(20));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const postsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setPosts(postsData);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  return (
    <div className="pb-20 md:pb-0">
      <StoryBar />
      
      <div className="max-w-xl mx-auto py-8 px-4">
        <AnimatePresence mode="popLayout">
          {loading ? (
            <div className="space-y-8">
              {[1, 2, 3].map(i => (
                <div key={i} className="animate-pulse space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-zinc-900" />
                    <div className="h-4 w-24 bg-zinc-900 rounded" />
                  </div>
                  <div className="aspect-square bg-zinc-900 rounded-xl" />
                </div>
              ))}
            </div>
          ) : posts.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <h2 className="text-xl font-bold mb-2">Welcome to ConnectSphere</h2>
              <p className="text-zinc-500">Follow people to see their posts here!</p>
            </motion.div>
          ) : (
            <div className="space-y-12">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
