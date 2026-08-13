import { useState } from 'react';
import { Sidebar } from './Sidebar';
import { BottomNav } from './BottomNav';
import { MobileHeader } from './MobileHeader';
import { SearchModal } from './SearchModal';

export function Layout({ children, toggleTheme, isDark, currentView, setCurrentView }) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <div className="flex h-screen bg-background text-foreground overflow-hidden">
      {/* Desktop Sidebar */}
      <Sidebar 
        toggleTheme={toggleTheme} 
        isDark={isDark} 
        onSearchClick={() => setIsSearchOpen(true)}
        currentView={currentView}
        setCurrentView={setCurrentView}
      />
      
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full overflow-y-auto relative hide-scrollbar">
        {/* Mobile Top Header */}
        <MobileHeader toggleTheme={toggleTheme} isDark={isDark} setCurrentView={setCurrentView} />
        
        {/* Feed and Suggestions wrapper */}
        <main className={`flex-1 w-full flex pb-16 md:pb-0 ${
          currentView === 'messages' || currentView === 'reels' || currentView === 'explore'
            ? 'max-w-none pt-0 px-0' 
            : 'max-w-[935px] mx-auto pt-0 md:pt-8 px-0 sm:px-4 ' + (currentView === 'home' ? 'justify-center lg:justify-start lg:pl-8' : 'justify-center')
        }`}>
          <div className={`w-full ${currentView === 'home' ? 'max-w-[600px]' : ''} flex-shrink-0 flex`}>
            {children}
          </div>
          
          {/* Desktop Suggestions (Right Column) */}
          {currentView === 'home' && (
            <div className="hidden lg:block w-[320px] pl-8 lg:pl-16 pt-8 shrink-0">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-primary/20 shrink-0"></div>
                <div className="flex-1">
                  <p className="font-semibold text-sm">abiriam</p>
                  <p className="text-muted-foreground text-sm">Abir</p>
                </div>
                <button className="text-primary text-xs font-bold hover:text-foreground transition-colors">Switch</button>
              </div>
              
              <div className="flex justify-between items-center mb-4">
                <span className="text-muted-foreground font-semibold text-sm">Suggested for you</span>
                <button className="text-xs font-bold hover:text-muted-foreground transition-colors">See All</button>
              </div>
              
              <div className="flex flex-col gap-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full bg-secondary shrink-0"></div>
                    <div className="flex-1">
                      <p className="font-semibold text-sm">developer_{i}</p>
                      <p className="text-muted-foreground text-xs">Follows you</p>
                    </div>
                    <button className="text-primary text-xs font-bold hover:text-foreground transition-colors">Follow</button>
                  </div>
                ))}
              </div>
              
              <div className="mt-8 text-xs text-muted-foreground">
                <p className="mb-4">About • Help • Press • API • Jobs • Privacy • Terms</p>
                <p>© 2026 ABIR FROM INSTAGRAM CLONE</p>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <BottomNav 
        onSearchClick={() => setIsSearchOpen(true)} 
        currentView={currentView}
        setCurrentView={setCurrentView}
      />

      {isSearchOpen && (
        <SearchModal onClose={() => setIsSearchOpen(false)} />
      )}
    </div>
  );
}
