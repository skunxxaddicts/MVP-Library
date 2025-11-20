import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { Eye, EyeOff } from 'lucide-react';
import { toast } from 'sonner';
import { authApi } from '@/lib/api';
import type { ApiError } from '@/types/api';
import { useAppDispatch } from '@/store/hooks';
import { setCredentials } from '@/store/slices/authSlice';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function LoginPage() {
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
      // Save credentials to Redux store
      dispatch(
        setCredentials({
          token: data.token,
          user: data.user,
        })
      );

      // Redirect to home
      navigate('/');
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
    <div className="min-h-screen flex items-center justify-center bg-(--color-neutral-50) px-4 py-12">
      <div className="w-full max-w-[400px] space-y-6 md:min-h-[431px]">
        {/* Logo */}
        <div className="flex items-center gap-2 mb-8">
          <img
            src="/Logo.svg"
            alt="Booky Logo"
            className="h-[33px] w-[33px]"
            style={{ filter: 'invert(23%) sepia(88%) saturate(1789%) hue-rotate(210deg) brightness(95%) contrast(94%)' }}
          />
          <span className="text-2xl font-bold text-gray-900">
            Booky
          </span>
        </div>

        {/* Login Form */}
        <div className="w-full">
          <h1 className="text-2xl font-bold text-(--color-neutral-900) mb-2">
            Login
          </h1>
          <p className="text-(--color-neutral-600) mb-6">
            Sign in to manage your library account.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email Field */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-(--color-neutral-900) mb-2"
              >
                Email
              </label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="johndoe@email.com"
                value={formData.email}
                onChange={handleChange}
                className={`rounded-xl ${
                  errors.email ? 'border-(--color-accent-red)' : ''
                }`}
                disabled={loginMutation.isPending}
              />
              {errors.email && (
                <p className="mt-1 text-sm text-(--color-accent-red)">
                  {errors.email}
                </p>
              )}
            </div>

            {/* Password Field */}
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-(--color-neutral-900) mb-2"
              >
                Password
              </label>
              <div className="relative">
                <Input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="johndoe123"
                  value={formData.password}
                  onChange={handleChange}
                  className={`rounded-xl pr-10 ${
                    errors.password ? 'border-(--color-accent-red)' : ''
                  }`}
                  disabled={loginMutation.isPending}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-(--color-neutral-500) hover:text-(--color-neutral-700)"
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-sm text-(--color-accent-red)">
                  {errors.password}
                </p>
              )}
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full h-12 rounded-xl bg-(--color-primary-300) hover:opacity-90 text-(--color-white) text-base font-semibold"
              disabled={loginMutation.isPending}
            >
              {loginMutation.isPending ? 'Logging in...' : 'Login'}
            </Button>
          </form>

          {/* Register Link */}
          <p className="mt-6 text-left text-sm text-(--color-neutral-600)">
            Don't have an account?{' '}
            <Link
              to="/register"
              className="font-semibold text-(--color-primary-300) hover:underline"
            >
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
