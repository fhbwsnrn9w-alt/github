import { Link, useLocation } from 'react-router-dom';
import { BookOpen, User, MessageCircle, LogOut, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useAuthStore } from '@/stores/authStore';
import { cn } from '@/lib/utils';

const navLinks = [
  { path: '/', label: '首页', icon: BookOpen },
  { path: '/courses', label: '课程', icon: BookOpen },
  { path: '/community', label: '社区', icon: MessageCircle },
  { path: '/profile', label: '我的', icon: User },
];

export default function Navbar() {
  const location = useLocation();
  const { isLoggedIn, user, logout } = useAuthStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={cn(
      'fixed top-0 left-0 right-0 z-50 bg-cream/90 backdrop-blur-md border-b border-forest/10 transition-shadow duration-300',
      scrolled && 'shadow-soft'
    )}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-forest flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <span className="font-display text-xl font-bold text-forest">LinguaFlow</span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  'px-4 py-2 rounded-lg text-sm font-medium transition-colors',
                  location.pathname === link.path
                    ? 'bg-forest/10 text-forest'
                    : 'text-stone/70 hover:text-forest hover:bg-forest/5'
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            {isLoggedIn && user ? (
              <div className="flex items-center gap-3">
                <img src={user.avatar} alt={user.nickname} className="w-8 h-8 rounded-full object-cover" />
                <span className="text-sm font-medium text-stone">{user.nickname}</span>
                <button
                  onClick={logout}
                  className="p-2 rounded-lg text-stone/60 hover:text-coral hover:bg-coral/10 transition-colors"
                  title="退出登录"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <Link to="/login" className="btn-primary text-sm py-2 px-5">
                登录
              </Link>
            )}
          </div>

          <button
            className="md:hidden p-2 rounded-lg text-stone hover:bg-forest/5"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-forest/10 bg-cream px-4 py-3 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMobileOpen(false)}
              className={cn(
                'flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                location.pathname === link.path
                  ? 'bg-forest/10 text-forest'
                  : 'text-stone/70 hover:text-forest hover:bg-forest/5'
              )}
            >
              <link.icon className="w-4 h-4" />
              {link.label}
            </Link>
          ))}
          {isLoggedIn ? (
            <button
              onClick={() => { logout(); setMobileOpen(false); }}
              className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium text-coral hover:bg-coral/10 w-full"
            >
              <LogOut className="w-4 h-4" />
              退出登录
            </button>
          ) : (
            <Link
              to="/login"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium text-forest hover:bg-forest/10"
            >
              <User className="w-4 h-4" />
              登录
            </Link>
          )}
        </div>
      )}
    </nav>
  );
}
