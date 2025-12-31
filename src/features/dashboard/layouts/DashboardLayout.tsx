import { ReactNode } from 'react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Compass, Grid3x3, Calendar, Globe, Users, Trophy, User, Database,
  FileText, Settings, LogOut, Search, Bell, Sparkles,
  ChevronRight, Moon, Sun, Shield
} from 'lucide-react';
import { useAuth } from '../../../shared/contexts/AuthContext';
import { useTheme } from '../../../shared/contexts/ThemeContext';
import { UserProfileDropdown } from '../../../shared/components/UserProfileDropdown';

interface DashboardLayoutProps {
  children: ReactNode;
  currentPage: string;
  onPageChange: (page: string) => void;
}

export function DashboardLayout({ children, currentPage, onPageChange }: DashboardLayoutProps) {
  const { userRole, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // Role-based navigation items
  const navItems = [
    { id: 'discover', icon: Compass, label: 'Discover' },
    { id: 'browse', icon: Grid3x3, label: 'Browse' },
    { id: 'osw', icon: Calendar, label: 'Open-Source Week' },
    { id: 'ecosystems', icon: Globe, label: 'Ecosystems' },
    // Show Contributors for contributors, Maintainers for maintainers
    userRole === 'maintainer' 
      ? { id: 'maintainers', icon: Users, label: 'Maintainers' }
      : { id: 'contributors', icon: Users, label: 'Contributors' },
    { id: 'profile', icon: User, label: 'Public Profile' },
    { id: 'data', icon: Database, label: 'Data' },
    { id: 'leaderboard', icon: Trophy, label: 'Leaderboard' },
    { id: 'blog', icon: FileText, label: 'Grainlify Blog' },
  ];

  // Add Admin menu item only for admin users
  if (userRole === 'admin') {
    navItems.push({ id: 'admin', icon: Shield, label: 'Admin Panel' });
  }

  return (
    <div className={`min-h-screen relative overflow-hidden transition-colors ${
      theme === 'dark'
        ? 'bg-gradient-to-br from-[#1a1512] via-[#231c17] to-[#2d241d]'
        : 'bg-gradient-to-br from-[#c4b5a0] via-[#b8a590] to-[#a89780]'
    }`}>
      {/* Subtle Background Texture */}
      <div className="fixed inset-0 opacity-40">
        <div className={`absolute top-0 left-0 w-[800px] h-[800px] bg-gradient-radial blur-[100px] ${
          theme === 'dark' ? 'from-[#c9983a]/10 to-transparent' : 'from-[#d4c4b0]/30 to-transparent'
        }`} />
        <div className={`absolute bottom-0 right-0 w-[900px] h-[900px] bg-gradient-radial blur-[120px] ${
          theme === 'dark' ? 'from-[#c9983a]/5 to-transparent' : 'from-[#b8a898]/20 to-transparent'
        }`} />
      </div>

      {/* Sidebar */}
      <aside className={`fixed top-4 left-4 bottom-4 z-50 transition-all duration-300 ${isSidebarCollapsed ? 'w-[93px]' : 'w-72'}`}>
        {/* Toggle Arrow Button */}
        <button
          onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
          className={`absolute z-[100] backdrop-blur-[90px] rounded-full border-[0.5px] w-8 h-8 shadow-md hover:shadow-lg transition-all flex items-center justify-center ${
            isSidebarCollapsed ? '-right-4 top-[60px]' : '-right-4 top-[60px]'
          } ${
            theme === 'dark'
              ? 'bg-[#2d2820]/[0.85] border-[rgba(201,152,58,0.2)]'
              : 'bg-white/[0.85] border-[rgba(245,239,235,0.32)]'
          }`}
        >
          <ChevronRight 
            className={`w-5 h-5 text-[#c9983a] transition-transform duration-300 ${isSidebarCollapsed ? '' : 'rotate-180'}`} 
          />
        </button>

        <div className={`h-full backdrop-blur-[90px] rounded-[29px] border shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] relative overflow-y-auto scrollbar-hide transition-colors ${
          theme === 'dark'
            ? 'bg-[#2d2820]/[0.4] border-white/10 shadow-[inset_0px_0px_9px_0px_rgba(201,152,58,0.1)]'
            : 'bg-white/[0.35] border-white shadow-[inset_0px_0px_9px_0px_rgba(255,255,255,0.5)]'
        }`}>
          <div className="flex flex-col h-full px-0 py-[40px]">
            {/* Logo/Avatar */}
            <div className={`flex items-center mb-6 transition-all ${isSidebarCollapsed ? 'px-[18px] justify-center' : 'px-6 justify-start'}`}>
              {isSidebarCollapsed ? (
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#c9983a] to-[#a67c2e] shadow-md border border-white/15" />
              ) : (
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-[18px] backdrop-blur-[20px] bg-gradient-to-br from-[#c9983a] to-[#a67c2e] shadow-[0_8px_24px_rgba(162,121,44,0.35)] flex items-center justify-center border border-white/15">
                    <Sparkles className="w-6 h-6 text-white drop-shadow-md" />
                  </div>
                  <span className={`text-[20px] font-bold transition-colors ${
                    theme === 'dark' ? 'text-[#f5efe5]' : 'text-[#2d2820]'
                  }`}>Grainlify</span>
                </div>
              )}
            </div>

            {/* Divider */}
            <div className="h-[0.5px] opacity-[0.24] mb-6 mx-auto" style={{ 
              width: isSidebarCollapsed ? '60px' : '100%',
              backgroundImage: "url('data:image/svg+xml;utf8,<svg viewBox=\\'0 0 104 0.5\\' xmlns=\\'http://www.w3.org/2000/svg\\' preserveAspectRatio=\\'none\\'><rect x=\\'0\\' y=\\'0\\' height=\\'100%\\' width=\\'100%\\' fill=\\'url(%23grad)\\' opacity=\\'1\\'/><defs><radialGradient id=\\'grad\\' gradientUnits=\\'userSpaceOnUse\\' cx=\\'0\\' cy=\\'0\\' r=\\'10\\' gradientTransform=\\'matrix(3.1841e-16 0.025 -5.2 1.5308e-18 52 0.25)\\'><stop stop-color=\\'rgba(67,44,44,1)\\' offset=\\'0\\'/><stop stop-color=\\'rgba(80,28,28,0)\\' offset=\\'1\\'/></radialGradient></defs></svg>')"
            }} />

            {/* Main Navigation */}
            <nav className={`space-y-2 mb-auto ${isSidebarCollapsed ? 'px-[18px]' : 'px-6'}`}>
              {navItems.map((item) => {
                const isActive = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => onPageChange(item.id)}
                    className={`group w-full flex items-center rounded-[12px] transition-all duration-300 ${
                      isSidebarCollapsed ? 'justify-center px-0 py-4' : 'justify-start px-3 py-2.5'
                    } ${
                      isActive
                        ? 'bg-[#c9983a] shadow-[inset_0px_0px_4px_0px_rgba(255,255,255,0.25)] border-[0.5px] border-[rgba(245,239,235,0.16)]'
                        : theme === 'dark'
                          ? 'hover:bg-white/[0.08]'
                          : 'hover:bg-white/[0.1]'
                    }`}
                    title={isSidebarCollapsed ? item.label : ''}
                  >
                    <item.icon className={`w-6 h-6 transition-colors ${isSidebarCollapsed ? '' : 'flex-shrink-0'} ${
                      isActive ? 'text-white' : theme === 'dark' ? 'text-[#e8c77f]' : 'text-[#a2792c]'
                    }`} />
                    {!isSidebarCollapsed && (
                      <span className={`ml-3 font-medium text-[14px] ${
                        isActive ? 'text-white' : theme === 'dark' ? 'text-[#d4c5b0]' : 'text-[#6b5d4d]'
                      }`}>
                        {item.label}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Bottom Section with Settings */}
            <div className={`mt-auto ${isSidebarCollapsed ? 'px-[18px]' : 'px-6'} pt-6 space-y-2`}>
              <button
                onClick={() => onPageChange('settings')}
                className={`w-full flex items-center rounded-[12px] transition-all py-4 hover:bg-white/[0.1] ${
                  isSidebarCollapsed ? 'justify-center px-0' : 'justify-start px-3'
                } ${
                  theme === 'dark' ? 'text-[#d4af37]' : 'text-[#a2792c]'
                }`}
                title={isSidebarCollapsed ? 'Settings' : ''}
              >
                <Settings className={`w-6 h-6 ${isSidebarCollapsed ? '' : 'flex-shrink-0'}`} />
                {!isSidebarCollapsed && <span className={`ml-3 font-medium text-[14px] ${
                  theme === 'dark' ? 'text-[#b8a898]' : 'text-[#6b5d4d]'
                }`}>Settings</span>}
              </button>

              <button
                onClick={handleLogout}
                className={`w-full flex items-center rounded-[12px] transition-all py-4 hover:bg-white/[0.1] ${
                  isSidebarCollapsed ? 'justify-center px-0' : 'justify-start px-3'
                } ${
                  theme === 'dark' ? 'text-[#d4af37]' : 'text-[#a2792c]'
                }`}
                title={isSidebarCollapsed ? 'Logout' : ''}
              >
                <LogOut className={`w-6 h-6 ${isSidebarCollapsed ? '' : 'flex-shrink-0'}`} />
                {!isSidebarCollapsed && <span className={`ml-3 font-medium text-[14px] ${
                  theme === 'dark' ? 'text-[#b8a898]' : 'text-[#6b5d4d]'
                }`}>Logout</span>}
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className={`mr-4 my-4 relative z-10 transition-all duration-300 ${isSidebarCollapsed ? 'ml-[117px]' : 'ml-80'}`}>
        <div className="max-w-[1400px] mx-auto">
          {/* Top Bar */}
          <div className={`backdrop-blur-[40px] rounded-[24px] border shadow-[0_8px_32px_rgba(0,0,0,0.08)] p-6 mb-6 transition-colors ${
            theme === 'dark'
              ? 'bg-[#2d2820]/[0.4] border-white/10'
              : 'bg-white/[0.12] border-white/20'
          }`}>
            <div className="flex items-center justify-between">
              {/* Search */}
              <div className="flex-1 max-w-lg">
                <div className="relative">
                  <Search className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors ${
                    theme === 'dark' ? 'text-[#b8a898]' : 'text-[#7a6b5a]'
                  }`} />
                  <input
                    type="text"
                    placeholder="Search projects, issues, contributors..."
                    className={`w-full pl-12 pr-4 py-3.5 rounded-[14px] backdrop-blur-[30px] border focus:outline-none transition-all text-[14px] ${
                      theme === 'dark'
                        ? 'bg-white/[0.08] border-white/15 text-[#e8dfd0] placeholder-[#b8a898] focus:bg-white/[0.12] focus:border-[#c9983a]/30'
                        : 'bg-white/[0.15] border-white/25 text-[#2d2820] placeholder-[#7a6b5a] focus:bg-white/[0.2] focus:border-[#c9983a]/30'
                    }`}
                  />
                </div>
              </div>

              {/* Right Actions */}
              <div className="flex items-center space-x-3">
                {/* Theme Toggle */}
                <button
                  onClick={toggleTheme}
                  className={`p-3 rounded-[14px] backdrop-blur-[30px] border transition-all shadow-[0_4px_12px_rgba(0,0,0,0.04)] ${
                    theme === 'dark'
                      ? 'bg-white/[0.08] border-white/15 text-[#d4af37] hover:bg-white/[0.12]'
                      : 'bg-white/[0.15] border-white/25 text-[#7a6b5a] hover:bg-white/[0.2]'
                  }`}
                  title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                >
                  {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                </button>

                <button className={`relative p-3 rounded-[14px] backdrop-blur-[30px] border transition-all shadow-[0_4px_12px_rgba(0,0,0,0.04)] ${
                  theme === 'dark'
                    ? 'bg-white/[0.08] border-white/15 text-[#d4af37] hover:bg-white/[0.12]'
                    : 'bg-white/[0.15] border-white/25 text-[#7a6b5a] hover:bg-white/[0.2]'
                }`}>
                  <Bell className="w-5 h-5" />
                  <div className="absolute top-2 right-2 w-2 h-2 bg-[#c9983a] rounded-full shadow-[0_0_8px_rgba(201,152,58,0.6)]" />
                </button>

                <button
                  onClick={() => onPageChange('settings')}
                  className={`p-3 rounded-[14px] backdrop-blur-[30px] border transition-all shadow-[0_4px_12px_rgba(0,0,0,0.04)] ${
                    theme === 'dark'
                      ? 'bg-white/[0.08] border-white/15 text-[#d4af37] hover:bg-white/[0.12]'
                      : 'bg-white/[0.15] border-white/25 text-[#7a6b5a] hover:bg-white/[0.2]'
                  }`}
                >
                  <Settings className="w-5 h-5" />
                </button>

                {/* User Profile Dropdown */}
                <UserProfileDropdown />
              </div>
            </div>
          </div>

          {/* Page Content */}
          {children}
        </div>
      </main>
    </div>
  );
}