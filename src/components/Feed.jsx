import { useState } from 'react';
import { Stories } from './Stories';
import { StoryModal } from './StoryModal';
import { Post } from './Post';
import { ContactForm } from './ContactForm';
import { ImageViewerModal } from './ImageViewerModal';

import { feedData } from '../data/feedData';

export function Feed() {
  const [activeStory, setActiveStory] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);

  const scrollToContact = () => {
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
      contactForm.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full">
      <Stories onStoryClick={setActiveStory} />
      
      <div className="flex flex-col gap-2">
        {feedData.map((post) => (
          <div key={post.id} id={`post-${post.id}`}>
            <Post 
              {...post} 
              onCommentClick={scrollToContact}
              onImageClick={(url) => setSelectedImage(url)}
            />
          </div>
        ))}
      </div>

      <ContactForm />
      
      {activeStory && (
        <StoryModal 
          story={activeStory} 
          onClose={() => setActiveStory(null)} 
        />
      )}

      {selectedImage && (
        <ImageViewerModal 
          imageUrl={selectedImage}
          onClose={() => setSelectedImage(null)}
        />
      )}
    </div>
  );
}
