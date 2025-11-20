import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import type { Review } from '@/types/api';

interface ReviewCardProps {
  review: Review;
}

export function ReviewCard({ review }: ReviewCardProps) {
  const initials = review.user.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  const formattedDate = new Date(review.createdAt).toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className="flex gap-3 md:gap-4 bg-white p-4 rounded-lg">
      <Avatar className="w-10 h-10 md:w-12 md:h-12 shrink-0">
        <AvatarImage src={review.user.avatar} alt={review.user.name} />
        <AvatarFallback className="bg-primary-300 text-white font-semibold text-sm">{initials}</AvatarFallback>
      </Avatar>
      <div className="flex-1 min-w-0">
        <div className="mb-2">
          <h4 className="font-bold text-sm md:text-md text-neutral-950">{review.user.name}</h4>
          <p className="text-xs md:text-sm text-neutral-600">{formattedDate}</p>
        </div>
        <div className="flex items-center gap-1 mb-2">
          {Array.from({ length: 5 }).map((_, index) => (
            <img
              key={index}
              src="/Star.svg"
              alt="Star"
              className="h-4 w-4 md:h-5 md:w-5"
              style={{
                opacity: index < review.star ? 1 : 0.3,
              }}
            />
          ))}
        </div>
        <p className="text-xs md:text-sm text-neutral-700 leading-relaxed">{review.comment}</p>
      </div>
    </div>
  );
}
