import { useState } from 'react';
import { feedData } from '../data/feedData';
import { ImageViewerModal } from './ImageViewerModal';
import { Grid, PlaySquare, UserSquare } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function Profile() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [activeTab, setActiveTab] = useState('posts');

  const postCount = feedData.length;

  return (
    <div className="w-full flex flex-col pt-4 md:pt-8 pb-12">
      {/* Profile Header */}
      <div className="flex flex-row items-start md:items-center gap-5 md:gap-8 px-4 md:px-12 mb-10">
        <div className="w-20 h-20 md:w-36 md:h-36 shrink-0 rounded-full bg-border overflow-hidden p-[2px] mt-1 md:mt-0">
          <div className="w-full h-full rounded-full border-2 border-background overflow-hidden">
            <img src="/abir-photo.jpg" alt="Profile" className="w-full h-full object-cover" />
          </div>
        </div>
        
        <div className="flex-1 flex flex-col gap-4 w-full">
          <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6">
            <h2 className="text-xl md:text-2xl font-semibold">abiriam</h2>
          </div>

          <div className="flex gap-6 md:gap-10">
            <div className="flex flex-col md:flex-row md:gap-1 text-sm md:text-base text-center md:text-left items-center md:items-start">
              <span className="font-semibold">{postCount}</span> <span className="text-muted-foreground md:text-foreground text-xs md:text-base">Projects Built</span>
            </div>
            <div className="flex flex-col md:flex-row md:gap-1 text-sm md:text-base text-center md:text-left items-center md:items-start">
              <span className="font-semibold">1,245</span> <span className="text-muted-foreground md:text-foreground text-xs md:text-base">Commits</span>
            </div>
            <div className="flex flex-col md:flex-row md:gap-1 text-sm md:text-base text-center md:text-left items-center md:items-start">
              <span className="font-semibold">324</span> <span className="text-muted-foreground md:text-foreground text-xs md:text-base">Technologies</span>
            </div>
          </div>

          <div className="text-sm">
            <p className="font-semibold">Sheikh Abir</p>
            <p className="whitespace-pre-line text-muted-foreground mt-1">
              Full Stack Web Dev{'\n'}
              <a href="https://github.com/imabir17" target="_blank" rel="noopener noreferrer" className="text-[#00376b] dark:text-[#E0F1FF] font-semibold">github.com/imabir17</a>
            </p>
            <div className="flex gap-4 mt-3">
              <a href="https://www.facebook.com/share/1HvKMW3MdB/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="https://www.linkedin.com/in/sheikh-abir-rahaman-5629b3207?utm_source=share_via&utm_content=profile&utm_medium=member_ios" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
              <a href="https://github.com/imabir17" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
              </a>
            </div>
            <div className="mt-4 flex pr-4 md:pr-0">
              <a 
                href="https://www.instagram.com/abiriam?igsh=amdzZ241dXNoeXd6&utm_source=qr" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-1.5 rounded-lg font-semibold text-sm transition-colors w-full md:w-auto text-center"
              >
                Follow
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Story Highlights */}
      <div className="flex gap-4 px-4 overflow-x-auto hide-scrollbar mt-6 mb-2">
        {['Dev Work', 'Gym', 'Astrophotography', 'Travels'].map((highlight, idx) => (
          <div key={idx} className="flex flex-col items-center gap-1 shrink-0 cursor-pointer">
            <div className="w-16 h-16 rounded-full border border-border p-0.5">
              <div className="w-full h-full rounded-full bg-secondary flex items-center justify-center overflow-hidden">
                 <img src="/abir-photo.jpg" alt={highlight} className="w-full h-full object-cover" />
              </div>
            </div>
            <span className="text-xs">{highlight}</span>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex justify-around md:justify-center md:gap-12 border-t border-border mt-4">
        <button 
          onClick={() => setActiveTab('posts')}
          className={cn(
            "flex items-center gap-2 py-4 text-xs font-semibold tracking-widest uppercase transition-colors relative",
            activeTab === 'posts' ? "text-foreground" : "text-muted-foreground hover:text-foreground"
          )}
        >
          {activeTab === 'posts' && <div className="absolute top-[-1px] left-0 w-full h-[1px] bg-foreground hidden md:block"></div>}
          <Grid className="w-4 h-4" />
          <span className="hidden md:inline">Posts</span>
        </button>
        <button 
          onClick={() => setActiveTab('reels')}
          className={cn(
            "flex items-center gap-2 py-4 text-xs font-semibold tracking-widest uppercase transition-colors relative",
            activeTab === 'reels' ? "text-foreground" : "text-muted-foreground hover:text-foreground"
          )}
        >
          {activeTab === 'reels' && <div className="absolute top-[-1px] left-0 w-full h-[1px] bg-foreground hidden md:block"></div>}
          <PlaySquare className="w-4 h-4" />
          <span className="hidden md:inline">Reels</span>
        </button>
        <button 
          onClick={() => setActiveTab('tagged')}
          className={cn(
            "flex items-center gap-2 py-4 text-xs font-semibold tracking-widest uppercase transition-colors relative",
            activeTab === 'tagged' ? "text-foreground" : "text-muted-foreground hover:text-foreground"
          )}
        >
          {activeTab === 'tagged' && <div className="absolute top-[-1px] left-0 w-full h-[1px] bg-foreground hidden md:block"></div>}
          <UserSquare className="w-4 h-4" />
          <span className="hidden md:inline">Tagged</span>
        </button>
      </div>

      {/* Image Grid */}
      <div className="grid grid-cols-3 gap-1 md:gap-2">
        {feedData.map(post => (
          <div 
            key={post.id} 
            className="aspect-square bg-secondary relative group cursor-pointer overflow-hidden"
            onClick={() => setSelectedImage(post.images[0])}
          >
            {post.images[0].startsWith('/') || post.images[0].startsWith('http') ? (
              <img src={post.images[0]} alt="Post thumbnail" className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
            ) : (
              <div className={`w-full h-full ${post.images[0]}`}></div>
            )}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
              <span className="text-white font-bold text-sm md:text-base flex items-center gap-1">
                ❤️ {post.likes}
              </span>
            </div>
          </div>
        ))}
      </div>

      {selectedImage && (
        <ImageViewerModal 
          imageUrl={selectedImage}
          onClose={() => setSelectedImage(null)}
        />
      )}
    </div>
  );
}
