import { X } from 'lucide-react';
import { useEffect } from 'react';

export function StoryModal({ story, onClose }) {
  // Auto-close after 5 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 5000);
    return () => clearTimeout(timer);
  }, [onClose]);

  if (!story) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center">
      <button 
        onClick={onClose}
        className="absolute top-4 right-4 text-white hover:text-gray-300 z-50 p-2"
      >
        <X className="w-8 h-8" />
      </button>

      <div className="relative w-full max-w-sm aspect-[9/16] bg-zinc-900 rounded-lg overflow-hidden flex flex-col">
        {/* Progress bar container */}
        <div className="absolute top-0 left-0 w-full p-2 flex gap-1 z-20">
          <div className="h-1 bg-white/30 rounded-full flex-1 overflow-hidden">
            <div className="h-full bg-white w-full animate-[progress_5s_linear_forwards]" style={{ transformOrigin: 'left' }}></div>
          </div>
        </div>

        {/* Story Header */}
        <div className="absolute top-4 left-0 w-full p-4 flex items-center gap-2 z-20">
          {story.image.startsWith('/') ? (
            <img src={story.image} alt={story.name} className="w-8 h-8 rounded-full border border-white/50 object-cover" />
          ) : (
            <div className={`w-8 h-8 rounded-full ${story.image} border border-white/50`}></div>
          )}
          <span className="text-white font-semibold text-sm drop-shadow-md">{story.name}</span>
          <span className="text-white/70 text-sm drop-shadow-md">5h</span>
        </div>

        {/* Story Content */}
        <div className={`flex-1 w-full h-full ${!story.image.startsWith('/') ? story.image : ''} flex items-center justify-center relative`}>
          {story.image.startsWith('/') && (
            <img src={story.image} alt="Story content" className="absolute inset-0 w-full h-full object-cover z-0" />
          )}
        </div>
      </div>
    </div>
  );
}
