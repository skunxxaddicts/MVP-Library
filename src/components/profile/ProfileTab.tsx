import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Book, BookOpen, Star } from 'lucide-react';
import type { User } from '@/types/api';

interface ProfileTabProps {
  user: User;
  totalBorrowed?: number;
  currentlyBorrowed?: number;
  totalReviews?: number;
}

export function ProfileTab({
  user,
  totalBorrowed = 0,
  currentlyBorrowed = 0,
  totalReviews = 0
}: ProfileTabProps) {
  const handleUpdateProfile = () => {
    // TODO: Implement update profile functionality
    console.log('Update profile');
  };

  return (
    <div className="max-w-4xl">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 md:mb-8">Profile</h1>

      {/* Avatar */}
      <div className="flex justify-center mb-6 md:mb-8">
        <Avatar className="w-20 h-20 md:w-24 md:h-24">
          <AvatarImage src={user.avatar} alt={user.name} />
          <AvatarFallback className="text-xl md:text-2xl bg-blue-100 text-blue-900">
            {user.name
              .split(' ')
              .map((n) => n[0])
              .join('')}
          </AvatarFallback>
        </Avatar>
      </div>

      {/* User Information */}
      <div className="space-y-4 md:space-y-5 mb-6 md:mb-8">
        <div className="flex justify-between items-center py-3 md:py-4 border-b border-gray-200">
          <span className="text-sm md:text-base text-gray-900 font-medium">Name</span>
          <span className="text-sm md:text-base font-bold text-gray-900">{user.name}</span>
        </div>

        <div className="flex justify-between items-center py-3 md:py-4 border-b border-gray-200">
          <span className="text-sm md:text-base text-gray-900 font-medium">Email</span>
          <span className="text-sm md:text-base font-bold text-gray-900">{user.email}</span>
        </div>

        <div className="flex justify-between items-center py-3 md:py-4 border-b border-gray-200">
          <span className="text-sm md:text-base text-gray-900 font-medium">Nomor Handphone</span>
          <span className="text-sm md:text-base font-bold text-gray-900">
            {user.phone || '081234567890'}
          </span>
        </div>
      </div>

      {/* Update Profile Button */}
      <Button
        onClick={handleUpdateProfile}
        className="w-full h-11 md:h-12 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-semibold text-sm md:text-base mb-8 md:mb-12"
      >
        Update Profile
      </Button>

      {/* Statistics Cards - Hidden on Mobile, Shown on Desktop */}
      <div className="hidden md:grid grid-cols-3 gap-6">
        {/* Total Borrowed */}
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-100 rounded-lg">
              <Book className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-gray-600 text-sm">Total Borrowed</p>
              <p className="text-2xl font-bold text-gray-900">{totalBorrowed}</p>
            </div>
          </div>
        </div>

        {/* Currently Borrowed */}
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-green-100 rounded-lg">
              <BookOpen className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-gray-600 text-sm">Currently Borrowed</p>
              <p className="text-2xl font-bold text-gray-900">{currentlyBorrowed}</p>
            </div>
          </div>
        </div>

        {/* Total Reviews */}
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-yellow-100 rounded-lg">
              <Star className="w-6 h-6 text-yellow-600" />
            </div>
            <div>
              <p className="text-gray-600 text-sm">Total Reviews</p>
              <p className="text-2xl font-bold text-gray-900">{totalReviews}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
