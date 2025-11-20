import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { Eye, EyeOff } from 'lucide-react';
import { toast } from 'sonner';
import { authApi } from '@/lib/api';
import type { ApiError } from '@/types/api';
import { useAppDispatch } from '@/store/hooks';
import { setCredentials } from '@/store/slices/authSlice';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function AdminLoginPage() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [errors, setErrors] = useState({
    email: '',
    password: '',
  });

  const [showPassword, setShowPassword] = useState(false);

  const loginMutation = useMutation({
    mutationFn: authApi.login,
    onSuccess: (data) => {
      // Check if user is admin
      if (data.user.role !== 'ADMIN') {
        toast.error('Access Denied', {
          description: 'Admin credentials required to access this area',
        });
        setErrors({
          email: 'Access denied. Admin credentials required.',
          password: '',
        });
        return;
      }

      // Save credentials to Redux store
      dispatch(
        setCredentials({
          token: data.token,
          user: data.user,
        })
      );

      // Show success toast
      toast.success('Welcome Admin!', {
        description: `Logged in as ${data.user.name}`,
      });

      // Redirect to admin dashboard
      navigate('/admin/users');
    },
    onError: (error: ApiError) => {
      // Show error toast
      toast.error('Login failed', {
        description: error.message || 'Invalid email or password',
      });

      // Handle API errors
      if (error.errors) {
        setErrors({
          email: error.errors.email?.[0] || '',
          password: error.errors.password?.[0] || '',
        });
      } else {
        setErrors({
          email: error.message || 'Invalid email or password',
          password: '',
        });
      }
    },
  });

  const validateForm = () => {
    const newErrors = {
      email: '',
      password: '',
    };

    // Email validation
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Password validation
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return !newErrors.email && !newErrors.password;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      loginMutation.mutate(formData);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear error when user starts typing
    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-4 py-12">
      <div className="w-full max-w-[400px]">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <img
            src="/Logo.svg"
            alt="Booky Logo"
            className="h-[42px] w-[42px]"
            style={{ filter: 'invert(23%) sepia(88%) saturate(1789%) hue-rotate(210deg) brightness(95%) contrast(94%)' }}
          />
          <span className="text-2xl font-bold text-gray-900">
            Booky
          </span>
        </div>

        {/* Login Form */}
        <div className="w-full">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Login
          </h1>
          <p className="text-gray-600 mb-8">
            Sign in to manage your library account.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Field */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-900 mb-2"
              >
                Email
              </label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder=""
                value={formData.email}
                onChange={handleChange}
                className={`h-12 ${
                  errors.email ? 'border-red-500' : ''
                }`}
                disabled={loginMutation.isPending}
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.email}
                </p>
              )}
            </div>

            {/* Password Field */}
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-900 mb-2"
              >
                Password
              </label>
              <div className="relative">
                <Input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder=""
                  value={formData.password}
                  onChange={handleChange}
                  className={`h-12 pr-10 ${
                    errors.password ? 'border-red-500' : ''
                  }`}
                  disabled={loginMutation.isPending}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.password}
                </p>
              )}
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full h-12 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-base font-semibold"
              disabled={loginMutation.isPending}
            >
              {loginMutation.isPending ? 'Logging in...' : 'Login'}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
