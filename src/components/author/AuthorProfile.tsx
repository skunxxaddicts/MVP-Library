import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import type { Author } from '@/types/api';

interface AuthorProfileProps {
  author: Author & { bookCount?: number };
}

export function AuthorProfile({ author }: AuthorProfileProps) {
  const initials = author.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="flex items-center gap-3 md:gap-4 mb-6 md:mb-8 bg-white p-4 md:p-0 rounded-lg md:rounded-none">
      <Avatar className="h-14 w-14 md:h-20 md:w-20">
        <AvatarImage src={author.avatar} alt={author.name} />
        <AvatarFallback className="bg-primary-300 text-white text-lg md:text-xl font-semibold">
          {initials}
        </AvatarFallback>
      </Avatar>

      <div>
        <h2 className="text-base md:text-xl font-bold text-neutral-950 mb-1">
          {author.name}
        </h2>
        <div className="flex items-center gap-1.5 text-xs md:text-sm text-neutral-950">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-primary-300">
            <path d="M4 19.5C4 18.837 4.26339 18.2011 4.73223 17.7322C5.20107 17.2634 5.83696 17 6.5 17H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M6.5 2H20V22H6.5C5.83696 22 5.20107 21.7366 4.73223 21.2678C4.26339 20.7989 4 20.163 4 19.5V4.5C4 3.83696 4.26339 3.20107 4.73223 2.73223C5.20107 2.26339 5.83696 2 6.5 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span className="font-medium">{author.bookCount || 0} books</span>
        </div>
      </div>
    </div>
  );
}
