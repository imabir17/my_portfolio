import { Heart, MessageCircle, Send, MoreHorizontal, Music } from 'lucide-react';

const reelsData = [
  {
    id: 1,
    title: 'Global Village Academy ERP Demo',
    description: 'A full-stack school management system built with React, Node, and Postgres.',
    likes: '14.2k',
    comments: '432',
    color: 'bg-blue-900'
  },
  {
    id: 2,
    title: 'Amar Desh Delivery App',
    description: 'Logistics platform for tracking packages in real-time. #logistics #reactnative',
    likes: '8,421',
    comments: '124',
    color: 'bg-green-900'
  },
  {
    id: 3,
    title: 'Portfolio Instagram Clone',
    description: 'Building a pixel-perfect Instagram clone for my portfolio using React and Tailwind.',
    likes: '22.1k',
    comments: '892',
    color: 'bg-purple-900'
  }
];

export function Reels() {
  return (
    <div className="w-full h-[calc(100vh-3.5rem)] md:h-[calc(100vh-5rem)] overflow-y-scroll snap-y snap-mandatory bg-black hide-scrollbar pb-16 md:pb-0">
      {reelsData.map((reel) => (
        <div key={reel.id} className="w-full h-full snap-start relative flex items-center justify-center bg-black">
          {/* Video Placeholder (Full height/width) */}
          <div className={`w-full h-full md:w-[400px] md:h-[90%] md:rounded-xl md:my-auto ${reel.color} relative overflow-hidden flex items-center justify-center`}>
            <div className="text-white/50 text-xl font-bold flex flex-col items-center gap-4">
              <div className="w-16 h-16 rounded-full border-4 border-white/50 flex items-center justify-center">
                ▶
              </div>
              <span>{reel.title} Demo</span>
            </div>
            
            {/* Reel Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
            
            <div className="absolute bottom-0 left-0 p-4 w-[85%] text-white">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-full bg-primary/30 flex items-center justify-center overflow-hidden">
                  <img src="/abir-photo.jpg" alt="Abir" className="w-full h-full object-cover" />
                </div>
                <span className="font-semibold text-sm">abiriam</span>
                <button className="border border-white rounded-lg px-3 py-1 text-xs font-semibold hover:bg-white/20 transition-colors">
                  Follow
                </button>
              </div>
              <p className="text-sm line-clamp-2">{reel.description}</p>
              <div className="flex items-center gap-2 mt-3 text-xs">
                <Music className="w-3 h-3" />
                <span>Original Audio - abiriam</span>
              </div>
            </div>

            <div className="absolute bottom-4 right-2 flex flex-col items-center gap-6 text-white pb-8">
              <button className="flex flex-col items-center gap-1 hover:text-white/80">
                <Heart className="w-7 h-7" />
                <span className="text-xs font-semibold">{reel.likes}</span>
              </button>
              <button className="flex flex-col items-center gap-1 hover:text-white/80">
                <MessageCircle className="w-7 h-7" />
                <span className="text-xs font-semibold">{reel.comments}</span>
              </button>
              <button className="flex flex-col items-center gap-1 hover:text-white/80">
                <Send className="w-7 h-7" />
                <span className="text-xs font-semibold">Share</span>
              </button>
              <button className="flex flex-col items-center gap-1 hover:text-white/80">
                <MoreHorizontal className="w-7 h-7" />
              </button>
              <div className="w-7 h-7 rounded-md border border-white overflow-hidden mt-2">
                 <img src="/abir-photo.jpg" alt="Audio" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
