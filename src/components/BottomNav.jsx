import { Home, Search, PlaySquare, User } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const navItems = [
  { icon: Home, label: 'Home' },
  { icon: Search, label: 'Explore' },
  { icon: PlaySquare, label: 'Reels' },
  { icon: User, label: 'Profile' },
];

export function BottomNav({ onSearchClick, currentView, setCurrentView }) {
  return (
    <div className="md:hidden fixed bottom-0 w-full border-t border-border bg-background z-50 pb-safe">
      <div className="flex justify-around items-center h-14">
        {navItems.map((item, index) => {
          const isHome = item.label === 'Home';
          const isExplore = item.label === 'Explore';
          const isReels = item.label === 'Reels';
          const isProfile = item.label === 'Profile';

          const isActive = 
            (isHome && currentView === 'home') || 
            (isExplore && currentView === 'explore') || 
            (isReels && currentView === 'reels') ||
            (isProfile && currentView === 'profile');

          return (
            <button
              key={index}
              onClick={() => {
                if (isHome) {
                  setCurrentView('home');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
                if (isExplore) setCurrentView('explore');
                if (isReels) setCurrentView('reels');
                if (isProfile) setCurrentView('profile');
              }}
              className={cn(
                "p-2 hover:bg-secondary rounded-lg transition-colors",
                isActive && "text-foreground"
              )}
            >
              <item.icon className={cn("w-6 h-6", isActive && "fill-foreground")} />
            </button>
          );
        })}
      </div>
    </div>
  );
}
