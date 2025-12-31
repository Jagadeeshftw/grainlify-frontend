import { useState } from 'react';
import { 
  Calendar, 
  Trophy, 
  Target, 
  Users, 
  GitPullRequest, 
  Award, 
  Zap,
  Clock,
  CheckCircle2,
  TrendingUp,
  DollarSign,
  Code2,
  Star,
  Flame
} from 'lucide-react';
import { useTheme } from '../../../shared/contexts/ThemeContext';

export function OpenSourceWeekPage() {
  const { theme } = useTheme();
  const [selectedDay, setSelectedDay] = useState('monday');

  // Mock data - Event Info
  const eventInfo = {
    name: 'Open Source Week 2024',
    startDate: 'December 23, 2024',
    endDate: 'December 29, 2024',
    daysRemaining: 2,
    totalPrize: '$50,000',
    participants: 1247,
    projectsInvolved: 89,
    contributionsToday: 342,
  };

  // Mock data - Weekly Stats
  const weeklyStats = [
    {
      id: 1,
      label: 'Total Contributions',
      value: '2,847',
      change: '+342 today',
      icon: GitPullRequest,
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10',
    },
    {
      id: 2,
      label: 'Active Participants',
      value: '1,247',
      change: '+89 new',
      icon: Users,
      color: 'text-green-500',
      bgColor: 'bg-green-500/10',
    },
    {
      id: 3,
      label: 'Prize Pool',
      value: '$50,000',
      change: '89 projects',
      icon: DollarSign,
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-500/10',
    },
    {
      id: 4,
      label: 'Completed Challenges',
      value: '156',
      change: '+23 today',
      icon: CheckCircle2,
      color: 'text-purple-500',
      bgColor: 'bg-purple-500/10',
    },
  ];

  // Mock data - Daily Schedule
  const schedule = {
    monday: {
      day: 'Monday',
      date: 'Dec 23',
      theme: 'Kickoff Day',
      events: [
        { time: '9:00 AM', title: 'Opening Ceremony', description: 'Welcome & event overview' },
        { time: '10:00 AM', title: 'Workshop: Git Basics', description: 'Learn version control fundamentals' },
        { time: '2:00 PM', title: 'Project Showcases', description: 'Meet participating projects' },
        { time: '4:00 PM', title: 'First Contribution Challenge', description: 'Make your first PR' },
      ],
    },
    tuesday: {
      day: 'Tuesday',
      date: 'Dec 24',
      theme: 'DeFi Day',
      events: [
        { time: '9:00 AM', title: 'DeFi Protocol Workshop', description: 'Building decentralized finance apps' },
        { time: '11:00 AM', title: 'Smart Contract Security', description: 'Best practices and auditing' },
        { time: '2:00 PM', title: 'Bounty Hunt: Critical Bugs', description: 'Find and fix high-priority issues' },
        { time: '5:00 PM', title: 'Community AMA', description: 'Q&A with project maintainers' },
      ],
    },
    wednesday: {
      day: 'Wednesday',
      date: 'Dec 25',
      theme: 'Infrastructure Day',
      events: [
        { time: '10:00 AM', title: 'Scaling Solutions Workshop', description: 'L2 and rollup technologies' },
        { time: '1:00 PM', title: 'DevOps for Web3', description: 'CI/CD and deployment strategies' },
        { time: '3:00 PM', title: 'Performance Optimization', description: 'Speed up your dApps' },
        { time: '6:00 PM', title: 'Lightning Talks', description: '5-minute project presentations' },
      ],
    },
    thursday: {
      day: 'Thursday',
      date: 'Dec 26',
      theme: 'Frontend & UX Day',
      events: [
        { time: '9:00 AM', title: 'Web3 UI/UX Workshop', description: 'Design patterns for dApps' },
        { time: '11:00 AM', title: 'React + Web3 Integration', description: 'Building modern interfaces' },
        { time: '2:00 PM', title: 'Accessibility in Web3', description: 'Making dApps inclusive' },
        { time: '4:00 PM', title: 'Design System Showcase', description: 'Component libraries' },
      ],
    },
    friday: {
      day: 'Friday',
      date: 'Dec 27',
      theme: 'Documentation Day',
      events: [
        { time: '9:00 AM', title: 'Writing Great Docs', description: 'Technical writing workshop' },
        { time: '11:00 AM', title: 'API Documentation', description: 'Tools and best practices' },
        { time: '1:00 PM', title: 'Tutorial Creation', description: 'Educational content development' },
        { time: '3:00 PM', title: 'Docs Sprint', description: 'Collaborative documentation push' },
      ],
    },
    saturday: {
      day: 'Saturday',
      date: 'Dec 28',
      theme: 'Community Day',
      events: [
        { time: '10:00 AM', title: 'Contributor Stories', description: 'Share your OSS journey' },
        { time: '12:00 PM', title: 'Networking Session', description: 'Meet other contributors' },
        { time: '2:00 PM', title: 'Final Sprint', description: 'Last chance for contributions' },
        { time: '5:00 PM', title: 'Pre-Awards Ceremony', description: 'Leaderboard announcement' },
      ],
    },
    sunday: {
      day: 'Sunday',
      date: 'Dec 29',
      theme: 'Closing & Awards',
      events: [
        { time: '11:00 AM', title: 'Week Recap', description: 'Highlights and achievements' },
        { time: '1:00 PM', title: 'Awards Ceremony', description: 'Winner announcements' },
        { time: '3:00 PM', title: 'Future of OSS Panel', description: 'Industry leaders discussion' },
        { time: '5:00 PM', title: 'Closing Party', description: 'Celebration and networking' },
      ],
    },
  };

  // Mock data - Weekly Leaderboard
  const leaderboard = [
    {
      rank: 1,
      name: 'Sarah Chen',
      username: '@sarahchen',
      contributions: 47,
      projects: 8,
      avatar: 'SC',
      color: 'bg-pink-500',
      badge: 'gold',
    },
    {
      rank: 2,
      name: 'Marcus Dev',
      username: '@marcusdev',
      contributions: 42,
      projects: 6,
      avatar: 'MD',
      color: 'bg-blue-500',
      badge: 'silver',
    },
    {
      rank: 3,
      name: 'Alex Rivera',
      username: '@alexrivera',
      contributions: 38,
      projects: 7,
      avatar: 'AR',
      color: 'bg-green-500',
      badge: 'bronze',
    },
    {
      rank: 4,
      name: 'Emma Wilson',
      username: '@emmawilson',
      contributions: 35,
      projects: 5,
      avatar: 'EW',
      color: 'bg-purple-500',
      badge: 'none',
    },
    {
      rank: 5,
      name: 'David Lee',
      username: '@davidlee',
      contributions: 32,
      projects: 6,
      avatar: 'DL',
      color: 'bg-orange-500',
      badge: 'none',
    },
  ];

  // Mock data - Featured Challenges
  const challenges = [
    {
      id: 1,
      title: 'First Timer Challenge',
      description: 'Make your first contribution to any participating project',
      reward: '$100',
      participants: 234,
      completed: 156,
      difficulty: 'Beginner',
      icon: '🎯',
      color: 'bg-green-600',
    },
    {
      id: 2,
      title: 'Bug Hunter',
      description: 'Find and fix 5 critical bugs across projects',
      reward: '$500',
      participants: 89,
      completed: 23,
      difficulty: 'Advanced',
      icon: '🐛',
      color: 'bg-red-600',
    },
    {
      id: 3,
      title: 'Documentation Hero',
      description: 'Contribute to documentation for 3 different projects',
      reward: '$300',
      participants: 145,
      completed: 67,
      difficulty: 'Intermediate',
      icon: '📚',
      color: 'bg-blue-600',
    },
    {
      id: 4,
      title: 'Feature Builder',
      description: 'Implement a new feature in any participating project',
      reward: '$1,000',
      participants: 67,
      completed: 12,
      difficulty: 'Expert',
      icon: '⚡',
      color: 'bg-purple-600',
    },
  ];

  // Mock data - Trending Projects This Week
  const trendingProjects = [
    {
      id: 1,
      name: 'Starknet Core',
      contributions: 89,
      contributors: 23,
      icon: '◆',
      iconColor: 'bg-purple-600',
    },
    {
      id: 2,
      name: 'DeFi Protocol',
      contributions: 67,
      contributors: 18,
      icon: '⚡',
      iconColor: 'bg-blue-600',
    },
    {
      id: 3,
      name: 'NFT Marketplace',
      contributions: 54,
      contributors: 16,
      icon: '🎨',
      iconColor: 'bg-pink-600',
    },
    {
      id: 4,
      name: 'Gaming Engine',
      contributions: 45,
      contributors: 14,
      icon: '🎮',
      iconColor: 'bg-green-600',
    },
  ];

  const currentSchedule = schedule[selectedDay as keyof typeof schedule];

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className={`backdrop-blur-[40px] rounded-[24px] border p-8 transition-all relative overflow-hidden ${
        theme === 'dark'
          ? 'bg-gradient-to-br from-purple-600/20 via-blue-600/20 to-pink-600/20 border-white/10'
          : 'bg-gradient-to-br from-purple-600/10 via-blue-600/10 to-pink-600/10 border-white/25'
      }`}>
        <div className="relative z-10">
          <div className="flex items-start justify-between mb-6">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className={`w-14 h-14 rounded-[14px] bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center shadow-lg`}>
                  <Flame className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h1 className={`text-[36px] font-bold transition-colors ${
                    theme === 'dark' ? 'text-[#f5f5f5]' : 'text-[#2d2820]'
                  }`}>
                    {eventInfo.name}
                  </h1>
                  <p className={`text-[16px] transition-colors ${
                    theme === 'dark' ? 'text-[#d4d4d4]' : 'text-[#7a6b5a]'
                  }`}>
                    {eventInfo.startDate} - {eventInfo.endDate}
                  </p>
                </div>
              </div>
              <p className={`text-[18px] font-semibold transition-colors ${
                theme === 'dark' ? 'text-[#f5f5f5]' : 'text-[#2d2820]'
              }`}>
                Join thousands of developers in a week-long celebration of open source!
              </p>
            </div>
            <div className={`px-6 py-3 rounded-[14px] backdrop-blur-[25px] border ${
              theme === 'dark'
                ? 'bg-white/[0.1] border-white/20'
                : 'bg-white/[0.3] border-white/40'
            }`}>
              <div className="text-center">
                <div className={`text-[32px] font-bold mb-1 transition-colors ${
                  theme === 'dark' ? 'text-[#f5f5f5]' : 'text-[#2d2820]'
                }`}>
                  {eventInfo.daysRemaining}
                </div>
                <div className={`text-[13px] font-medium transition-colors ${
                  theme === 'dark' ? 'text-[#d4d4d4]' : 'text-[#7a6b5a]'
                }`}>
                  Days Left
                </div>
              </div>
            </div>
          </div>

          {/* Weekly Stats */}
          <div className="grid grid-cols-4 gap-4">
            {weeklyStats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.id}
                  className={`backdrop-blur-[25px] rounded-[16px] border p-5 transition-all ${
                    theme === 'dark'
                      ? 'bg-white/[0.08] border-white/10'
                      : 'bg-white/[0.25] border-white/30'
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className={`w-12 h-12 rounded-[12px] ${stat.bgColor} flex items-center justify-center`}>
                      <Icon className={`w-6 h-6 ${stat.color}`} />
                    </div>
                  </div>
                  <div className={`text-[28px] font-bold mb-1 transition-colors ${
                    theme === 'dark' ? 'text-[#f5f5f5]' : 'text-[#2d2820]'
                  }`}>
                    {stat.value}
                  </div>
                  <div className={`text-[13px] font-medium mb-1 transition-colors ${
                    theme === 'dark' ? 'text-[#d4d4d4]' : 'text-[#7a6b5a]'
                  }`}>
                    {stat.label}
                  </div>
                  <div className="text-[11px] font-semibold text-green-500">
                    {stat.change}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-3 gap-6">
        {/* Event Schedule - Takes 2 columns */}
        <div className="col-span-2 space-y-4">
          <h2 className={`text-[24px] font-bold flex items-center gap-2 transition-colors ${
            theme === 'dark' ? 'text-[#f5f5f5]' : 'text-[#2d2820]'
          }`}>
            <Calendar className="w-6 h-6 text-blue-500" />
            Event Schedule
          </h2>

          {/* Day Selector */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            {Object.entries(schedule).map(([key, day]) => (
              <button
                key={key}
                onClick={() => setSelectedDay(key)}
                className={`px-4 py-3 rounded-[12px] text-[13px] font-semibold whitespace-nowrap transition-all ${
                  selectedDay === key
                    ? 'bg-[#c9983a] text-white shadow-lg scale-105'
                    : theme === 'dark'
                    ? 'bg-white/[0.06] text-[#d4d4d4] hover:bg-white/[0.1]'
                    : 'bg-white/[0.15] text-[#7a6b5a] hover:bg-white/[0.25]'
                }`}
              >
                <div>{day.day}</div>
                <div className="text-[10px] opacity-80">{day.date}</div>
              </button>
            ))}
          </div>

          {/* Schedule Content */}
          <div className={`backdrop-blur-[30px] rounded-[18px] border p-6 transition-all ${
            theme === 'dark'
              ? 'bg-white/[0.08] border-white/10'
              : 'bg-white/[0.15] border-white/25'
          }`}>
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className={`text-[20px] font-bold mb-1 transition-colors ${
                  theme === 'dark' ? 'text-[#f5f5f5]' : 'text-[#2d2820]'
                }`}>
                  {currentSchedule.theme}
                </h3>
                <p className={`text-[14px] transition-colors ${
                  theme === 'dark' ? 'text-[#d4d4d4]' : 'text-[#7a6b5a]'
                }`}>
                  {currentSchedule.day}, {currentSchedule.date}
                </p>
              </div>
              <Trophy className="w-6 h-6 text-yellow-500" />
            </div>

            <div className="space-y-4">
              {currentSchedule.events.map((event, index) => (
                <div
                  key={index}
                  className={`flex gap-4 p-4 rounded-[12px] backdrop-blur-[20px] hover:scale-[1.02] transition-all cursor-pointer ${
                    theme === 'dark'
                      ? 'bg-white/[0.06] hover:bg-white/[0.1]'
                      : 'bg-white/[0.15] hover:bg-white/[0.2]'
                  }`}
                >
                  <div className={`flex flex-col items-center justify-center px-3 py-2 rounded-[10px] ${
                    theme === 'dark' ? 'bg-white/[0.08]' : 'bg-white/[0.2]'
                  }`}>
                    <Clock className={`w-4 h-4 mb-1 transition-colors ${
                      theme === 'dark' ? 'text-[#d4d4d4]' : 'text-[#7a6b5a]'
                    }`} />
                    <div className={`text-[12px] font-bold whitespace-nowrap transition-colors ${
                      theme === 'dark' ? 'text-[#f5f5f5]' : 'text-[#2d2820]'
                    }`}>
                      {event.time}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h4 className={`text-[15px] font-bold mb-1 transition-colors ${
                      theme === 'dark' ? 'text-[#f5f5f5]' : 'text-[#2d2820]'
                    }`}>
                      {event.title}
                    </h4>
                    <p className={`text-[13px] transition-colors ${
                      theme === 'dark' ? 'text-[#d4d4d4]' : 'text-[#7a6b5a]'
                    }`}>
                      {event.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Weekly Leaderboard - Takes 1 column */}
        <div className="space-y-4">
          <h2 className={`text-[24px] font-bold flex items-center gap-2 transition-colors ${
            theme === 'dark' ? 'text-[#f5f5f5]' : 'text-[#2d2820]'
          }`}>
            <Trophy className="w-6 h-6 text-[#c9983a]" />
            Weekly Leaders
          </h2>

          <div className="space-y-3">
            {leaderboard.map((user) => (
              <div
                key={user.rank}
                className={`backdrop-blur-[30px] rounded-[16px] border p-4 hover:scale-105 transition-all duration-300 cursor-pointer ${
                  theme === 'dark'
                    ? 'bg-white/[0.08] border-white/10 hover:bg-white/[0.12]'
                    : 'bg-white/[0.15] border-white/25 hover:bg-white/[0.2]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-full ${user.color} flex items-center justify-center text-white text-[14px] font-bold shadow-lg relative`}>
                    {user.avatar}
                    {user.badge !== 'none' && (
                      <div className={`absolute -top-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center ${
                        user.badge === 'gold' ? 'bg-yellow-500' :
                        user.badge === 'silver' ? 'bg-gray-400' :
                        'bg-orange-600'
                      }`}>
                        <Trophy className="w-3 h-3 text-white" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className={`text-[16px] font-bold transition-colors ${
                        theme === 'dark' ? 'text-[#f5f5f5]' : 'text-[#2d2820]'
                      }`}>
                        #{user.rank}
                      </span>
                      <div className={`text-[14px] font-bold transition-colors ${
                        theme === 'dark' ? 'text-[#f5f5f5]' : 'text-[#2d2820]'
                      }`}>
                        {user.name}
                      </div>
                    </div>
                    <div className={`text-[12px] transition-colors ${
                      theme === 'dark' ? 'text-[#d4d4d4]' : 'text-[#7a6b5a]'
                    }`}>
                      {user.username}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`text-[16px] font-bold transition-colors ${
                      theme === 'dark' ? 'text-[#f5f5f5]' : 'text-[#2d2820]'
                    }`}>
                      {user.contributions}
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

      {/* Featured Challenges */}
      <div className="space-y-4">
        <h2 className={`text-[24px] font-bold flex items-center gap-2 transition-colors ${
          theme === 'dark' ? 'text-[#f5f5f5]' : 'text-[#2d2820]'
        }`}>
          <Target className="w-6 h-6 text-green-500" />
          Featured Challenges
        </h2>

        <div className="grid grid-cols-4 gap-4">
          {challenges.map((challenge) => (
            <div
              key={challenge.id}
              className={`backdrop-blur-[30px] rounded-[18px] border p-5 hover:scale-105 hover:shadow-[0_12px_36px_rgba(0,0,0,0.12)] transition-all duration-300 cursor-pointer group ${
                theme === 'dark'
                  ? 'bg-white/[0.08] border-white/10 hover:bg-white/[0.12]'
                  : 'bg-white/[0.15] border-white/25 hover:bg-white/[0.2]'
              }`}
            >
              <div className={`w-16 h-16 rounded-[14px] ${challenge.color} flex items-center justify-center text-[32px] mb-4 mx-auto shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                {challenge.icon}
              </div>
              <h3 className={`text-[16px] font-bold mb-2 transition-colors ${
                theme === 'dark' ? 'text-[#f5f5f5]' : 'text-[#2d2820]'
              }`}>
                {challenge.title}
              </h3>
              <p className={`text-[12px] mb-4 line-clamp-2 transition-colors ${
                theme === 'dark' ? 'text-[#d4d4d4]' : 'text-[#7a6b5a]'
              }`}>
                {challenge.description}
              </p>

              <div className="space-y-2 mb-4">
                <div className="flex items-center justify-between">
                  <span className={`text-[12px] font-medium transition-colors ${
                    theme === 'dark' ? 'text-[#d4d4d4]' : 'text-[#7a6b5a]'
                  }`}>
                    Reward:
                  </span>
                  <span className="text-[14px] font-bold text-green-500">
                    {challenge.reward}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className={`text-[12px] font-medium transition-colors ${
                    theme === 'dark' ? 'text-[#d4d4d4]' : 'text-[#7a6b5a]'
                  }`}>
                    Difficulty:
                  </span>
                  <span className={`text-[11px] font-semibold px-2 py-1 rounded-full ${
                    challenge.difficulty === 'Beginner' ? 'bg-green-500/20 text-green-500' :
                    challenge.difficulty === 'Intermediate' ? 'bg-blue-500/20 text-blue-500' :
                    challenge.difficulty === 'Advanced' ? 'bg-orange-500/20 text-orange-500' :
                    'bg-red-500/20 text-red-500'
                  }`}>
                    {challenge.difficulty}
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-[11px]">
                  <span className={theme === 'dark' ? 'text-[#d4d4d4]' : 'text-[#7a6b5a]'}>
                    Progress
                  </span>
                  <span className={`font-bold ${theme === 'dark' ? 'text-[#f5f5f5]' : 'text-[#2d2820]'}`}>
                    {challenge.completed}/{challenge.participants}
                  </span>
                </div>
                <div className={`w-full h-2 rounded-full overflow-hidden ${
                  theme === 'dark' ? 'bg-white/[0.1]' : 'bg-white/[0.2]'
                }`}>
                  <div
                    className="h-full bg-gradient-to-r from-green-500 to-blue-500 transition-all duration-500"
                    style={{ width: `${(challenge.completed / challenge.participants) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Trending Projects This Week */}
      <div className="space-y-4">
        <h2 className={`text-[24px] font-bold flex items-center gap-2 transition-colors ${
          theme === 'dark' ? 'text-[#f5f5f5]' : 'text-[#2d2820]'
        }`}>
          <TrendingUp className="w-6 h-6 text-orange-500" />
          Trending Projects This Week
        </h2>

        <div className="grid grid-cols-4 gap-4">
          {trendingProjects.map((project) => (
            <div
              key={project.id}
              className={`backdrop-blur-[30px] rounded-[18px] border p-5 hover:scale-105 transition-all duration-300 cursor-pointer group ${
                theme === 'dark'
                  ? 'bg-white/[0.08] border-white/10 hover:bg-white/[0.12]'
                  : 'bg-white/[0.15] border-white/25 hover:bg-white/[0.2]'
              }`}
            >
              <div className={`w-16 h-16 rounded-[14px] ${project.iconColor} flex items-center justify-center text-[28px] text-white mb-4 mx-auto shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                {project.icon}
              </div>
              <h3 className={`text-[16px] font-bold text-center mb-3 transition-colors ${
                theme === 'dark' ? 'text-[#f5f5f5]' : 'text-[#2d2820]'
              }`}>
                {project.name}
              </h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className={`text-[12px] font-medium transition-colors ${
                    theme === 'dark' ? 'text-[#d4d4d4]' : 'text-[#7a6b5a]'
                  }`}>
                    Contributions:
                  </span>
                  <span className={`text-[14px] font-bold transition-colors ${
                    theme === 'dark' ? 'text-[#f5f5f5]' : 'text-[#2d2820]'
                  }`}>
                    {project.contributions}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className={`text-[12px] font-medium transition-colors ${
                    theme === 'dark' ? 'text-[#d4d4d4]' : 'text-[#7a6b5a]'
                  }`}>
                    Contributors:
                  </span>
                  <span className={`text-[14px] font-bold transition-colors ${
                    theme === 'dark' ? 'text-[#f5f5f5]' : 'text-[#2d2820]'
                  }`}>
                    {project.contributors}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}