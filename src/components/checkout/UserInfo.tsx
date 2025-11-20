import type { User } from '@/types/api';

interface UserInfoProps {
  user: User;
}

export function UserInfo({ user }: UserInfoProps) {
  return (
    <div className="mb-6 md:mb-8 border-b border-gray-200 pb-6 md:pb-8">
      <h2 className="text-lg md:text-display-xs font-bold text-gray-900 mb-4 md:mb-6">User Information</h2>

      <div className="space-y-3 md:space-y-4">
        <div className="flex justify-between items-center">
          <span className="font-medium text-sm md:text-md text-neutral-950">Name</span>
          <span className="font-bold text-sm md:text-md text-neutral-950">{user.name}</span>
        </div>

        <div className="flex justify-between items-center">
          <span className="font-medium text-sm md:text-md text-neutral-950">Email</span>
          <span className="font-bold text-sm md:text-md text-neutral-950">{user.email}</span>
        </div>

        <div className="flex justify-between items-center">
          <span className="font-medium text-sm md:text-md text-neutral-950">Nomor Handphone</span>
          <span className="font-bold text-sm md:text-md text-neutral-950">
            {user.phone || '081234567890'}
          </span>
        </div>
      </div>
    </div>
  );
}
