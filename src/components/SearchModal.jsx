import { useState, useEffect, useRef } from 'react';
import { X, Search as SearchIcon } from 'lucide-react';
import { feedData } from '../data/feedData';

export function SearchModal({ onClose }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const inputRef = useRef(null);

  useEffect(() => {
    // Focus input on mount
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const lowerQuery = query.toLowerCase();
    const matched = feedData.filter(post => 
      post.caption.toLowerCase().includes(lowerQuery) || 
      post.user.name.toLowerCase().includes(lowerQuery)
    );
    setResults(matched);
  }, [query]);

  const handleResultClick = (postId) => {
    const el = document.getElementById(`post-${postId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      // Add a slight highlight effect
      el.classList.add('ring-4', 'ring-primary', 'transition-all', 'duration-500');
      setTimeout(() => {
        el.classList.remove('ring-4', 'ring-primary');
      }, 2000);
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/60 flex items-start justify-center pt-20 px-4 backdrop-blur-sm" onClick={onClose}>
      <div 
        className="w-full max-w-[600px] bg-card border border-border rounded-xl shadow-2xl flex flex-col max-h-[80vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 p-4 border-b border-border">
          <SearchIcon className="w-5 h-5 text-muted-foreground" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search portfolio..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 bg-transparent outline-none text-foreground text-lg"
          />
          <button onClick={onClose} className="p-1 hover:bg-secondary rounded-full transition-colors">
            <X className="w-6 h-6 text-muted-foreground" />
          </button>
        </div>

        <div className="overflow-y-auto flex-1 hide-scrollbar">
          {query.trim() && results.length === 0 && (
            <div className="p-8 text-center text-muted-foreground">
              No results found for "{query}"
            </div>
          )}

          {results.length > 0 && (
            <div className="flex flex-col">
              {results.map(post => (
                <div 
                  key={post.id} 
                  className="flex items-center gap-4 p-4 border-b border-border hover:bg-secondary cursor-pointer transition-colors"
                  onClick={() => handleResultClick(post.id)}
                >
                  <div className="w-16 h-16 shrink-0 bg-secondary rounded overflow-hidden flex items-center justify-center">
                    {post.images[0].startsWith('/') || post.images[0].startsWith('http') ? (
                      <img src={post.images[0]} alt="Thumbnail" className="w-full h-full object-cover" />
                    ) : (
                      <div className={`w-full h-full ${post.images[0]}`}></div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm truncate">{post.user.name}</p>
                    <p className="text-muted-foreground text-sm line-clamp-2">{post.caption}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {!query.trim() && (
            <div className="p-8 text-center text-muted-foreground flex flex-col items-center gap-2">
              <SearchIcon className="w-12 h-12 text-muted-foreground/50" />
              <p>Type to search through projects, tech stack, and more.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
