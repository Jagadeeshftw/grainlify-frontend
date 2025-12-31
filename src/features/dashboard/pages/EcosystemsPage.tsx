import { useState } from 'react';
import { 
  Layers, 
  TrendingUp, 
  Users, 
  Code2, 
  GitFork,
  Star,
  Activity,
  DollarSign,
  Award,
  ExternalLink,
  ChevronRight,
  Zap,
  Shield,
  Rocket
} from 'lucide-react';
import { useTheme } from '../../../shared/contexts/ThemeContext';

export function EcosystemsPage() {
  const { theme } = useTheme();
  const [selectedEcosystem, setSelectedEcosystem] = useState<string | null>(null);

  // Mock data - Ecosystems
  const ecosystems = [
    {
      id: 1,
      name: 'Starknet',
      tagline: 'Scaling Ethereum with ZK-STARK proofs',
      description: 'A permissionless decentralized ZK-Rollup operating as an L2 network over Ethereum',
      icon: '◆',
      iconColor: 'bg-purple-600',
      gradientFrom: 'from-purple-600',
      gradientTo: 'to-pink-600',
      projects: 127,
      contributors: 2847,
      totalStars: 18934,
      activeBounties: 89,
      tvl: '$2.4B',
      growth: '+23%',
      languages: ['Cairo', 'TypeScript', 'Rust'],
      categories: ['DeFi', 'Infrastructure', 'Gaming', 'NFT'],
      featured: true,
    },
    {
      id: 2,
      name: 'Ethereum',
      tagline: 'Decentralized platform for applications',
      description: 'The world\'s programmable blockchain powering decentralized applications and smart contracts',
      icon: '◊',
      iconColor: 'bg-blue-600',
      gradientFrom: 'from-blue-600',
      gradientTo: 'to-cyan-600',
      projects: 456,
      contributors: 8923,
      totalStars: 45678,
      activeBounties: 234,
      tvl: '$45.8B',
      growth: '+12%',
      languages: ['Solidity', 'Vyper', 'TypeScript'],
      categories: ['DeFi', 'NFT', 'DAO', 'Infrastructure'],
      featured: true,
    },
    {
      id: 3,
      name: 'Avail',
      tagline: 'Unification layer for Web3',
      description: 'A base layer for highly scalable, customizable & sovereign rollups',
      icon: '▲',
      iconColor: 'bg-indigo-600',
      gradientFrom: 'from-indigo-600',
      gradientTo: 'to-purple-600',
      projects: 34,
      contributors: 567,
      totalStars: 4567,
      activeBounties: 23,
      tvl: '$340M',
      growth: '+45%',
      languages: ['Rust', 'TypeScript', 'Go'],
      categories: ['Infrastructure', 'Data Availability'],
      featured: true,
    },
    {
      id: 4,
      name: 'Aztec',
      tagline: 'Privacy-first zkRollup on Ethereum',
      description: 'Building encrypted smart contracts and private DeFi on Ethereum',
      icon: '△',
      iconColor: 'bg-emerald-600',
      gradientFrom: 'from-emerald-600',
      gradientTo: 'to-teal-600',
      projects: 28,
      contributors: 423,
      totalStars: 3456,
      activeBounties: 18,
      tvl: '$180M',
      growth: '+67%',
      languages: ['Noir', 'TypeScript', 'Rust'],
      categories: ['Privacy', 'DeFi', 'Infrastructure'],
      featured: false,
    },
    {
      id: 5,
      name: 'Polygon',
      tagline: 'Ethereum\'s Internet of Blockchains',
      description: 'A protocol for building and connecting Ethereum-compatible blockchain networks',
      icon: '⬢',
      iconColor: 'bg-violet-600',
      gradientFrom: 'from-violet-600',
      gradientTo: 'to-purple-600',
      projects: 234,
      contributors: 4567,
      totalStars: 23456,
      activeBounties: 145,
      tvl: '$8.9B',
      growth: '+18%',
      languages: ['Solidity', 'TypeScript', 'Go'],
      categories: ['DeFi', 'Gaming', 'NFT', 'Infrastructure'],
      featured: false,
    },
    {
      id: 6,
      name: 'Optimism',
      tagline: 'Fast, stable, scalable L2 blockchain',
      description: 'An optimistic rollup protocol designed to scale Ethereum',
      icon: '●',
      iconColor: 'bg-red-600',
      gradientFrom: 'from-red-600',
      gradientTo: 'to-orange-600',
      projects: 189,
      contributors: 3456,
      totalStars: 19876,
      activeBounties: 98,
      tvl: '$6.7B',
      growth: '+21%',
      languages: ['Solidity', 'TypeScript', 'Go'],
      categories: ['DeFi', 'Infrastructure', 'Social'],
      featured: false,
    },
  ];

  // Mock data - Top Projects per Ecosystem
  const topProjectsByEcosystem: Record<number, any[]> = {
    1: [ // Starknet
      { name: 'Starknet Core', stars: 2847, contributors: 89, language: 'Cairo' },
      { name: 'Braavos Wallet', stars: 1456, contributors: 34, language: 'TypeScript' },
      { name: 'Argent X', stars: 1234, contributors: 28, language: 'TypeScript' },
      { name: 'StarkEx', stars: 987, contributors: 23, language: 'Cairo' },
    ],
    2: [ // Ethereum
      { name: 'Uniswap', stars: 8923, contributors: 234, language: 'Solidity' },
      { name: 'Aave', stars: 6745, contributors: 189, language: 'Solidity' },
      { name: 'OpenZeppelin', stars: 5678, contributors: 156, language: 'Solidity' },
      { name: 'Compound', stars: 4567, contributors: 123, language: 'Solidity' },
    ],
    3: [ // Avail
      { name: 'Avail Core', stars: 1567, contributors: 45, language: 'Rust' },
      { name: 'Light Client', stars: 987, contributors: 28, language: 'TypeScript' },
      { name: 'Data Tools', stars: 765, contributors: 19, language: 'Go' },
      { name: 'SDK Suite', stars: 543, contributors: 15, language: 'TypeScript' },
    ],
    4: [ // Aztec
      { name: 'Aztec Protocol', stars: 1234, contributors: 56, language: 'Noir' },
      { name: 'Aztec Connect', stars: 876, contributors: 34, language: 'TypeScript' },
      { name: 'Privacy SDK', stars: 654, contributors: 23, language: 'Rust' },
      { name: 'Noir Lang', stars: 543, contributors: 19, language: 'Rust' },
    ],
    5: [ // Polygon
      { name: 'Polygon PoS', stars: 3456, contributors: 123, language: 'Go' },
      { name: 'Polygon zkEVM', stars: 2345, contributors: 89, language: 'Solidity' },
      { name: 'Polygon SDK', stars: 1876, contributors: 67, language: 'TypeScript' },
      { name: 'Hermez', stars: 1234, contributors: 45, language: 'Go' },
    ],
    6: [ // Optimism
      { name: 'Optimism Core', stars: 2876, contributors: 98, language: 'Go' },
      { name: 'OP Stack', stars: 1987, contributors: 76, language: 'TypeScript' },
      { name: 'Bedrock', stars: 1456, contributors: 54, language: 'Solidity' },
      { name: 'Cannon', stars: 987, contributors: 34, language: 'Go' },
    ],
  };

  const selectedEcosystemData = selectedEcosystem 
    ? ecosystems.find(e => e.id === parseInt(selectedEcosystem))
    : null;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className={`text-[32px] font-bold mb-2 transition-colors ${
            theme === 'dark' ? 'text-[#f5f5f5]' : 'text-[#2d2820]'
          }`}>
            Ecosystems
          </h1>
          <p className={`text-[16px] transition-colors ${
            theme === 'dark' ? 'text-[#d4d4d4]' : 'text-[#7a6b5a]'
          }`}>
            Explore {ecosystems.length} blockchain ecosystems and their open-source communities
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className={`px-4 py-2 rounded-[12px] backdrop-blur-[25px] border transition-all ${
            theme === 'dark'
              ? 'bg-white/[0.08] border-white/10'
              : 'bg-white/[0.15] border-white/25'
          }`}>
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#c9983a]" />
              <span className={`text-[14px] font-semibold transition-colors ${
                theme === 'dark' ? 'text-[#f5f5f5]' : 'text-[#2d2820]'
              }`}>
                {ecosystems.reduce((sum, e) => sum + e.projects, 0)} Total Projects
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Ecosystems Banner */}
      <div className={`backdrop-blur-[35px] rounded-[20px] border p-6 transition-all ${
        theme === 'dark'
          ? 'bg-white/[0.08] border-white/10'
          : 'bg-white/[0.15] border-white/25'
      }`}>
        <div className="flex items-center gap-2 mb-4">
          <Star className="w-5 h-5 text-yellow-500" />
          <h2 className={`text-[20px] font-bold transition-colors ${
            theme === 'dark' ? 'text-[#f5f5f5]' : 'text-[#2d2820]'
          }`}>
            Featured Ecosystems
          </h2>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {ecosystems.filter(e => e.featured).map((ecosystem) => (
            <div
              key={ecosystem.id}
              className={`backdrop-blur-[30px] rounded-[16px] border p-5 cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-[0_12px_36px_rgba(0,0,0,0.12)] ${
                theme === 'dark'
                  ? 'bg-gradient-to-br from-white/[0.1] to-white/[0.05] border-white/10 hover:border-white/20'
                  : 'bg-gradient-to-br from-white/[0.25] to-white/[0.15] border-white/25 hover:border-white/35'
              }`}
              onClick={() => setSelectedEcosystem(ecosystem.id.toString())}
            >
              <div className="flex items-start gap-4">
                <div className={`w-16 h-16 rounded-[14px] bg-gradient-to-br ${ecosystem.gradientFrom} ${ecosystem.gradientTo} flex items-center justify-center text-[28px] text-white shadow-lg`}>
                  {ecosystem.icon}
                </div>
                <div className="flex-1">
                  <h3 className={`text-[18px] font-bold mb-1 transition-colors ${
                    theme === 'dark' ? 'text-[#f5f5f5]' : 'text-[#2d2820]'
                  }`}>
                    {ecosystem.name}
                  </h3>
                  <p className={`text-[12px] mb-3 transition-colors ${
                    theme === 'dark' ? 'text-[#d4d4d4]' : 'text-[#7a6b5a]'
                  }`}>
                    {ecosystem.tagline}
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <div className={`text-[16px] font-bold transition-colors ${
                        theme === 'dark' ? 'text-[#f5f5f5]' : 'text-[#2d2820]'
                      }`}>
                        {ecosystem.projects}
                      </div>
                      <div className={`text-[10px] font-medium transition-colors ${
                        theme === 'dark' ? 'text-[#d4d4d4]' : 'text-[#7a6b5a]'
                      }`}>
                        Projects
                      </div>
                    </div>
                    <div>
                      <div className={`text-[16px] font-bold transition-colors ${
                        theme === 'dark' ? 'text-[#f5f5f5]' : 'text-[#2d2820]'
                      }`}>
                        {ecosystem.contributors.toLocaleString()}
                      </div>
                      <div className={`text-[10px] font-medium transition-colors ${
                        theme === 'dark' ? 'text-[#d4d4d4]' : 'text-[#7a6b5a]'
                      }`}>
                        Contributors
                      </div>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className={`text-[14px] font-bold text-green-500 mb-1`}>
                    {ecosystem.growth}
                  </div>
                  <div className={`text-[10px] font-medium transition-colors ${
                    theme === 'dark' ? 'text-[#d4d4d4]' : 'text-[#7a6b5a]'
                  }`}>
                    Growth
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* All Ecosystems Grid */}
      <div className="grid grid-cols-3 gap-5">
        {ecosystems.map((ecosystem) => (
          <div
            key={ecosystem.id}
            className={`backdrop-blur-[30px] rounded-[18px] border p-6 cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-[0_12px_36px_rgba(0,0,0,0.12)] group ${
              theme === 'dark'
                ? 'bg-white/[0.08] border-white/10 hover:bg-white/[0.12]'
                : 'bg-white/[0.15] border-white/25 hover:bg-white/[0.2]'
            }`}
            onClick={() => setSelectedEcosystem(ecosystem.id.toString())}
          >
            {/* Ecosystem Header */}
            <div className="flex items-start gap-4 mb-4">
              <div className={`w-14 h-14 rounded-[12px] ${ecosystem.iconColor} flex items-center justify-center text-[24px] text-white shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                {ecosystem.icon}
              </div>
              <div className="flex-1">
                <h3 className={`text-[18px] font-bold mb-1 transition-colors ${
                  theme === 'dark' ? 'text-[#f5f5f5]' : 'text-[#2d2820]'
                }`}>
                  {ecosystem.name}
                </h3>
                <p className={`text-[12px] transition-colors ${
                  theme === 'dark' ? 'text-[#d4d4d4]' : 'text-[#7a6b5a]'
                }`}>
                  {ecosystem.tagline}
                </p>
              </div>
            </div>

            {/* Description */}
            <p className={`text-[13px] mb-4 line-clamp-2 transition-colors ${
              theme === 'dark' ? 'text-[#d4d4d4]' : 'text-[#7a6b5a]'
            }`}>
              {ecosystem.description}
            </p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className={`p-3 rounded-[10px] backdrop-blur-[20px] ${
                theme === 'dark' ? 'bg-white/[0.06]' : 'bg-white/[0.15]'
              }`}>
                <div className="flex items-center gap-2 mb-1">
                  <Code2 className="w-3 h-3 text-blue-500" />
                  <span className={`text-[14px] font-bold transition-colors ${
                    theme === 'dark' ? 'text-[#f5f5f5]' : 'text-[#2d2820]'
                  }`}>
                    {ecosystem.projects}
                  </span>
                </div>
                <div className={`text-[10px] font-medium transition-colors ${
                  theme === 'dark' ? 'text-[#d4d4d4]' : 'text-[#7a6b5a]'
                }`}>
                  Projects
                </div>
              </div>

              <div className={`p-3 rounded-[10px] backdrop-blur-[20px] ${
                theme === 'dark' ? 'bg-white/[0.06]' : 'bg-white/[0.15]'
              }`}>
                <div className="flex items-center gap-2 mb-1">
                  <Users className="w-3 h-3 text-green-500" />
                  <span className={`text-[14px] font-bold transition-colors ${
                    theme === 'dark' ? 'text-[#f5f5f5]' : 'text-[#2d2820]'
                  }`}>
                    {ecosystem.contributors.toLocaleString()}
                  </span>
                </div>
                <div className={`text-[10px] font-medium transition-colors ${
                  theme === 'dark' ? 'text-[#d4d4d4]' : 'text-[#7a6b5a]'
                }`}>
                  Contributors
                </div>
              </div>

              <div className={`p-3 rounded-[10px] backdrop-blur-[20px] ${
                theme === 'dark' ? 'bg-white/[0.06]' : 'bg-white/[0.15]'
              }`}>
                <div className="flex items-center gap-2 mb-1">
                  <Star className="w-3 h-3 text-yellow-500" />
                  <span className={`text-[14px] font-bold transition-colors ${
                    theme === 'dark' ? 'text-[#f5f5f5]' : 'text-[#2d2820]'
                  }`}>
                    {ecosystem.totalStars.toLocaleString()}
                  </span>
                </div>
                <div className={`text-[10px] font-medium transition-colors ${
                  theme === 'dark' ? 'text-[#d4d4d4]' : 'text-[#7a6b5a]'
                }`}>
                  Total Stars
                </div>
              </div>

              <div className={`p-3 rounded-[10px] backdrop-blur-[20px] ${
                theme === 'dark' ? 'bg-white/[0.06]' : 'bg-white/[0.15]'
              }`}>
                <div className="flex items-center gap-2 mb-1">
                  <Award className="w-3 h-3 text-purple-500" />
                  <span className={`text-[14px] font-bold transition-colors ${
                    theme === 'dark' ? 'text-[#f5f5f5]' : 'text-[#2d2820]'
                  }`}>
                    {ecosystem.activeBounties}
                  </span>
                </div>
                <div className={`text-[10px] font-medium transition-colors ${
                  theme === 'dark' ? 'text-[#d4d4d4]' : 'text-[#7a6b5a]'
                }`}>
                  Bounties
                </div>
              </div>
            </div>

            {/* TVL & Growth */}
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className={`text-[11px] font-medium mb-1 transition-colors ${
                  theme === 'dark' ? 'text-[#d4d4d4]' : 'text-[#7a6b5a]'
                }`}>
                  Total Value Locked
                </div>
                <div className={`text-[16px] font-bold transition-colors ${
                  theme === 'dark' ? 'text-[#f5f5f5]' : 'text-[#2d2820]'
                }`}>
                  {ecosystem.tvl}
                </div>
              </div>
              <div className={`px-3 py-1.5 rounded-full ${
                theme === 'dark' ? 'bg-green-500/20' : 'bg-green-500/30'
              }`}>
                <div className="flex items-center gap-1">
                  <TrendingUp className="w-3 h-3 text-green-500" />
                  <span className="text-[12px] font-bold text-green-500">
                    {ecosystem.growth}
                  </span>
                </div>
              </div>
            </div>

            {/* Languages */}
            <div className="mb-4">
              <div className={`text-[11px] font-medium mb-2 transition-colors ${
                theme === 'dark' ? 'text-[#d4d4d4]' : 'text-[#7a6b5a]'
              }`}>
                Primary Languages
              </div>
              <div className="flex items-center gap-1.5 flex-wrap">
                {ecosystem.languages.map((lang) => (
                  <span
                    key={lang}
                    className={`text-[10px] font-semibold px-2 py-1 rounded-full ${
                      theme === 'dark'
                        ? 'bg-white/[0.08] text-[#d4d4d4]'
                        : 'bg-white/[0.2] text-[#7a6b5a]'
                    }`}
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>

            {/* Categories */}
            <div className="mb-4">
              <div className={`text-[11px] font-medium mb-2 transition-colors ${
                theme === 'dark' ? 'text-[#d4d4d4]' : 'text-[#7a6b5a]'
              }`}>
                Categories
              </div>
              <div className="flex items-center gap-1.5 flex-wrap">
                {ecosystem.categories.map((category) => (
                  <span
                    key={category}
                    className={`text-[10px] font-semibold px-2 py-1 rounded-full ${
                      theme === 'dark'
                        ? 'bg-[#c9983a]/20 text-[#c9983a]'
                        : 'bg-[#c9983a]/30 text-[#c9983a]'
                    }`}
                  >
                    {category}
                  </span>
                ))}
              </div>
            </div>

            {/* View Ecosystem Button */}
            <button className={`w-full py-2.5 rounded-[10px] text-[13px] font-semibold flex items-center justify-center gap-2 transition-all ${
              theme === 'dark'
                ? 'bg-white/[0.08] text-[#f5f5f5] hover:bg-white/[0.15]'
                : 'bg-white/[0.2] text-[#2d2820] hover:bg-white/[0.3]'
            }`}>
              Explore Ecosystem
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      {/* Ecosystem Detail Modal/Section */}
      {selectedEcosystemData && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-6">
          <div className={`max-w-4xl w-full max-h-[90vh] overflow-y-auto backdrop-blur-[40px] rounded-[24px] border p-8 transition-all ${
            theme === 'dark'
              ? 'bg-[#1a1512]/95 border-white/10'
              : 'bg-[#f5ede5]/95 border-white/25'
          }`}>
            {/* Close Button */}
            <button
              onClick={() => setSelectedEcosystem(null)}
              className={`absolute top-6 right-6 w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                theme === 'dark'
                  ? 'bg-white/[0.08] hover:bg-white/[0.15] text-[#f5f5f5]'
                  : 'bg-white/[0.2] hover:bg-white/[0.3] text-[#2d2820]'
              }`}
            >
              ✕
            </button>

            {/* Ecosystem Header */}
            <div className="flex items-start gap-6 mb-8">
              <div className={`w-24 h-24 rounded-[16px] bg-gradient-to-br ${selectedEcosystemData.gradientFrom} ${selectedEcosystemData.gradientTo} flex items-center justify-center text-[40px] text-white shadow-xl`}>
                {selectedEcosystemData.icon}
              </div>
              <div className="flex-1">
                <h2 className={`text-[32px] font-bold mb-2 transition-colors ${
                  theme === 'dark' ? 'text-[#f5f5f5]' : 'text-[#2d2820]'
                }`}>
                  {selectedEcosystemData.name}
                </h2>
                <p className={`text-[16px] mb-3 transition-colors ${
                  theme === 'dark' ? 'text-[#d4d4d4]' : 'text-[#7a6b5a]'
                }`}>
                  {selectedEcosystemData.tagline}
                </p>
                <p className={`text-[14px] transition-colors ${
                  theme === 'dark' ? 'text-[#d4d4d4]' : 'text-[#7a6b5a]'
                }`}>
                  {selectedEcosystemData.description}
                </p>
              </div>
            </div>

            {/* Top Projects */}
            <div className="mb-6">
              <h3 className={`text-[20px] font-bold mb-4 transition-colors ${
                theme === 'dark' ? 'text-[#f5f5f5]' : 'text-[#2d2820]'
              }`}>
                Top Projects
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {topProjectsByEcosystem[selectedEcosystemData.id]?.map((project, index) => (
                  <div
                    key={index}
                    className={`backdrop-blur-[25px] rounded-[14px] border p-4 transition-all hover:scale-105 cursor-pointer ${
                      theme === 'dark'
                        ? 'bg-white/[0.06] border-white/10 hover:bg-white/[0.1]'
                        : 'bg-white/[0.15] border-white/25 hover:bg-white/[0.2]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <h4 className={`text-[15px] font-bold transition-colors ${
                        theme === 'dark' ? 'text-[#f5f5f5]' : 'text-[#2d2820]'
                      }`}>
                        {project.name}
                      </h4>
                      <ExternalLink className="w-4 h-4 text-[#c9983a]" />
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 text-yellow-500" />
                        <span className={`text-[13px] font-bold transition-colors ${
                          theme === 'dark' ? 'text-[#f5f5f5]' : 'text-[#2d2820]'
                        }`}>
                          {project.stars.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="w-3 h-3 text-green-500" />
                        <span className={`text-[13px] font-bold transition-colors ${
                          theme === 'dark' ? 'text-[#f5f5f5]' : 'text-[#2d2820]'
                        }`}>
                          {project.contributors}
                        </span>
                      </div>
                      <span className={`text-[11px] font-semibold px-2 py-1 rounded-full ${
                        theme === 'dark'
                          ? 'bg-white/[0.08] text-[#d4d4d4]'
                          : 'bg-white/[0.2] text-[#7a6b5a]'
                      }`}>
                        {project.language}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* View All Projects Button */}
            <button className={`w-full py-3 rounded-[12px] text-[14px] font-semibold transition-all ${
              theme === 'dark'
                ? 'bg-[#c9983a] text-white hover:bg-[#c9983a]/90'
                : 'bg-[#c9983a] text-white hover:bg-[#c9983a]/90'
            }`}>
              View All {selectedEcosystemData.projects} Projects in {selectedEcosystemData.name}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}