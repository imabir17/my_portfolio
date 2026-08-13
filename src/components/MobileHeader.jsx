import { Heart, MessageCircle, Moon, Sun } from 'lucide-react';

export function MobileHeader({ toggleTheme, isDark, setCurrentView }) {
  return (
    <div className="md:hidden sticky top-0 w-full border-b border-border bg-background z-50 h-14 flex items-center justify-between px-4">
      <h1 className="font-['Style_Script'] text-3xl font-bold cursor-pointer mt-2 whitespace-nowrap" onClick={() => setCurrentView('home')}>Abir</h1>
      <div className="flex items-center gap-4">
        <button onClick={toggleTheme} className="hover:text-muted-foreground transition-colors">
          {isDark ? <Sun className="w-6 h-6" /> : <Moon className="w-6 h-6" />}
        </button>
        <Heart className="w-6 h-6 hover:text-muted-foreground transition-colors cursor-pointer" />
        <MessageCircle 
          className="w-6 h-6 hover:text-muted-foreground transition-colors cursor-pointer" 
          onClick={() => setCurrentView('messages')}
        />
      </div>
    </div>
  );
}
