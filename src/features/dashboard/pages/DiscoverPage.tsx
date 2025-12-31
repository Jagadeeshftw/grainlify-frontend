import { useState } from 'react';
import { 
  TrendingUp, 
  Users, 
  GitPullRequest, 
  Award, 
  Code, 
  Star,
  Activity,
  Zap,
  Target,
  ArrowRight,
  Calendar,
  DollarSign,
  Globe,
  Flame
} from 'lucide-react';
import { useTheme } from '../../../shared/contexts/ThemeContext';

export function DiscoverPage() {
  const { theme } = useTheme();
  const [selectedTimeframe, setSelectedTimeframe] = useState('week');

  // Mock data - Quick Stats
  const quickStats = [
    {
      id: 1,
      label: 'Active Projects',
      value: '1,247',
      change: '+12%',
      trend: 'up',
      icon: Code,
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10',
    },
    {
      id: 2,
      label: 'Contributors',
      value: '15,432',
      change: '+8%',
      trend: 'up',
      icon: Users,
      color: 'text-green-500',
      bgColor: 'bg-green-500/10',
    },
    {
      id: 3,
      label: 'Open Issues',
      value: '3,891',
      change: '-5%',
      trend: 'down',
      icon: Target,
      color: 'text-orange-500',
      bgColor: 'bg-orange-500/10',
    },
    {
      id: 4,
      label: 'Merged PRs',
      value: '24,567',
      change: '+18%',
      trend: 'up',
      icon: GitPullRequest,
      color: 'text-purple-500',
      bgColor: 'bg-purple-500/10',
    },
  ];

  // Mock data - Trending Projects
  const trendingProjects = [
    {
      id: 1,
      name: 'Starknet Foundation',
      category: 'Blockchain',
      contributors: 342,
      prs: 45,
      issues: 12,
      stars: '12.5K',
      trending: true,
      icon: '◆',
      iconColor: 'bg-purple-600',
    },
    {
      id: 2,
      name: 'React Ecosystem',
      category: 'Frontend',
      contributors: 234,
      prs: 28,
      issues: 8,
      stars: '4.8M',
      trending: true,
      icon: 'R',
      iconColor: 'bg-blue-500',
    },
    {
      id: 3,
      name: 'Ethereum Client',
      category: 'Blockchain',
      contributors: 189,
      prs: 34,
      issues: 15,
      stars: '8.9K',
      trending: true,
      icon: 'E',
      iconColor: 'bg-indigo-600',
    },
    {
      id: 4,
      name: 'Cairo Lang',
      category: 'Programming',
      contributors: 156,
      prs: 19,
      issues: 6,
      stars: '3.2K',
      trending: true,
      icon: 'C',
      iconColor: 'bg-orange-500',
    },
  ];

  // Mock data - Top Contributors
  const topContributors = [
    {
      id: 1,
      name: 'Sarah Chen',
      username: '@sarahchen',
      contributions: 847,
      rank: 1,
      avatar: 'SC',
      color: 'bg-pink-500',
      badge: 'gold',
    },
    {
      id: 2,
      name: 'Marcus Dev',
      username: '@marcusdev',
      contributions: 723,
      rank: 2,
      avatar: 'MD',
      color: 'bg-blue-500',
      badge: 'silver',
    },
    {
      id: 3,
      name: 'Alex Rivera',
      username: '@alexrivera',
      contributions: 698,
      rank: 3,
      avatar: 'AR',
      color: 'bg-green-500',
      badge: 'bronze',
    },
    {
      id: 4,
      name: 'Emma Wilson',
      username: '@emmawilson',
      contributions: 654,
      rank: 4,
      avatar: 'EW',
      color: 'bg-purple-500',
      badge: 'none',
    },
  ];

  // Mock data - Recent Activity
  const recentActivities = [
    {
      id: 1,
      user: 'John Doe',
      action: 'opened a pull request in',
      project: 'React Ecosystem',
      time: '2 minutes ago',
      type: 'pr',
    },
    {
      id: 2,
      user: 'Jane Smith',
      action: 'merged issue in',
      project: 'Starknet Foundation',
      time: '15 minutes ago',
      type: 'merge',
    },
    {
      id: 3,
      user: 'Mike Johnson',
      action: 'started contributing to',
      project: 'Cairo Lang',
      time: '1 hour ago',
      type: 'join',
    },
    {
      id: 4,
      user: 'Emily Brown',
      action: 'earned Achievement Badge from',
      project: 'Ethereum Client',
      time: '2 hours ago',
      type: 'badge',
    },
    {
      id: 5,
      user: 'David Lee',
      action: 'fixed critical bug in',
      project: 'Vue Framework',
      time: '3 hours ago',
      type: 'fix',
    },
  ];

  // Mock data - Featured Ecosystems
  const featuredEcosystems = [
    {
      id: 1,
      name: 'Starknet',
      projects: 124,
      contributors: 1247,
      icon: '◆',
      color: 'bg-purple-600',
    },
    {
      id: 2,
      name: 'Ethereum',
      projects: 456,
      contributors: 5432,
      icon: 'Ξ',
      color: 'bg-blue-600',
    },
    {
      id: 3,
      name: 'Avail',
      projects: 89,
      contributors: 823,
      icon: 'A',
      color: 'bg-green-600',
    },
    {
      id: 4,
      name: 'Aztec',
      projects: 67,
      contributors: 634,
      icon: '△',
      color: 'bg-orange-600',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className={`backdrop-blur-[40px] rounded-[24px] border p-8 transition-all ${
        theme === 'dark'
          ? 'bg-white/[0.08] border-white/10'
          : 'bg-white/[0.15] border-white/25'
      }`}>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className={`text-[32px] font-bold mb-2 transition-colors ${
              theme === 'dark' ? 'text-[#f5f5f5]' : 'text-[#2d2820]'
            }`}>
              Welcome to Grainlify
            </h1>
            <p className={`text-[16px] transition-colors ${
              theme === 'dark' ? 'text-[#d4d4d4]' : 'text-[#7a6b5a]'
            }`}>
              Discover open-source projects, connect with contributors, and make an impact
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSelectedTimeframe('week')}
              className={`px-4 py-2 rounded-[12px] text-[14px] font-medium transition-all ${
                selectedTimeframe === 'week'
                  ? 'bg-[#c9983a] text-white shadow-lg'
                  : theme === 'dark'
                  ? 'bg-white/[0.06] text-[#d4d4d4] hover:bg-white/[0.1]'
                  : 'bg-white/[0.15] text-[#7a6b5a] hover:bg-white/[0.25]'
              }`}
            >
              This Week
            </button>
            <button
              onClick={() => setSelectedTimeframe('month')}
              className={`px-4 py-2 rounded-[12px] text-[14px] font-medium transition-all ${
                selectedTimeframe === 'month'
                  ? 'bg-[#c9983a] text-white shadow-lg'
                  : theme === 'dark'
                  ? 'bg-white/[0.06] text-[#d4d4d4] hover:bg-white/[0.1]'
                  : 'bg-white/[0.15] text-[#7a6b5a] hover:bg-white/[0.25]'
              }`}
            >
              This Month
            </button>
            <button
              onClick={() => setSelectedTimeframe('year')}
              className={`px-4 py-2 rounded-[12px] text-[14px] font-medium transition-all ${
                selectedTimeframe === 'year'
                  ? 'bg-[#c9983a] text-white shadow-lg'
                  : theme === 'dark'
                  ? 'bg-white/[0.06] text-[#d4d4d4] hover:bg-white/[0.1]'
                  : 'bg-white/[0.15] text-[#7a6b5a] hover:bg-white/[0.25]'
              }`}
            >
              This Year
            </button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-4 gap-4">
          {quickStats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.id}
                className={`backdrop-blur-[25px] rounded-[16px] border p-5 hover:scale-105 transition-all duration-300 cursor-pointer ${
                  theme === 'dark'
                    ? 'bg-white/[0.06] border-white/10 hover:bg-white/[0.1]'
                    : 'bg-white/[0.2] border-white/30 hover:bg-white/[0.25]'
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className={`w-12 h-12 rounded-[12px] ${stat.bgColor} flex items-center justify-center`}>
                    <Icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                  <div className={`flex items-center gap-1 text-[12px] font-semibold ${
                    stat.trend === 'up' ? 'text-green-500' : 'text-red-500'
                  }`}>
                    {stat.trend === 'up' ? '↑' : '↓'} {stat.change}
                  </div>
                </div>
                <div className={`text-[28px] font-bold mb-1 transition-colors ${
                  theme === 'dark' ? 'text-[#f5f5f5]' : 'text-[#2d2820]'
                }`}>
                  {stat.value}
                </div>
                <div className={`text-[13px] font-medium transition-colors ${
                  theme === 'dark' ? 'text-[#d4d4d4]' : 'text-[#7a6b5a]'
                }`}>
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-3 gap-6">
        {/* Trending Projects - Takes 2 columns */}
        <div className="col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className={`text-[24px] font-bold flex items-center gap-2 transition-colors ${
              theme === 'dark' ? 'text-[#f5f5f5]' : 'text-[#2d2820]'
            }`}>
              <Flame className="w-6 h-6 text-orange-500" />
              Trending Projects
            </h2>
            <button className={`flex items-center gap-2 px-4 py-2 rounded-[10px] text-[14px] font-medium transition-all ${
              theme === 'dark'
                ? 'text-[#d4d4d4] hover:bg-white/[0.08]'
                : 'text-[#7a6b5a] hover:bg-white/[0.15]'
            }`}>
              View All <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {trendingProjects.map((project) => (
              <div
                key={project.id}
                className={`backdrop-blur-[30px] rounded-[18px] border p-5 hover:scale-105 hover:shadow-[0_12px_36px_rgba(0,0,0,0.12)] transition-all duration-300 cursor-pointer group ${
                  theme === 'dark'
                    ? 'bg-white/[0.08] border-white/10 hover:bg-white/[0.12]'
                    : 'bg-white/[0.15] border-white/25 hover:bg-white/[0.2]'
                }`}
              >
                <div className="flex items-start gap-3 mb-4">
                  <div className={`w-12 h-12 rounded-[12px] ${project.iconColor} flex items-center justify-center text-white text-[20px] font-bold shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                    {project.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className={`text-[16px] font-bold mb-1 transition-colors ${
                      theme === 'dark' ? 'text-[#f5f5f5]' : 'text-[#2d2820]'
                    }`}>
                      {project.name}
                    </h3>
                    <span className={`text-[12px] font-medium px-2 py-1 rounded-full ${
                      theme === 'dark'
                        ? 'bg-white/[0.08] text-[#d4d4d4]'
                        : 'bg-white/[0.2] text-[#7a6b5a]'
                    }`}>
                      {project.category}
                    </span>
                  </div>
                  {project.trending && (
                    <TrendingUp className="w-5 h-5 text-green-500" />
                  )}
                </div>

                <div className="grid grid-cols-3 gap-2 mb-3">
                  <div className={`text-center py-2 rounded-[8px] backdrop-blur-[15px] ${
                    theme === 'dark' ? 'bg-white/[0.06]' : 'bg-white/[0.15]'
                  }`}>
                    <div className={`text-[16px] font-bold transition-colors ${
                      theme === 'dark' ? 'text-[#f5f5f5]' : 'text-[#2d2820]'
                    }`}>{project.contributors}</div>
                    <div className={`text-[10px] font-medium transition-colors ${
                      theme === 'dark' ? 'text-[#d4d4d4]' : 'text-[#7a6b5a]'
                    }`}>Contributors</div>
                  </div>
                  <div className={`text-center py-2 rounded-[8px] backdrop-blur-[15px] ${
                    theme === 'dark' ? 'bg-white/[0.06]' : 'bg-white/[0.15]'
                  }`}>
                    <div className={`text-[16px] font-bold transition-colors ${
                      theme === 'dark' ? 'text-[#f5f5f5]' : 'text-[#2d2820]'
                    }`}>{project.prs}</div>
                    <div className={`text-[10px] font-medium transition-colors ${
                      theme === 'dark' ? 'text-[#d4d4d4]' : 'text-[#7a6b5a]'
                    }`}>PRs</div>
                  </div>
                  <div className={`text-center py-2 rounded-[8px] backdrop-blur-[15px] ${
                    theme === 'dark' ? 'bg-white/[0.06]' : 'bg-white/[0.15]'
                  }`}>
                    <div className={`text-[16px] font-bold transition-colors ${
                      theme === 'dark' ? 'text-[#f5f5f5]' : 'text-[#2d2820]'
                    }`}>{project.issues}</div>
                    <div className={`text-[10px] font-medium transition-colors ${
                      theme === 'dark' ? 'text-[#d4d4d4]' : 'text-[#7a6b5a]'
                    }`}>Issues</div>
                  </div>
                </div>

                <div className={`flex items-center gap-1 text-[13px] font-medium transition-colors ${
                  theme === 'dark' ? 'text-[#d4d4d4]' : 'text-[#7a6b5a]'
                }`}>
                  <Star className="w-4 h-4 text-yellow-500" />
                  {project.stars} stars
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Contributors - Takes 1 column */}
        <div className="space-y-4">
          <h2 className={`text-[24px] font-bold flex items-center gap-2 transition-colors ${
            theme === 'dark' ? 'text-[#f5f5f5]' : 'text-[#2d2820]'
          }`}>
            <Award className="w-6 h-6 text-[#c9983a]" />
            Top Contributors
          </h2>

          <div className="space-y-3">
            {topContributors.map((contributor) => (
              <div
                key={contributor.id}
                className={`backdrop-blur-[30px] rounded-[16px] border p-4 hover:scale-105 transition-all duration-300 cursor-pointer ${
                  theme === 'dark'
                    ? 'bg-white/[0.08] border-white/10 hover:bg-white/[0.12]'
                    : 'bg-white/[0.15] border-white/25 hover:bg-white/[0.2]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-full ${contributor.color} flex items-center justify-center text-white text-[14px] font-bold shadow-lg relative`}>
                    {contributor.avatar}
                    {contributor.badge !== 'none' && (
                      <div className={`absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${
                        contributor.badge === 'gold' ? 'bg-yellow-500' :
                        contributor.badge === 'silver' ? 'bg-gray-400' :
                        'bg-orange-600'
                      }`}>
                        {contributor.rank}
                      </div>
                    )}
                  </div>
                  <div className="flex-1">
                    <div className={`text-[14px] font-bold transition-colors ${
                      theme === 'dark' ? 'text-[#f5f5f5]' : 'text-[#2d2820]'
                    }`}>
                      {contributor.name}
                    </div>
                    <div className={`text-[12px] transition-colors ${
                      theme === 'dark' ? 'text-[#d4d4d4]' : 'text-[#7a6b5a]'
                    }`}>
                      {contributor.username}
                    </div>
                  </div>
                  <div className="text-center">
                    <div className={`text-[16px] font-bold transition-colors ${
                      theme === 'dark' ? 'text-[#f5f5f5]' : 'text-[#2d2820]'
                    }`}>
                      {contributor.contributions}
                    </div>
                    <div className={`text-[10px] font-medium transition-colors ${
                      theme === 'dark' ? 'text-[#d4d4d4]' : 'text-[#7a6b5a]'
                    }`}>
                      contributions
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Featured Ecosystems */}
      <div className="space-y-4">
        <h2 className={`text-[24px] font-bold flex items-center gap-2 transition-colors ${
          theme === 'dark' ? 'text-[#f5f5f5]' : 'text-[#2d2820]'
        }`}>
          <Globe className="w-6 h-6 text-blue-500" />
          Featured Ecosystems
        </h2>

        <div className="grid grid-cols-4 gap-4">
          {featuredEcosystems.map((ecosystem) => (
            <div
              key={ecosystem.id}
              className={`backdrop-blur-[30px] rounded-[18px] border p-6 hover:scale-105 hover:shadow-[0_12px_36px_rgba(0,0,0,0.12)] transition-all duration-300 cursor-pointer group ${
                theme === 'dark'
                  ? 'bg-white/[0.08] border-white/10 hover:bg-white/[0.12]'
                  : 'bg-white/[0.15] border-white/25 hover:bg-white/[0.2]'
              }`}
            >
              <div className={`w-16 h-16 rounded-[14px] ${ecosystem.color} flex items-center justify-center text-white text-[28px] font-bold mb-4 mx-auto shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                {ecosystem.icon}
              </div>
              <h3 className={`text-[18px] font-bold text-center mb-3 transition-colors ${
                theme === 'dark' ? 'text-[#f5f5f5]' : 'text-[#2d2820]'
              }`}>
                {ecosystem.name}
              </h3>
              <div className="space-y-2">
                <div className={`flex items-center justify-between text-[13px] transition-colors ${
                  theme === 'dark' ? 'text-[#d4d4d4]' : 'text-[#7a6b5a]'
                }`}>
                  <span>Projects:</span>
                  <span className="font-bold">{ecosystem.projects}</span>
                </div>
                <div className={`flex items-center justify-between text-[13px] transition-colors ${
                  theme === 'dark' ? 'text-[#d4d4d4]' : 'text-[#7a6b5a]'
                }`}>
                  <span>Contributors:</span>
                  <span className="font-bold">{ecosystem.contributors}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Activity Feed */}
      <div className="space-y-4">
        <h2 className={`text-[24px] font-bold flex items-center gap-2 transition-colors ${
          theme === 'dark' ? 'text-[#f5f5f5]' : 'text-[#2d2820]'
        }`}>
          <Activity className="w-6 h-6 text-green-500" />
          Recent Activity
        </h2>

        <div className={`backdrop-blur-[35px] rounded-[20px] border p-6 transition-all ${
          theme === 'dark'
            ? 'bg-white/[0.08] border-white/10'
            : 'bg-white/[0.15] border-white/25'
        }`}>
          <div className="space-y-4">
            {recentActivities.map((activity, index) => (
              <div
                key={activity.id}
                className={`flex items-center gap-4 pb-4 ${
                  index !== recentActivities.length - 1 ? 'border-b' : ''
                } ${
                  theme === 'dark' ? 'border-white/10' : 'border-white/20'
                }`}
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  activity.type === 'pr' ? 'bg-blue-500/20' :
                  activity.type === 'merge' ? 'bg-green-500/20' :
                  activity.type === 'join' ? 'bg-purple-500/20' :
                  activity.type === 'badge' ? 'bg-yellow-500/20' :
                  'bg-orange-500/20'
                }`}>
                  {activity.type === 'pr' && <GitPullRequest className="w-5 h-5 text-blue-500" />}
                  {activity.type === 'merge' && <Zap className="w-5 h-5 text-green-500" />}
                  {activity.type === 'join' && <Users className="w-5 h-5 text-purple-500" />}
                  {activity.type === 'badge' && <Award className="w-5 h-5 text-yellow-500" />}
                  {activity.type === 'fix' && <Target className="w-5 h-5 text-orange-500" />}
                </div>
                <div className="flex-1">
                  <p className={`text-[14px] transition-colors ${
                    theme === 'dark' ? 'text-[#f5f5f5]' : 'text-[#2d2820]'
                  }`}>
                    <span className="font-bold">{activity.user}</span>
                    {' '}
                    <span className={theme === 'dark' ? 'text-[#d4d4d4]' : 'text-[#7a6b5a]'}>
                      {activity.action}
                    </span>
                    {' '}
                    <span className="font-semibold text-[#c9983a]">{activity.project}</span>
                  </p>
                  <p className={`text-[12px] mt-1 transition-colors ${
                    theme === 'dark' ? 'text-[#d4d4d4]' : 'text-[#7a6b5a]'
                  }`}>
                    {activity.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}