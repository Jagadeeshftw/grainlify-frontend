import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Settings, LogOut, ChevronDown } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';

export function UserProfileDropdown() {
  const { user, userRole, logout } = useAuth();
  const { theme } = useTheme();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleProfileClick = () => {
    setIsOpen(false);
    navigate('/dashboard?page=profile');
  };

  const handleSettingsClick = () => {
    setIsOpen(false);
    navigate('/dashboard?page=settings');
  };

  if (!user) return null;

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center space-x-3 px-4 py-2.5 rounded-[14px] backdrop-blur-[30px] border transition-all shadow-[0_4px_12px_rgba(0,0,0,0.04)] ${
          theme === 'dark'
            ? 'bg-white/[0.08] border-white/15 hover:bg-white/[0.12]'
            : 'bg-white/[0.15] border-white/25 hover:bg-white/[0.2]'
        }`}
      >
        <img
          src={user.github.avatar_url}
          alt={user.github.login}
          className="w-8 h-8 rounded-full border-2 border-[#c9983a]"
        />
        <div className="flex flex-col items-start">
          <span className={`text-sm font-medium ${
            theme === 'dark' ? 'text-[#e8dfd0]' : 'text-[#2d2820]'
          }`}>
            {user.github.login}
          </span>
          <span className="text-xs text-[#c9983a] capitalize">
            {userRole}
          </span>
        </div>
        <ChevronDown className={`w-4 h-4 transition-transform ${
          isOpen ? 'rotate-180' : ''
        } ${theme === 'dark' ? 'text-[#b8a898]' : 'text-[#7a6b5a]'}`} />
      </button>

      {isOpen && (
        <div className={`absolute right-0 mt-2 w-64 rounded-[18px] backdrop-blur-[40px] border shadow-xl overflow-hidden z-50 ${
          theme === 'dark'
            ? 'bg-[#2d2820]/[0.95] border-white/15'
            : 'bg-white/[0.95] border-white/30'
        }`}>
          {/* User Info Section */}
          <div className={`px-4 py-4 border-b ${
            theme === 'dark' ? 'border-white/10' : 'border-black/5'
          }`}>
            <div className="flex items-center space-x-3">
              <img
                src={user.github.avatar_url}
                alt={user.github.login}
                className="w-12 h-12 rounded-full border-2 border-[#c9983a]"
              />
              <div className="flex-1">
                <p className={`font-semibold text-sm ${
                  theme === 'dark' ? 'text-[#e8dfd0]' : 'text-[#2d2820]'
                }`}>
                  {user.github.login}
                </p>
                <p className="text-xs text-[#c9983a] capitalize">
                  {userRole}
                </p>
                <p className={`text-xs truncate ${
                  theme === 'dark' ? 'text-[#b8a898]' : 'text-[#7a6b5a]'
                }`}>
                  ID: {user.id.substring(0, 8)}...
                </p>
              </div>
            </div>
          </div>

          {/* Menu Items */}
          <div className="py-2">
            <button
              onClick={handleProfileClick}
              className={`w-full flex items-center space-x-3 px-4 py-3 transition-colors ${
                theme === 'dark'
                  ? 'hover:bg-white/[0.08] text-[#d4c5b0]'
                  : 'hover:bg-black/[0.05] text-[#2d2820]'
              }`}
            >
              <User className="w-4 h-4 text-[#c9983a]" />
              <span className="text-sm">Public Profile</span>
            </button>

            <button
              onClick={handleSettingsClick}
              className={`w-full flex items-center space-x-3 px-4 py-3 transition-colors ${
                theme === 'dark'
                  ? 'hover:bg-white/[0.08] text-[#d4c5b0]'
                  : 'hover:bg-black/[0.05] text-[#2d2820]'
              }`}
            >
              <Settings className="w-4 h-4 text-[#c9983a]" />
              <span className="text-sm">Settings</span>
            </button>

            <div className={`my-2 h-px ${
              theme === 'dark' ? 'bg-white/10' : 'bg-black/5'
            }`} />

            <button
              onClick={handleLogout}
              className={`w-full flex items-center space-x-3 px-4 py-3 transition-colors ${
                theme === 'dark'
                  ? 'hover:bg-red-500/10 text-red-400'
                  : 'hover:bg-red-50 text-red-600'
              }`}
            >
              <LogOut className="w-4 h-4" />
              <span className="text-sm">Logout</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
