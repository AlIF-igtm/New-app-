import { useState, useEffect } from 'react';
import { collection, query, limit, getDocs } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Search, Grid } from 'lucide-react';

export default function Explore() {
  const [posts, setPosts] = useState<any[]>([]);

  useEffect(() => {
    const fetch = async () => {
      const q = query(collection(db, 'posts'), limit(30));
      const snap = await getDocs(q);
      setPosts(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    };
    fetch();
  }, []);

  return (
    <div className="p-4 space-y-6">
      <div className="relative max-w-md mx-auto">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 w-5 h-5" />
        <input 
          type="text" 
          placeholder="Search for creators or inspiration..." 
          className="w-full bg-zinc-900 rounded-full py-4 pl-12 pr-4 text-sm focus:ring-2 focus:ring-blue-500 border-none placeholder:text-zinc-600 transition-all"
        />
      </div>

      <div className="grid grid-cols-3 gap-1 md:gap-4">
        {posts.map((post) => (
          <div key={post.id} className={`aspect-square bg-zinc-900 relative group overflow-hidden ${post.isReel ? 'col-span-1 row-span-1' : ''}`}>
             <img src={post.contentURL} alt="p" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
             <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
        ))}
        {posts.length === 0 && (
          <div className="col-span-3 py-20 text-center">
             <Grid className="w-12 h-12 text-zinc-800 mx-auto mb-4" />
             <p className="text-zinc-500 font-bold uppercase tracking-widest">Nothing to explore yet</p>
          </div>
        )}
      </div>
    </div>
  );
}
