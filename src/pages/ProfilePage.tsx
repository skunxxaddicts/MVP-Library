import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { setUser } from '@/store/slices/authSlice';

export function ProfilePage() {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();

  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const updateProfileMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      // TODO: Replace with actual API call
      // return await usersApi.updateProfile(data);
      return new Promise((resolve) => setTimeout(() => resolve(data), 1000));
    },
    onSuccess: (data: any) => {
      // Update Redux store with new user data
      if (user) {
        dispatch(
          setUser({
            ...user,
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
          })
        );
      }
      toast.success('Profile updated successfully');
    },
    onError: () => {
      toast.error('Failed to update profile');
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfileMutation.mutate(formData);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header isAuthenticated={isAuthenticated} userName={user?.name} />

      <main className="flex-1 shadow-page">
        <div className="container mx-auto px-4 md:px-6 py-4 md:py-6">
          {/* Tabs */}
          <div className="bg-neutral-100 rounded-2xl p-2 mb-6 flex gap-2 md:bg-[#F5F5F5] md:rounded-2xl md:w-[557px] md:h-[56px] md:p-2 md:gap-2 md:mb-8 md:items-center">
            <button className="flex-1 md:flex-none px-4 py-3 bg-white text-neutral-950 font-semibold rounded-xl md:rounded-2xl shadow-sm text-sm md:text-base md:w-[175px] md:h-[40px] md:py-0">
              Profile
            </button>
            <button
              onClick={() => navigate('/loans?tab=borrowed')}
              className="flex-1 md:flex-none px-4 py-3 text-neutral-600 font-medium text-sm md:text-base md:w-[175px] md:h-[40px] md:py-0 md:bg-[#F5F5F5] md:rounded-2xl border-0"
            >
              Borrowed List
            </button>
            <button
              onClick={() => navigate('/loans?tab=reviews')}
              className="flex-1 md:flex-none px-4 py-3 text-neutral-600 font-medium text-sm md:text-base md:w-[175px] md:h-[40px] md:py-0 md:bg-[#F5F5F5] md:rounded-2xl border-0"
            >
              Reviews
            </button>
          </div>

          {/* Profile Heading - Outside Card */}
          <h1 className="text-2xl md:text-3xl font-bold text-neutral-950 mb-4 md:mb-6">
            Profile
          </h1>

          {/* Profile Card */}
          <div className="bg-white rounded-2xl p-6 md:w-[557px] md:p-10 shadow-sm">
            <form onSubmit={handleSubmit}>
              {/* Avatar */}
              <div className="flex justify-center mb-6 md:justify-start md:mb-8">
                <Avatar className="w-16 h-16 md:w-16 md:h-16">
                  <AvatarImage src="/avatar-placeholder.jpg" alt={user?.name} />
                  <AvatarFallback className="bg-primary-300 text-white text-lg font-semibold">
                    {user?.name
                      ?.split(' ')
                      .map((n) => n[0])
                      .join('')}
                  </AvatarFallback>
                </Avatar>
              </div>

              {/* Name Field */}
              <div className="flex items-center justify-between py-3 md:py-4 border-b border-neutral-100">
                <label className="text-sm md:text-base font-normal text-neutral-950">
                  Name
                </label>
                <Input
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  className="text-right border-0 shadow-none text-sm md:text-base font-normal text-neutral-950 px-0 focus-visible:ring-0 w-auto"
                  disabled={updateProfileMutation.isPending}
                />
              </div>

              {/* Email Field */}
              <div className="flex items-center justify-between py-3 md:py-4 border-b border-neutral-100">
                <label className="text-sm md:text-base font-normal text-neutral-950">
                  Email
                </label>
                <Input
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="text-right border-0 shadow-none text-sm md:text-base font-normal text-neutral-950 px-0 focus-visible:ring-0 w-auto"
                  disabled={updateProfileMutation.isPending}
                />
              </div>

              {/* Phone Field */}
              <div className="flex items-center justify-between py-3 md:py-4 border-b border-neutral-100">
                <label className="text-sm md:text-base font-normal text-neutral-950">
                  Nomor Handphone
                </label>
                <Input
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  className="text-right border-0 shadow-none text-sm md:text-base font-normal text-neutral-950 px-0 focus-visible:ring-0 w-auto"
                  placeholder="081234567890"
                  disabled={updateProfileMutation.isPending}
                />
              </div>

              {/* Submit Button */}
              <div className="mt-6 md:mt-8">
                <Button
                  type="submit"
                  className="w-full h-12 md:h-12 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm md:text-base"
                  disabled={updateProfileMutation.isPending}
                >
                  {updateProfileMutation.isPending ? 'Updating...' : 'Update Profile'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
