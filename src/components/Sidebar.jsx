import { Home, Search, MessageCircle, Heart, User, Moon, Sun } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const navItems = [
  { icon: Home, label: 'Home' },
  { icon: Search, label: 'Search' },
  { icon: MessageCircle, label: 'Messages' },
  { icon: Heart, label: 'Notifications' },
  { icon: User, label: 'Profile' },
];

export function Sidebar({ toggleTheme, isDark, onSearchClick, currentView, setCurrentView }) {
  return (
    <div className="hidden md:flex flex-col w-64 border-r border-border h-screen sticky top-0 bg-background pt-8 pb-4 px-3">
      <div className="px-3 mb-10">
        <h1 className="font-['Style_Script'] text-5xl font-bold cursor-pointer mt-2 whitespace-nowrap">Sheikh Abir</h1>
      </div>
      
      <nav className="flex-1 flex flex-col gap-2">
        {navItems.map((item, index) => {
          if (item.label === 'Search') {
            return (
              <button
                key={index}
                onClick={onSearchClick}
                className="flex items-center gap-4 px-3 py-3 rounded-lg hover:bg-secondary transition-colors group w-full text-left"
              >
                <item.icon className="w-6 h-6 transition-transform group-hover:scale-105" />
                <span className="text-base">{item.label}</span>
              </button>
            );
          }
          
          const isHome = item.label === 'Home';
          const isProfile = item.label === 'Profile';
          const isMessages = item.label === 'Messages';
          const isActive = (isHome && currentView === 'home') || 
                           (isProfile && currentView === 'profile') || 
                           (isMessages && currentView === 'messages');

          return (
            <button
              key={index}
              onClick={() => {
                if (isHome) setCurrentView('home');
                if (isProfile) setCurrentView('profile');
                if (isMessages) setCurrentView('messages');
              }}
              className={cn(
                "flex items-center gap-4 px-3 py-3 rounded-lg hover:bg-secondary transition-colors group w-full text-left",
                isActive && "font-bold"
              )}
            >
              <item.icon className={cn("w-6 h-6 transition-transform group-hover:scale-105", isActive && "fill-foreground")} />
              <span className="text-base">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="mt-auto">
        <button
          onClick={toggleTheme}
          className="flex items-center gap-4 px-3 py-3 rounded-lg hover:bg-secondary transition-colors w-full"
        >
          {isDark ? <Sun className="w-6 h-6" /> : <Moon className="w-6 h-6" />}
          <span className="text-base">{isDark ? 'Light Mode' : 'Dark Mode'}</span>
        </button>
      </div>
    </div>
  );
}
