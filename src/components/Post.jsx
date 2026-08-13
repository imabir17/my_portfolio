import { useState } from 'react';
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal, ChevronLeft, ChevronRight } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function Post({ 
  user = { name: 'abir_dev', avatar: 'bg-primary/20' }, 
  images = [], 
  caption = '', 
  likes = 1042,
  onCommentClick,
  onImageClick
}) {
  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showHeartAnimation, setShowHeartAnimation] = useState(false);
  const [localLikes, setLocalLikes] = useState(likes);

  const handleLike = () => {
    if (!isLiked) {
      setLocalLikes(prev => prev + 1);
      setShowHeartAnimation(true);
      setTimeout(() => setShowHeartAnimation(false), 300);
    } else {
      setLocalLikes(prev => prev - 1);
    }
    setIsLiked(!isLiked);
  };

  const handleSave = () => {
    setIsSaved(!isSaved);
    if (!isSaved) {
      // Simulate CV download
      const a = document.createElement('a');
      a.href = 'data:text/plain;charset=utf-8,' + encodeURIComponent('Abir CV Content Placeholder');
      a.download = 'Abir_CV.txt';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }
  };

  const nextImage = () => {
    if (currentImageIndex < images.length - 1) {
      setCurrentImageIndex(prev => prev + 1);
    }
  };

  const prevImage = () => {
    if (currentImageIndex > 0) {
      setCurrentImageIndex(prev => prev - 1);
    }
  };

  const hasMultipleImages = images.length > 1;

  return (
    <article className="border-b border-border md:border md:rounded-lg mb-4 bg-card w-full max-w-[600px] mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between p-3">
        <div className="flex items-center gap-3">
          <div className={cn("w-8 h-8 rounded-full shrink-0", user.avatar)}></div>
          <span className="font-semibold text-sm">{user.name}</span>
          <span className="text-muted-foreground text-sm">• 1d</span>
        </div>
        <button className="hover:text-muted-foreground"><MoreHorizontal className="w-5 h-5" /></button>
      </div>

      {/* Media */}
      <div 
        className="relative bg-secondary flex items-center justify-center overflow-hidden cursor-pointer"
        onDoubleClick={handleLike}
      >
        {images[currentImageIndex]?.startsWith('/') || images[currentImageIndex]?.startsWith('http') ? (
          <img 
            src={images[currentImageIndex]} 
            alt="Post content" 
            className="w-full h-auto max-h-[800px] object-contain transition-opacity duration-500"
            onClick={() => onImageClick && onImageClick(images[currentImageIndex])}
          />
        ) : (
          <div 
            className={cn("w-full aspect-square transition-colors duration-500", images[currentImageIndex])}
            onClick={() => onImageClick && onImageClick(images[currentImageIndex])}
          ></div>
        )}
        
        {/* Navigation Arrows for Carousel */}
        {hasMultipleImages && currentImageIndex > 0 && (
          <button onClick={prevImage} className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-black/50 text-white rounded-full flex items-center justify-center hover:bg-black/70">
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}
        {hasMultipleImages && currentImageIndex < images.length - 1 && (
          <button onClick={nextImage} className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-black/50 text-white rounded-full flex items-center justify-center hover:bg-black/70">
            <ChevronRight className="w-5 h-5" />
          </button>
        )}

        {/* Carousel Indicators */}
        {hasMultipleImages && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
            {images.map((_, idx) => (
              <div key={idx} className={cn("w-1.5 h-1.5 rounded-full transition-colors", currentImageIndex === idx ? "bg-white" : "bg-white/50")}></div>
            ))}
          </div>
        )}

        {/* Big Heart Animation Overlay */}
        {showHeartAnimation && (
          <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
            <Heart className="w-24 h-24 text-white fill-white animate-like" />
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="p-3 pb-2">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-4">
            <button onClick={handleLike} className="hover:text-muted-foreground transition-colors group">
              <Heart className={cn("w-6 h-6 group-hover:scale-105 transition-transform", isLiked ? "text-destructive fill-destructive" : "")} />
            </button>
            <button onClick={onCommentClick} className="hover:text-muted-foreground transition-colors">
              <MessageCircle className="w-6 h-6 hover:scale-105 transition-transform" />
            </button>
            <button className="hover:text-muted-foreground transition-colors">
              <Send className="w-6 h-6 hover:scale-105 transition-transform" />
            </button>
          </div>
          <button onClick={handleSave} className="hover:text-muted-foreground transition-colors">
            <Bookmark className={cn("w-6 h-6 hover:scale-105 transition-transform", isSaved ? "fill-foreground text-foreground" : "")} />
          </button>
        </div>
        
        <div className="font-semibold text-sm mb-1">{localLikes.toLocaleString()} likes</div>
        
        {/* Caption */}
        <div className="text-sm">
          <span className="font-semibold mr-2">{user.name}</span>
          <span>{caption}</span>
        </div>
        
        <button onClick={onCommentClick} className="text-muted-foreground text-sm mt-1 mb-2">
          View all 42 comments
        </button>
        
        <div className="text-[10px] text-muted-foreground uppercase">2 days ago</div>
      </div>
    </article>
  );
}
