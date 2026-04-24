import { Plus } from 'lucide-react';

export default function StoryBar() {
  const stories = [
    { id: 1, name: 'Your Story', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=me', me: true },
    { id: 2, name: 'alex_j', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alex' },
    { id: 3, name: 'sarah.k', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sarah' },
    { id: 4, name: 'mike_r', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=mike' },
    { id: 5, name: 'elena_v', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=elena' },
    { id: 6, name: 'john.doe', image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=john' },
  ];

  return (
    <div className="flex items-center gap-4 overflow-x-auto px-4 py-6 scrollbar-hide no-scrollbar">
      {stories.map((story) => (
        <div key={story.id} className="flex flex-col items-center gap-1 flex-shrink-0 cursor-pointer group">
          <div className={`relative w-16 h-16 rounded-full p-[2px] ${story.me ? 'bg-zinc-800' : 'bg-gradient-to-tr from-yellow-400 to-fuchsia-600'}`}>
            <div className="w-full h-full rounded-full bg-black p-[2px] overflow-hidden">
              <img src={story.image} alt={story.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
            </div>
            {story.me && (
              <div className="absolute bottom-0 right-0 w-5 h-5 bg-blue-500 rounded-full border-2 border-black flex items-center justify-center">
                <Plus className="w-3 h-3 text-white" />
              </div>
            )}
          </div>
          <span className="text-[10px] font-medium text-zinc-400 truncate w-16 text-center">{story.name}</span>
        </div>
      ))}
    </div>
  );
}
