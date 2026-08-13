import { useState } from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function Stories({ onStoryClick }) {
  const stories = [
    { id: 1, name: 'About me', isUser: true, image: '/abir-photo.jpg' },
    { id: 2, name: 'AbroadSync', isUser: false, image: '/abroadsync-hero.jpg' },
    { id: 3, name: 'CoachingSync', isUser: false, image: '/coachingsync-hero.jpg' },
    { id: 4, name: 'GetUp', isUser: false, image: '/getup-hero.jpg' },
    { id: 5, name: 'GVA', isUser: false, image: '/gva-hero.jpg' },
    { id: 6, name: 'gears', isUser: false, image: '/gears-story.jpg' },
    { id: 7, name: 'stack', isUser: false, image: '/stack.png' },
  ];

  return (
    <div className="w-full max-w-[600px] mx-auto md:mt-4 mb-6 md:mb-6 pt-2 pb-2 md:pb-0 overflow-x-auto hide-scrollbar border-b border-border md:border-none">
      <div className="flex gap-4 px-4 md:px-0">
        {stories.map((story) => (
          <div key={story.id} className="flex flex-col items-center gap-1 cursor-pointer" onClick={() => onStoryClick(story)}>
            <div className={`w-16 h-16 shrink-0 rounded-full p-[2px] ${!story.isUser ? 'bg-gradient-to-tr from-yellow-400 via-red-500 to-fuchsia-600' : 'bg-border'}`}>
              {story.image.startsWith('/') ? (
                <img src={story.image} alt={story.name} className="w-full h-full rounded-full border-2 border-background object-cover" />
              ) : (
                <div className={`w-full h-full rounded-full border-2 border-background ${story.image}`}></div>
              )}
            </div>
            <span className="text-xs max-w-[70px] truncate text-center">{story.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
