import { useState } from 'react';
import { ChevronDown, ChevronRight, Plus, Settings as SettingsIcon } from 'lucide-react';
import { DashboardTab } from '../components/dashboard/DashboardTab';
import { IssuesTab } from '../components/issues/IssuesTab';
import { PullRequestsTab } from '../components/pull-requests/PullRequestsTab';
import { Repository, TabType } from '../types';

interface MaintainersPageProps {
  onNavigate: (page: string) => void;
}

export function MaintainersPage({ onNavigate }: MaintainersPageProps) {
  const [activeTab, setActiveTab] = useState<TabType>('Dashboard');
  const [isRepoDropdownOpen, setIsRepoDropdownOpen] = useState(false);
  const [expandedRepos, setExpandedRepos] = useState<number[]>([]);

  const tabs: TabType[] = ['Dashboard', 'Issues', 'Pull Requests'];

  // Repository data
  const repositories: Repository[] = [
    {
      id: 1,
      org: 'Predictify-org',
      label: 'No synced repos',
      repos: [],
    },
    {
      id: 2,
      org: 'QuickLendX',
      repos: ['quicklendx-core', 'quicklendx-frontend'],
    },
    {
      id: 3,
      org: 'Stellopay',
      repos: ['stellopay-core', 'stellopay-frontend'],
    },
  ];

  // Toggle repository expansion
  const toggleRepoExpansion = (repoId: number) => {
    setExpandedRepos(prev => 
      prev.includes(repoId) 
        ? prev.filter(id => id !== repoId)
        : [...prev, repoId]
    );
  };

  return (
    <div className="space-y-6">
      {/* Top Navigation Bar */}
      <div className="backdrop-blur-[40px] bg-white/[0.12] rounded-[20px] border border-white/25 shadow-[0_8px_32px_rgba(0,0,0,0.08)] p-2 relative z-10">
        <div className="flex items-center gap-4">
          {/* Repository Selector */}
          <div className="relative z-50">
            <button
              className="flex items-center gap-3 px-5 py-3 rounded-[14px] backdrop-blur-[30px] bg-white/[0.15] border border-white/30 hover:bg-white/[0.2] hover:border-[#c9983a]/30 transition-all group"
              onClick={() => setIsRepoDropdownOpen(!isRepoDropdownOpen)}
            >
              <span className="text-[14px] font-semibold text-[#2d2820]">Select repositories</span>
              <ChevronDown className={`w-4 h-4 text-[#7a6b5a] group-hover:text-[#c9983a] transition-all ${isRepoDropdownOpen ? 'rotate-180' : ''}`} />
            </button>
            
            {/* Dropdown Menu */}
            {isRepoDropdownOpen && (
              <>
                {/* Backdrop overlay to close dropdown when clicking outside */}
                <div 
                  className="fixed inset-0 z-40" 
                  onClick={() => setIsRepoDropdownOpen(false)}
                />
                
                {/* Dropdown content */}
                <div className="absolute top-full left-0 mt-2 w-[380px] bg-[#d4c5b0] rounded-[20px] border-2 border-white/40 shadow-[0_12px_48px_rgba(0,0,0,0.25)] z-50 overflow-hidden">
                  {/* Header */}
                  <div className="px-6 py-5 border-b-2 border-white/30 bg-gradient-to-b from-white/10 to-transparent">
                    <h3 className="text-[17px] font-bold text-[#2d2820]">Select repositories</h3>
                  </div>

                  {/* Repository List */}
                  <div className="py-3 max-h-[420px] overflow-y-auto">
                    {repositories.map((repo) => {
                      const isExpanded = expandedRepos.includes(repo.id);
                      
                      return (
                        <div key={repo.id}>
                          {/* Organization/Project */}
                          <button 
                            className="w-full px-6 py-3.5 flex items-center justify-between hover:bg-[#c9b8a0] transition-all group/repo"
                            onClick={() => repo.repos.length > 0 && toggleRepoExpansion(repo.id)}
                          >
                            <div className="flex items-center gap-3 flex-1">
                              <span className="text-[15px] font-bold text-[#2d2820] group-hover/repo:text-[#c9983a] transition-colors">
                                {repo.org}
                              </span>
                              {repo.label && (
                                <span className="text-[12px] text-[#8a7b6a] italic font-medium">
                                  {repo.label}
                                </span>
                              )}
                            </div>
                            {repo.repos.length > 0 && (
                              <ChevronRight 
                                className={`w-4 h-4 text-[#7a6b5a] group-hover/repo:text-[#c9983a] transition-all ${isExpanded ? 'rotate-90' : ''}`} 
                              />
                            )}
                          </button>

                          {/* Sub-repositories (if expanded) */}
                          {repo.repos.length > 0 && isExpanded && (
                            <div className="py-2 space-y-1 bg-[#c9b8a0]/30">
                              {repo.repos.map((subRepo, idx) => (
                                <label
                                  key={idx}
                                  className="flex items-center gap-3 px-6 py-2.5 hover:bg-[#c9b8a0] rounded-[10px] mx-4 cursor-pointer group/subrepo transition-all"
                                >
                                  <input
                                    type="checkbox"
                                    className="w-[18px] h-[18px] rounded-[4px] border-2 border-[#7a6b5a]/50 bg-[#e8dfd0] checked:bg-[#c9983a] checked:border-[#c9983a] focus:ring-2 focus:ring-[#c9983a]/40 transition-all cursor-pointer appearance-none checked:after:content-['✓'] checked:after:text-white checked:after:text-[12px] checked:after:flex checked:after:items-center checked:after:justify-center checked:after:font-bold"
                                    style={{
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'center'
                                    }}
                                  />
                                  <span className="text-[14px] font-semibold text-[#2d2820] group-hover/subrepo:text-[#c9983a] transition-colors">
                                    {subRepo}
                                  </span>
                                </label>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Footer: Add Repository */}
                  <div className="px-6 py-5 border-t-2 border-white/30 bg-gradient-to-t from-white/10 to-transparent">
                    <button className="w-full flex items-center justify-between px-5 py-3.5 rounded-[14px] bg-white/40 border-2 border-white/50 hover:bg-white/60 hover:border-[#c9983a]/40 hover:shadow-[0_6px_20px_rgba(201,152,58,0.3)] transition-all group/add">
                      <div className="flex items-center gap-3">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#c9983a]/30 to-[#d4af37]/20 flex items-center justify-center border border-[#c9983a]/40">
                          <Plus className="w-4 h-4 text-[#c9983a] group-hover/add:text-[#b8872e] transition-colors" strokeWidth={2.5} />
                        </div>
                        <span className="text-[14px] font-bold text-[#2d2820] group-hover/add:text-[#c9983a] transition-colors">
                          Add a repository
                        </span>
                      </div>
                      <SettingsIcon className="w-4 h-4 text-[#7a6b5a] group-hover/add:text-[#c9983a] transition-colors" />
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Tab Navigation */}
          <div className="flex items-center gap-2 flex-1">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-3 rounded-[14px] text-[14px] font-semibold transition-all ${
                  activeTab === tab
                    ? 'bg-gradient-to-br from-[#c9983a]/30 via-[#d4af37]/25 to-[#c9983a]/20 border-2 border-[#c9983a]/50 text-[#2d2820] shadow-[0_4px_16px_rgba(201,152,58,0.25)]'
                    : 'text-[#7a6b5a] hover:text-[#2d2820] hover:bg-white/[0.1]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === 'Dashboard' && <DashboardTab />}
      
      {activeTab === 'Issues' && <IssuesTab onNavigate={onNavigate} />}
      
      {activeTab === 'Pull Requests' && <PullRequestsTab />}
    </div>
  );
}