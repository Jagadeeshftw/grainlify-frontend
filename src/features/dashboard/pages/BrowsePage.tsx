import { useState } from 'react';
import { Search, ChevronDown, Star, GitFork, Users, Code2, TrendingUp, ExternalLink } from 'lucide-react';
import { useTheme } from '../../../shared/contexts/ThemeContext';

export function BrowsePage() {
  const { theme } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('all');
  const [selectedEcosystem, setSelectedEcosystem] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedTag, setSelectedTag] = useState('all');

  // Mock data - Filter options
  const languages = ['All Languages', 'TypeScript', 'JavaScript', 'Python', 'Rust', 'Cairo', 'Solidity', 'Go'];
  const ecosystems = ['All Ecosystems', 'Starknet', 'Ethereum', 'Avail', 'Aztec', 'Polygon', 'Optimism'];
  const categories = ['All Categories', 'DeFi', 'NFT', 'Gaming', 'Infrastructure', 'Tools', 'Social'];
  const tags = ['All Tags', 'Good First Issue', 'Help Wanted', 'Bounty Available', 'Beginner Friendly', 'High Priority'];

  // Mock data - Projects
  const projects = [
    {
      id: 1,
      name: 'Starknet Core',
      description: 'Core infrastructure for Starknet L2 scaling solution with ZK-STARK proofs',
      icon: '◆',
      iconColor: 'bg-purple-600',
      language: 'Cairo',
      ecosystem: 'Starknet',
      category: 'Infrastructure',
      stars: 2847,
      forks: 456,
      contributors: 89,
      openIssues: 24,
      tags: ['High Priority', 'Help Wanted'],
      trending: true,
    },
    {
      id: 2,
      name: 'DeFi Protocol',
      description: 'Decentralized exchange protocol with automated market making',
      icon: '⚡',
      iconColor: 'bg-blue-600',
      language: 'Solidity',
      ecosystem: 'Ethereum',
      category: 'DeFi',
      stars: 1923,
      forks: 312,
      contributors: 56,
      openIssues: 18,
      tags: ['Bounty Available'],
      trending: false,
    },
    {
      id: 3,
      name: 'NFT Marketplace',
      description: 'Open marketplace for creating, buying, and selling NFTs',
      icon: '🎨',
      iconColor: 'bg-pink-600',
      language: 'TypeScript',
      ecosystem: 'Polygon',
      category: 'NFT',
      stars: 1567,
      forks: 234,
      contributors: 42,
      openIssues: 12,
      tags: ['Good First Issue', 'Beginner Friendly'],
      trending: true,
    },
    {
      id: 4,
      name: 'Gaming Engine',
      description: 'On-chain gaming engine for building decentralized games',
      icon: '🎮',
      iconColor: 'bg-green-600',
      language: 'Rust',
      ecosystem: 'Avail',
      category: 'Gaming',
      stars: 1234,
      forks: 189,
      contributors: 38,
      openIssues: 15,
      tags: ['Help Wanted'],
      trending: false,
    },
    {
      id: 5,
      name: 'Dev Tools Suite',
      description: 'Comprehensive development tools for smart contract developers',
      icon: '🛠️',
      iconColor: 'bg-orange-600',
      language: 'TypeScript',
      ecosystem: 'Starknet',
      category: 'Tools',
      stars: 987,
      forks: 145,
      contributors: 29,
      openIssues: 8,
      tags: ['Good First Issue'],
      trending: true,
    },
    {
      id: 6,
      name: 'Social Protocol',
      description: 'Decentralized social networking protocol with privacy features',
      icon: '💬',
      iconColor: 'bg-indigo-600',
      language: 'JavaScript',
      ecosystem: 'Ethereum',
      category: 'Social',
      stars: 876,
      forks: 123,
      contributors: 34,
      openIssues: 21,
      tags: ['Beginner Friendly'],
      trending: false,
    },
    {
      id: 7,
      name: 'Bridge Protocol',
      description: 'Cross-chain bridge for seamless asset transfers',
      icon: '🌉',
      iconColor: 'bg-teal-600',
      language: 'Solidity',
      ecosystem: 'Optimism',
      category: 'Infrastructure',
      stars: 756,
      forks: 98,
      contributors: 27,
      openIssues: 14,
      tags: ['High Priority', 'Bounty Available'],
      trending: true,
    },
    {
      id: 8,
      name: 'Wallet SDK',
      description: 'Developer SDK for building web3 wallet integrations',
      icon: '👛',
      iconColor: 'bg-yellow-600',
      language: 'TypeScript',
      ecosystem: 'Ethereum',
      category: 'Tools',
      stars: 654,
      forks: 87,
      contributors: 19,
      openIssues: 9,
      tags: ['Good First Issue', 'Help Wanted'],
      trending: false,
    },
  ];

  // Filter projects based on search and filters
  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesLanguage = selectedLanguage === 'all' || project.language === selectedLanguage;
    const matchesEcosystem = selectedEcosystem === 'all' || project.ecosystem === selectedEcosystem;
    const matchesCategory = selectedCategory === 'all' || project.category === selectedCategory;
    const matchesTag = selectedTag === 'all' || project.tags.includes(selectedTag);

    return matchesSearch && matchesLanguage && matchesEcosystem && matchesCategory && matchesTag;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className={`text-[32px] font-bold mb-2 transition-colors ${
            theme === 'dark' ? 'text-[#f5f5f5]' : 'text-[#2d2820]'
          }`}>
            Browse Projects
          </h1>
          <p className={`text-[16px] transition-colors ${
            theme === 'dark' ? 'text-[#d4d4d4]' : 'text-[#7a6b5a]'
          }`}>
            Discover {projects.length} open-source projects looking for contributors
          </p>
        </div>
        <div className={`px-4 py-2 rounded-[12px] backdrop-blur-[25px] border transition-all ${
          theme === 'dark'
            ? 'bg-white/[0.08] border-white/10'
            : 'bg-white/[0.15] border-white/25'
        }`}>
          <span className={`text-[14px] font-semibold transition-colors ${
            theme === 'dark' ? 'text-[#f5f5f5]' : 'text-[#2d2820]'
          }`}>
            {filteredProjects.length} Projects
          </span>
        </div>
      </div>

      {/* Search and Filters */}
      <div className={`backdrop-blur-[35px] rounded-[20px] border p-6 transition-all ${
        theme === 'dark'
          ? 'bg-white/[0.08] border-white/10'
          : 'bg-white/[0.15] border-white/25'
      }`}>
        {/* Search Bar */}
        <div className="mb-4">
          <div className={`flex items-center gap-3 px-4 py-3 rounded-[14px] backdrop-blur-[20px] border transition-all ${
            theme === 'dark'
              ? 'bg-white/[0.06] border-white/10 focus-within:bg-white/[0.1] focus-within:border-white/20'
              : 'bg-white/[0.2] border-white/30 focus-within:bg-white/[0.25] focus-within:border-white/40'
          }`}>
            <Search className={`w-5 h-5 transition-colors ${
              theme === 'dark' ? 'text-[#d4d4d4]' : 'text-[#7a6b5a]'
            }`} />
            <input
              type="text"
              placeholder="Search projects by name or description..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`flex-1 bg-transparent border-none outline-none text-[15px] placeholder:transition-colors ${
                theme === 'dark'
                  ? 'text-[#f5f5f5] placeholder:text-[#d4d4d4]/50'
                  : 'text-[#2d2820] placeholder:text-[#7a6b5a]/50'
              }`}
            />
          </div>
        </div>

        {/* Filter Dropdowns */}
        <div className="grid grid-cols-4 gap-3">
          {/* Language Filter */}
          <div className="relative">
            <select
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value)}
              className={`w-full px-4 py-3 rounded-[12px] backdrop-blur-[20px] border text-[14px] font-medium appearance-none cursor-pointer transition-all ${
                theme === 'dark'
                  ? 'bg-white/[0.06] border-white/10 text-[#f5f5f5] hover:bg-white/[0.1]'
                  : 'bg-white/[0.2] border-white/30 text-[#2d2820] hover:bg-white/[0.25]'
              }`}
            >
              {languages.map((lang) => (
                <option key={lang} value={lang === 'All Languages' ? 'all' : lang}>
                  {lang}
                </option>
              ))}
            </select>
            <ChevronDown className={`absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none transition-colors ${
              theme === 'dark' ? 'text-[#d4d4d4]' : 'text-[#7a6b5a]'
            }`} />
          </div>

          {/* Ecosystem Filter */}
          <div className="relative">
            <select
              value={selectedEcosystem}
              onChange={(e) => setSelectedEcosystem(e.target.value)}
              className={`w-full px-4 py-3 rounded-[12px] backdrop-blur-[20px] border text-[14px] font-medium appearance-none cursor-pointer transition-all ${
                theme === 'dark'
                  ? 'bg-white/[0.06] border-white/10 text-[#f5f5f5] hover:bg-white/[0.1]'
                  : 'bg-white/[0.2] border-white/30 text-[#2d2820] hover:bg-white/[0.25]'
              }`}
            >
              {ecosystems.map((eco) => (
                <option key={eco} value={eco === 'All Ecosystems' ? 'all' : eco}>
                  {eco}
                </option>
              ))}
            </select>
            <ChevronDown className={`absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none transition-colors ${
              theme === 'dark' ? 'text-[#d4d4d4]' : 'text-[#7a6b5a]'
            }`} />
          </div>

          {/* Category Filter */}
          <div className="relative">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className={`w-full px-4 py-3 rounded-[12px] backdrop-blur-[20px] border text-[14px] font-medium appearance-none cursor-pointer transition-all ${
                theme === 'dark'
                  ? 'bg-white/[0.06] border-white/10 text-[#f5f5f5] hover:bg-white/[0.1]'
                  : 'bg-white/[0.2] border-white/30 text-[#2d2820] hover:bg-white/[0.25]'
              }`}
            >
              {categories.map((cat) => (
                <option key={cat} value={cat === 'All Categories' ? 'all' : cat}>
                  {cat}
                </option>
              ))}
            </select>
            <ChevronDown className={`absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none transition-colors ${
              theme === 'dark' ? 'text-[#d4d4d4]' : 'text-[#7a6b5a]'
            }`} />
          </div>

          {/* Tag Filter */}
          <div className="relative">
            <select
              value={selectedTag}
              onChange={(e) => setSelectedTag(e.target.value)}
              className={`w-full px-4 py-3 rounded-[12px] backdrop-blur-[20px] border text-[14px] font-medium appearance-none cursor-pointer transition-all ${
                theme === 'dark'
                  ? 'bg-white/[0.06] border-white/10 text-[#f5f5f5] hover:bg-white/[0.1]'
                  : 'bg-white/[0.2] border-white/30 text-[#2d2820] hover:bg-white/[0.25]'
              }`}
            >
              {tags.map((tag) => (
                <option key={tag} value={tag === 'All Tags' ? 'all' : tag}>
                  {tag}
                </option>
              ))}
            </select>
            <ChevronDown className={`absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none transition-colors ${
              theme === 'dark' ? 'text-[#d4d4d4]' : 'text-[#7a6b5a]'
            }`} />
          </div>
        </div>
      </div>

      {/* Projects Grid */}
      {filteredProjects.length === 0 ? (
        <div className={`backdrop-blur-[30px] rounded-[18px] border p-12 text-center transition-all ${
          theme === 'dark'
            ? 'bg-white/[0.08] border-white/10'
            : 'bg-white/[0.15] border-white/25'
        }`}>
          <p className={`text-[16px] font-medium transition-colors ${
            theme === 'dark' ? 'text-[#d4d4d4]' : 'text-[#7a6b5a]'
          }`}>
            No projects found matching your filters. Try adjusting your search criteria.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-4 gap-5">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className={`backdrop-blur-[30px] rounded-[18px] border p-5 hover:scale-105 hover:shadow-[0_12px_36px_rgba(0,0,0,0.12)] transition-all duration-300 cursor-pointer group ${
                theme === 'dark'
                  ? 'bg-white/[0.08] border-white/10 hover:bg-white/[0.12]'
                  : 'bg-white/[0.15] border-white/25 hover:bg-white/[0.2]'
              }`}
            >
              {/* Project Header */}
              <div className="flex items-start gap-3 mb-4">
                <div className={`w-12 h-12 rounded-[12px] ${project.iconColor} flex items-center justify-center text-[24px] shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                  {project.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className={`text-[15px] font-bold mb-1 truncate transition-colors ${
                      theme === 'dark' ? 'text-[#f5f5f5]' : 'text-[#2d2820]'
                    }`}>
                      {project.name}
                    </h3>
                    {project.trending && (
                      <TrendingUp className="w-4 h-4 text-green-500 flex-shrink-0" />
                    )}
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`text-[11px] font-medium px-2 py-0.5 rounded-full ${
                      theme === 'dark'
                        ? 'bg-white/[0.08] text-[#d4d4d4]'
                        : 'bg-white/[0.2] text-[#7a6b5a]'
                    }`}>
                      {project.language}
                    </span>
                    <span className={`text-[11px] font-medium px-2 py-0.5 rounded-full ${
                      theme === 'dark'
                        ? 'bg-[#c9983a]/20 text-[#c9983a]'
                        : 'bg-[#c9983a]/30 text-[#c9983a]'
                    }`}>
                      {project.ecosystem}
                    </span>
                  </div>
                </div>
              </div>

              {/* Project Description */}
              <p className={`text-[13px] mb-4 line-clamp-2 transition-colors ${
                theme === 'dark' ? 'text-[#d4d4d4]' : 'text-[#7a6b5a]'
              }`}>
                {project.description}
              </p>

              {/* Project Stats */}
              <div className="grid grid-cols-2 gap-2 mb-4">
                <div className={`text-center py-2 rounded-[8px] backdrop-blur-[15px] ${
                  theme === 'dark' ? 'bg-white/[0.06]' : 'bg-white/[0.15]'
                }`}>
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <Star className="w-3 h-3 text-yellow-500" />
                    <span className={`text-[13px] font-bold transition-colors ${
                      theme === 'dark' ? 'text-[#f5f5f5]' : 'text-[#2d2820]'
                    }`}>
                      {project.stars}
                    </span>
                  </div>
                  <div className={`text-[10px] font-medium transition-colors ${
                    theme === 'dark' ? 'text-[#d4d4d4]' : 'text-[#7a6b5a]'
                  }`}>
                    Stars
                  </div>
                </div>

                <div className={`text-center py-2 rounded-[8px] backdrop-blur-[15px] ${
                  theme === 'dark' ? 'bg-white/[0.06]' : 'bg-white/[0.15]'
                }`}>
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <GitFork className="w-3 h-3 text-blue-500" />
                    <span className={`text-[13px] font-bold transition-colors ${
                      theme === 'dark' ? 'text-[#f5f5f5]' : 'text-[#2d2820]'
                    }`}>
                      {project.forks}
                    </span>
                  </div>
                  <div className={`text-[10px] font-medium transition-colors ${
                    theme === 'dark' ? 'text-[#d4d4d4]' : 'text-[#7a6b5a]'
                  }`}>
                    Forks
                  </div>
                </div>

                <div className={`text-center py-2 rounded-[8px] backdrop-blur-[15px] ${
                  theme === 'dark' ? 'bg-white/[0.06]' : 'bg-white/[0.15]'
                }`}>
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <Users className="w-3 h-3 text-green-500" />
                    <span className={`text-[13px] font-bold transition-colors ${
                      theme === 'dark' ? 'text-[#f5f5f5]' : 'text-[#2d2820]'
                    }`}>
                      {project.contributors}
                    </span>
                  </div>
                  <div className={`text-[10px] font-medium transition-colors ${
                    theme === 'dark' ? 'text-[#d4d4d4]' : 'text-[#7a6b5a]'
                  }`}>
                    Contributors
                  </div>
                </div>

                <div className={`text-center py-2 rounded-[8px] backdrop-blur-[15px] ${
                  theme === 'dark' ? 'bg-white/[0.06]' : 'bg-white/[0.15]'
                }`}>
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <Code2 className="w-3 h-3 text-orange-500" />
                    <span className={`text-[13px] font-bold transition-colors ${
                      theme === 'dark' ? 'text-[#f5f5f5]' : 'text-[#2d2820]'
                    }`}>
                      {project.openIssues}
                    </span>
                  </div>
                  <div className={`text-[10px] font-medium transition-colors ${
                    theme === 'dark' ? 'text-[#d4d4d4]' : 'text-[#7a6b5a]'
                  }`}>
                    Open Issues
                  </div>
                </div>
              </div>

              {/* Project Tags */}
              <div className="flex items-center gap-1 flex-wrap mb-4">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`text-[10px] font-semibold px-2 py-1 rounded-full ${
                      tag === 'Good First Issue' ? 'bg-green-500/20 text-green-500' :
                      tag === 'Help Wanted' ? 'bg-blue-500/20 text-blue-500' :
                      tag === 'Bounty Available' ? 'bg-purple-500/20 text-purple-500' :
                      tag === 'Beginner Friendly' ? 'bg-yellow-500/20 text-yellow-500' :
                      'bg-red-500/20 text-red-500'
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* View Project Button */}
              <button className={`w-full py-2.5 rounded-[10px] text-[13px] font-semibold flex items-center justify-center gap-2 transition-all ${
                theme === 'dark'
                  ? 'bg-white/[0.08] text-[#f5f5f5] hover:bg-white/[0.15]'
                  : 'bg-white/[0.2] text-[#2d2820] hover:bg-white/[0.3]'
              }`}>
                View Project
                <ExternalLink className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}