import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { doc, getDoc, collection, query, where, getDocs, updateDoc, setDoc } from 'firebase/firestore';
import { db, auth } from '../lib/firebase';
import { Settings, Grid, Tv, Bookmark, UserCheck, UserPlus, Palette, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Profile({ user: currentUser }: { user: any }) {
  const { id } = useParams();
  const profileId = id || currentUser.uid;
  const [profile, setProfile] = useState<any>(null);
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [tab, setTab] = useState('posts');

  useEffect(() => {
    const fetchProfile = async () => {
      setLoading(true);
      try {
        const docRef = doc(db, 'users', profileId);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setProfile(docSnap.data());
        }

        const postsQuery = query(collection(db, 'posts'), where('authorId', '==', profileId));
        const postsSnap = await getDocs(postsQuery);
        setPosts(postsSnap.docs.map(d => ({ id: d.id, ...d.data() })));
      } catch (e) {
        console.error(e);
      }
      setLoading(false);
    };

    fetchProfile();
  }, [profileId]);

  const toggleTheme = async () => {
    if (!profile || profileId !== currentUser.uid) return;
    const newMode = profile.theme?.mode === 'light' ? 'dark' : 'light';
    const updatedTheme = { ...profile.theme, mode: newMode };
    setProfile({ ...profile, theme: updatedTheme });
    await updateDoc(doc(db, 'users', profileId), { theme: updatedTheme });
  };

  if (loading) return <div className="p-10 text-center animate-pulse">Loading Profile...</div>;
  if (!profile) return <div className="p-10 text-center">User not found</div>;

  return (
    <div className={`min-h-screen transition-colors duration-500 ${profile.theme?.mode === 'light' ? 'bg-zinc-50 text-black' : 'bg-black text-white'}`}>
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header Info */}
        <div className="flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-20 mb-12">
          <div className="relative group">
             <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-zinc-800 shadow-2xl">
                <img src={profile.photoURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=${profile.username}`} alt="profile" className="w-full h-full object-cover" />
             </div>
             {profileId === currentUser.uid && (
               <button className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-full">
                  <span className="text-xs font-bold uppercase tracking-widest text-white">Change Photo</span>
               </button>
             )}
          </div>

          <div className="flex-1 space-y-6 text-center md:text-left">
            <div className="flex flex-col md:flex-row items-center gap-4">
              <h2 className="text-2xl font-light tracking-tight">{profile.username}</h2>
              <div className="flex items-center gap-2">
                {profileId === currentUser.uid ? (
                  <>
                    <button className="px-5 py-1.5 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-sm font-bold transition-colors">Edit Profile</button>
                    <button 
                      onClick={() => {
                        navigator.clipboard.writeText(window.location.href);
                        alert('Profile link copied!');
                      }}
                      className="px-5 py-1.5 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-sm font-bold transition-colors"
                    >
                      Share Link
                    </button>
                    <button 
                      onClick={toggleTheme}
                      className="p-2 bg-zinc-800 hover:bg-zinc-700 rounded-lg transition-colors"
                      title="Toggle Theme"
                    >
                      <Palette className="w-5 h-5" />
                    </button>
                    <button className="p-2 hover:bg-zinc-900 rounded-lg transition-colors">
                      <Settings className="w-6 h-6" />
                    </button>
                  </>
                ) : (
                  <div className="flex items-center gap-2">
                    <button className="px-8 py-1.5 bg-blue-600 hover:bg-blue-700 rounded-lg text-sm font-bold flex items-center gap-2 transition-colors">
                      <UserPlus className="w-4 h-4" /> Follow
                    </button>
                    <button 
                      onClick={async () => {
                        if (confirm(`Block ${profile.username}?`)) {
                           const blockRef = doc(db, 'users', currentUser.uid, 'blocks', profileId);
                           await setDoc(blockRef, { createdAt: new Date().toISOString() });
                           alert('User blocked');
                        }
                      }}
                      className="px-4 py-1.5 bg-red-900/20 text-red-500 hover:bg-red-900/40 rounded-lg text-sm font-bold transition-colors"
                    >
                      Block
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center justify-center md:justify-start gap-10">
              <div className="text-center md:text-left">
                <span className="font-bold">{posts.length}</span> <span className="text-zinc-500 font-medium">posts</span>
              </div>
              <div className="text-center md:text-left cursor-pointer hover:opacity-70">
                <span className="font-bold">{profile.followersCount || 0}</span> <span className="text-zinc-500 font-medium">followers</span>
              </div>
              <div className="text-center md:text-left cursor-pointer hover:opacity-70">
                <span className="font-bold">{profile.followingCount || 0}</span> <span className="text-zinc-500 font-medium">following</span>
              </div>
            </div>

            <div>
              <div className="font-bold">{profile.nickname || profile.username}</div>
              <p className="text-sm text-zinc-400 whitespace-pre-wrap mt-1">{profile.bio || 'No bio yet.'}</p>
            </div>
            
            {profile.interests && profile.interests.length > 0 && (
              <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                {profile.interests.map((interest: string) => (
                  <span key={interest} className="px-3 py-1 bg-zinc-900/50 rounded-full text-[10px] uppercase font-bold tracking-widest text-zinc-500 border border-zinc-800">
                    {interest}
                  </span>
                ))}
              </div>
            )}
            <div className="pt-6 border-t border-zinc-800/50 mt-10">
              <div className="flex flex-wrap gap-6 text-[10px] font-bold uppercase tracking-widest text-zinc-600">
                <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
                <span className="hover:text-white cursor-pointer transition-colors">Terms of Service</span>
                <span className="hover:text-white cursor-pointer transition-colors">Security Audit</span>
                <span className="hover:text-white cursor-pointer transition-colors">End-to-End Encryption</span>
              </div>
              <p className="text-[9px] text-zinc-700 mt-4 uppercase tracking-tighter">© 2026 ConnectSphere by Google AI Studio. Secure Payment Gateway Active.</p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-t border-zinc-800 flex justify-center gap-16 mb-6">
          {[
            { id: 'posts', icon: Grid, label: 'POSTS' },
            { id: 'reels', icon: Tv, label: 'REELS' },
            { id: 'saved', icon: Bookmark, label: 'SAVED' },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex items-center gap-2 py-4 border-t transition-colors ${tab === t.id ? 'border-white text-white' : 'border-transparent text-zinc-500 hover:text-zinc-300'}`}
            >
              <t.icon className="w-4 h-4" />
              <span className="text-xs font-bold tracking-[0.2em]">{t.label}</span>
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-3 gap-1 md:gap-8">
          <AnimatePresence>
            {posts.map((post, idx) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.05 }}
                className="aspect-square bg-zinc-900 group relative cursor-pointer overflow-hidden rounded-sm md:rounded-xl shadow-lg"
              >
                <img src={post.contentURL} alt="post" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-6">
                   <div className="flex items-center gap-1 font-bold"><Heart className="w-5 h-5 fill-current" /> {post.likesCount || 0}</div>
                   <div className="flex items-center gap-1 font-bold"><Palette className="w-5 h-5 fill-current" /> {post.commentsCount || 0}</div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          {posts.length === 0 && (
            <div className="col-span-3 py-20 text-center">
              <div className="w-16 h-16 border-2 border-zinc-700 rounded-full flex items-center justify-center mx-auto mb-4 opacity-50">
                 <Grid className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold">No Posts Yet</h3>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
