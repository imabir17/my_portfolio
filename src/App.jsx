import { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { Feed } from './components/Feed';
import { Profile } from './components/Profile';
import { Messages } from './components/Messages';
import { Explore } from './components/Explore';
import { Reels } from './components/Reels';

function App() {
  const [isDark, setIsDark] = useState(true);
  const [currentView, setCurrentView] = useState('home');

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  return (
    <Layout 
      toggleTheme={toggleTheme} 
      isDark={isDark} 
      currentView={currentView}
      setCurrentView={setCurrentView}
    >
      {currentView === 'home' && <Feed />}
      {currentView === 'profile' && <Profile />}
      {currentView === 'messages' && <Messages />}
      {currentView === 'explore' && <Explore />}
      {currentView === 'reels' && <Reels />}
    </Layout>
  );
}

export default App;
