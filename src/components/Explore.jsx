import { Search } from 'lucide-react';

const skills = [
  { name: 'React', color: 'bg-[#61DAFB]' },
  { name: 'Node.js', color: 'bg-[#339933]' },
  { name: 'Next.js', color: 'bg-black dark:bg-white dark:text-black' },
  { name: 'Tailwind CSS', color: 'bg-[#06B6D4]' },
  { name: 'PostgreSQL', color: 'bg-[#336791]' },
  { name: 'TypeScript', color: 'bg-[#3178C6]' },
  { name: 'MongoDB', color: 'bg-[#47A248]' },
  { name: 'Express', color: 'bg-gray-500' },
  { name: 'Supabase', color: 'bg-[#3ECF8E]' },
  { name: 'Redux', color: 'bg-[#764ABC]' },
  { name: 'Docker', color: 'bg-[#2496ED]' },
  { name: 'AWS', color: 'bg-[#FF9900]' },
  { name: 'GraphQL', color: 'bg-[#E10098]' },
  { name: 'Git', color: 'bg-[#F05032]' },
  { name: 'Firebase', color: 'bg-[#FFCA28]' },
];

export function Explore() {
  return (
    <div className="w-full flex flex-col pb-16">
      <div className="px-4 py-2 sticky top-0 bg-background z-10 hidden md:block">
        <div className="relative">
          <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input 
            type="text" 
            placeholder="Search skills..." 
            className="w-full bg-secondary rounded-lg py-2 pl-10 pr-4 outline-none focus:ring-1 ring-foreground/20 transition-all"
          />
        </div>
      </div>
      
      <div className="grid grid-cols-3 md:grid-cols-4 gap-1 p-1">
        {skills.map((skill, i) => (
          <div 
            key={i} 
            className={`aspect-square ${skill.color} text-white flex items-center justify-center font-bold text-center p-2 text-xs md:text-sm shadow-sm cursor-pointer hover:opacity-90 transition-opacity`}
            style={skill.name === 'Next.js' ? {} : { color: 'white' }}
          >
            {skill.name}
          </div>
        ))}
      </div>
    </div>
  );
}
