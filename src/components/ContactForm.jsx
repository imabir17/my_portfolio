export function ContactForm() {
  return (
    <div id="contact-form" className="w-full max-w-[600px] mx-auto mt-8 mb-20 p-4 border border-border rounded-lg bg-card">
      <h2 className="text-xl font-semibold mb-4 text-center">Leave a Comment (Contact Me)</h2>
      <form className="flex flex-col gap-4">
        <div>
          <label className="block text-sm font-medium mb-1" htmlFor="name">Username</label>
          <input 
            type="text" 
            id="name"
            placeholder="Your name..."
            className="w-full bg-background border border-border rounded p-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1" htmlFor="email">Email</label>
          <input 
            type="email" 
            id="email"
            placeholder="Your email..."
            className="w-full bg-background border border-border rounded p-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1" htmlFor="message">Message</label>
          <textarea 
            id="message"
            rows="4"
            placeholder="Add a comment..."
            className="w-full bg-background border border-border rounded p-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary resize-none"
          ></textarea>
        </div>
        <button 
          type="button"
          onClick={(e) => { e.preventDefault(); alert("Thanks for reaching out! I'll get back to you soon."); }}
          className="bg-primary text-primary-foreground font-semibold py-2 px-4 rounded hover:bg-primary/90 transition-colors"
        >
          Post
        </button>
      </form>
    </div>
  );
}
