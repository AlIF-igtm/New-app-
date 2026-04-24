import { useState, useEffect } from 'react';
import { collection, query, getDocs, addDoc } from 'firebase/firestore';
import { db, auth } from '../lib/firebase';
import { BookOpen, DollarSign, Play, Plus, Clock } from 'lucide-react';
import { motion } from 'motion/react';

export default function Courses() {
  const [courses, setCourses] = useState<any[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [newCourse, setNewCourse] = useState({ title: '', price: 0, description: '', thumbnailURL: '' });

  useEffect(() => {
    const fetch = async () => {
      const q = query(collection(db, 'courses'));
      const snap = await getDocs(q);
      setCourses(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    };
    fetch();
  }, []);

  const handleAddCourse = async () => {
    if (!auth.currentUser) return;
    try {
      await addDoc(collection(db, 'courses'), {
        ...newCourse,
        authorId: auth.currentUser.uid,
        authorUsername: auth.currentUser.email?.split('@')[0],
        createdAt: new Date().toISOString()
      });
      setIsAdding(false);
      // Refresh list (simplified)
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
           <h1 className="text-5xl font-black italic tracking-tighter uppercase mb-2">Connect<span className="text-blue-500">Academy</span></h1>
           <p className="text-zinc-500 font-medium">Monetize your expertise and share your skills with the world.</p>
        </div>
        <button 
           onClick={() => setIsAdding(true)}
           className="bg-zinc-900 border border-zinc-800 hover:border-white px-8 py-3 rounded-2xl font-bold flex items-center gap-2 transition-all"
        >
          <Plus className="w-5 h-5" /> Create Course
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {courses.map((course) => (
          <motion.div 
            key={course.id}
            whileHover={{ y: -10 }}
            className="bg-zinc-900 rounded-3xl overflow-hidden border border-white/5 flex flex-col"
          >
            <div className="aspect-video bg-zinc-800 relative">
               <img src={course.thumbnailURL || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=60'} alt="p" className="w-full h-full object-cover" />
               <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-lg text-xs font-bold text-blue-400">
                  ${course.price}
               </div>
            </div>
            <div className="p-6 flex-1 flex flex-col">
               <h3 className="text-xl font-bold mb-2">{course.title}</h3>
               <p className="text-zinc-500 text-sm mb-6 flex-1">{course.description}</p>
               <div className="flex items-center justify-between pt-6 border-t border-white/5">
                  <div className="flex items-center gap-2 text-xs font-bold text-zinc-400">
                     <Clock className="w-4 h-4" /> 12 Lessons
                  </div>
                  <button className="bg-white text-black px-6 py-2 rounded-xl text-sm font-black uppercase tracking-widest hover:scale-105 transition-transform">Enroll</button>
               </div>
            </div>
          </motion.div>
        ))}
      </div>

      {isAdding && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/90 p-4">
           <div className="bg-zinc-900 w-full max-w-md rounded-3xl p-8 border border-white/10 space-y-6">
              <h2 className="text-2xl font-black uppercase tracking-tight">New Course</h2>
              <input 
                type="text" 
                placeholder="Title" 
                className="w-full bg-black rounded-xl p-4 border border-zinc-800" 
                onChange={e => setNewCourse({...newCourse, title: e.target.value})}
              />
              <input 
                type="number" 
                placeholder="Price" 
                className="w-full bg-black rounded-xl p-4 border border-zinc-800" 
                onChange={e => setNewCourse({...newCourse, price: Number(e.target.value)})}
              />
              <textarea 
                placeholder="Description" 
                className="w-full bg-black rounded-xl p-4 border border-zinc-800 h-32" 
                onChange={e => setNewCourse({...newCourse, description: e.target.value})}
              />
              <div className="flex gap-4">
                 <button onClick={() => setIsAdding(false)} className="flex-1 py-4 font-bold text-zinc-500">Cancel</button>
                 <button onClick={handleAddCourse} className="flex-1 bg-blue-600 rounded-2xl font-bold">Launch</button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
}
