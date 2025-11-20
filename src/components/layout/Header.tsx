import { Menu, ChevronDown, Search } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setSearchQuery } from '@/store/slices/uiSlice';
import { logout } from '@/store/slices/authSlice';

interface HeaderProps {
  isAuthenticated?: boolean;
  userName?: string;
}

export function Header({
  isAuthenticated = false,
  userName = 'John Doe',
}: HeaderProps) {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { searchQuery } = useAppSelector((state) => state.ui);
  const { items } = useAppSelector((state) => state.cart);
  const cartItemCount = items.length;

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    dispatch(setSearchQuery(query));

    // If user types and we're not on books page, navigate there
    if (query && window.location.pathname !== '/books') {
      navigate('/books');
    }
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white">
      <div className="container mx-auto flex h-16 md:h-20 items-center justify-between px-4 md:px-6">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img
            src="/Logo.svg"
            alt="Booky Logo"
            className="h-8 w-8 md:h-[42px] md:w-[42px]"
            style={{
              filter:
                'invert(23%) sepia(88%) saturate(1789%) hue-rotate(210deg) brightness(95%) contrast(94%)',
            }}
          />
          <span className="hidden md:block text-display-md font-bold text-neutral-950 ml-2">
            Booky
          </span>
        </Link>

        {/* Desktop Search */}
        {isAuthenticated && (
          <div className="hidden md:flex flex-1 max-w-[500px] mx-8">
            <div className="relative w-full">
              <Search
                className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-neutral-600"
                strokeWidth={2}
              />
              <Input
                type="search"
                placeholder="Search book"
                className="w-full pl-12 h-11 text-sm text-neutral-600 font-medium border border-neutral-300 rounded-full focus-visible:ring-primary-300"
                value={searchQuery}
                onChange={handleSearch}
              />
            </div>
          </div>
        )}

        {/* Right Side */}
        <div className="flex items-center gap-2 md:gap-4">
          {isAuthenticated ? (
            <>
              {/* Mobile Search Icon */}
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden h-9 w-9"
                onClick={() => navigate('/books')}
              >
                <Search className="h-5 w-5" />
              </Button>

              {/* Cart */}
              <Button
                variant="ghost"
                size="icon"
                className="relative h-9 w-9 md:h-10 md:w-10"
                onClick={() => navigate('/cart')}
              >
                <img src="/bag.svg" alt="Shopping bag" className="h-6 w-6" />
                {cartItemCount > 0 && (
                  <Badge className="absolute -right-1 -top-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs bg-accent-red text-white font-bold border-0">
                    {cartItemCount}
                  </Badge>
                )}
              </Button>

              {/* Mobile Menu */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="md:hidden h-9 w-9">
                    <Menu className="h-6 w-6" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="md:hidden">
                  <DropdownMenuItem onClick={() => navigate('/profile')}>
                    Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => navigate('/loans?tab=borrowed')}>
                    Borrowed List
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => navigate('/loans?tab=reviews')}>
                    Reviews
                  </DropdownMenuItem>
                  <DropdownMenuItem variant="destructive" onClick={handleLogout}>
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Desktop User Menu */}
              <DropdownMenu>
                <DropdownMenuTrigger className="hidden md:flex items-center gap-2 outline-none">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src="/avatar-placeholder.jpg" alt={userName} />
                    <AvatarFallback className="bg-primary-300 text-white font-semibold">
                      {userName
                        .split(' ')
                        .map((n) => n[0])
                        .join('')}
                    </AvatarFallback>
                  </Avatar>
                  <span className="font-semibold text-md text-neutral-950">
                    {userName}
                  </span>
                  <ChevronDown className="h-5 w-5 text-neutral-600" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => navigate('/profile')}>
                    Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => navigate('/loans?tab=borrowed')}>
                    Borrowed List
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => navigate('/loans?tab=reviews')}>
                    Reviews
                  </DropdownMenuItem>
                  <DropdownMenuItem variant="destructive" onClick={handleLogout}>
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <>
              <Link to="/login">
                <Button variant="outline" width="lg">
                  Login
                </Button>
              </Link>
              <Link to="/register">
                <Button width="lg">Register</Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
