import { useState } from 'react';
import { Send, ChevronLeft } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const platforms = [
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    link: 'https://wa.me/8801973673217',
    icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>,
    color: 'bg-green-500'
  },
  {
    id: 'email',
    name: 'Email',
    link: 'mailto:sheikhabirrahaman@gmail.com',
    icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>,
    color: 'bg-red-500'
  },
  {
    id: 'instagram',
    name: 'Instagram',
    link: 'https://www.instagram.com/abiriam?igsh=amdzZ241dXNoeXd6&utm_source=qr',
    icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>,
    color: 'bg-pink-600'
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    link: 'https://www.linkedin.com/in/sheikh-abir-rahaman-5629b3207?utm_source=share_via&utm_content=profile&utm_medium=member_ios',
    icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>,
    color: 'bg-blue-600'
  },
  {
    id: 'facebook',
    name: 'Facebook',
    link: 'https://www.facebook.com/share/1HvKMW3MdB/?mibextid=wwXIfr',
    icon: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>,
    color: 'bg-blue-500'
  }
];

export function Messages() {
  const [activePlatformId, setActivePlatformId] = useState(null);
  
  const activePlatform = platforms.find(p => p.id === activePlatformId);

  // We use local state for the input but actually redirect on send.
  const [inputValue, setInputValue] = useState('');

  // Update input whenever platform changes to act as a placeholder.
  // Actually, standard HTML placeholder or pre-filling works. Let's pre-fill.
  // If we pre-fill, we need a useEffect or just let the placeholder do the job. 
  // The user requested: "pre-filled with the placeholder/default text"
  
  const handleSend = (e) => {
    e.preventDefault();
    if (activePlatform) {
      window.open(activePlatform.link, '_blank', 'noopener,noreferrer');
      setInputValue('');
    }
  };

  return (
    <div className="w-full h-full flex flex-col md:flex-row bg-background border border-border md:rounded-lg overflow-hidden my-0 md:my-4 h-[calc(100vh-3.5rem)] md:h-[auto]">
      {/* Sidebar - Chat List */}
      <div className={cn(
        "w-full md:w-[350px] flex-col border-r border-border h-full shrink-0",
        activePlatformId ? "hidden md:flex" : "flex"
      )}>
        <div className="p-5 border-b border-border font-bold text-xl flex items-center">
          abiriam
          <svg className="w-4 h-4 ml-2" fill="currentColor" viewBox="0 0 24 24"><path d="M12 16.5l-6-6h12z"/></svg>
        </div>
        <div className="p-4 font-bold text-base">Messages</div>
        <div className="flex-1 overflow-y-auto hide-scrollbar">
          {platforms.map(platform => (
            <button
              key={platform.id}
              onClick={() => setActivePlatformId(platform.id)}
              className={cn(
                "w-full flex items-center gap-3 p-3 hover:bg-secondary transition-colors text-left",
                activePlatformId === platform.id && "bg-secondary"
              )}
            >
              <div className={cn("w-14 h-14 rounded-full flex items-center justify-center text-white shrink-0", platform.color)}>
                {platform.icon}
              </div>
              <div className="flex-1 overflow-hidden">
                <p className="font-semibold">{platform.name}</p>
                <p className="text-muted-foreground text-sm truncate">Tap to message me on {platform.name}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Main Chat Window */}
      <div className={cn(
        "flex-1 flex-col h-full",
        !activePlatformId ? "hidden md:flex" : "flex"
      )}>
        {activePlatform ? (
          <>
            {/* Chat Header */}
            <div className="flex items-center gap-3 p-4 border-b border-border">
              <button 
                className="md:hidden p-1 -ml-2 mr-1 text-foreground hover:bg-secondary rounded-full transition-colors"
                onClick={() => setActivePlatformId(null)}
              >
                <ChevronLeft className="w-7 h-7" />
              </button>
              <div className={cn("w-10 h-10 rounded-full flex items-center justify-center text-white shrink-0", activePlatform.color)}>
                {activePlatform.icon}
              </div>
              <p className="font-semibold text-lg">{activePlatform.name}</p>
            </div>

            {/* Chat Area */}
            <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-4">
              <div className="flex items-end gap-2 max-w-[80%]">
                <div className="w-8 h-8 rounded-full overflow-hidden shrink-0 border border-border">
                  <img src="/abir-photo.jpg" alt="Abir" className="w-full h-full object-cover" />
                </div>
                <div className="bg-secondary text-foreground p-3 rounded-2xl rounded-bl-sm text-sm md:text-base leading-relaxed">
                  Hey, I am Abir. Welcome to my portfolio. If you want to reach me on {activePlatform.name}, please go ahead.
                </div>
              </div>
            </div>

            {/* Input Area */}
            <div className="p-4">
              <form onSubmit={handleSend} className="flex items-center gap-3 border border-border rounded-full px-4 py-2 focus-within:border-foreground transition-colors">
                <svg className="w-6 h-6 text-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                <input 
                  type="text" 
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder={`Take me to ${activePlatform.name}...`}
                  className="flex-1 bg-transparent border-none outline-none text-sm md:text-base"
                />
                {inputValue ? (
                  <button type="submit" className="text-blue-500 font-semibold text-sm hover:text-white transition-colors">
                    Send
                  </button>
                ) : (
                  <button type="button" onClick={handleSend} className="text-blue-500 font-semibold text-sm hover:text-white transition-colors">
                    Send
                  </button>
                )}
              </form>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-muted-foreground flex-col gap-2">
            <svg className="w-20 h-20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
            <p className="text-xl">Your Messages</p>
            <p className="text-sm">Send private photos and messages to a friend or group.</p>
          </div>
        )}
      </div>
    </div>
  );
}
