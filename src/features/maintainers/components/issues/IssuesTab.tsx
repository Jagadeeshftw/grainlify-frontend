import { useState } from 'react';
import { X, ExternalLink, User, ChevronDown, Plus } from 'lucide-react';
import { Issue } from '../../types';
import { issuesData } from '../../data/issuesData';
import { IssueListSidebar } from './IssueListSidebar';
import { EmptyIssueState } from './EmptyIssueState';
import { ApplicationCard } from './ApplicationCard';

interface IssuesTabProps {
  onNavigate: (page: string) => void;
}

export function IssuesTab({ onNavigate }: IssuesTabProps) {
  const [issueFilter, setIssueFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isFilterDropdownOpen, setIsFilterDropdownOpen] = useState(false);
  const [selectedIssue, setSelectedIssue] = useState<Issue | null>(null);
  const [issueDetailTab, setIssueDetailTab] = useState<'Applications' | 'Discussions'>('Applications');
  const [appliedFilterCount] = useState(0);

  const handleProfileClick = () => {
    setSelectedIssue(null);
    onNavigate('profile');
  };

  return (
    <div className="flex gap-6 h-[calc(100vh-220px)]">
      {/* Left Sidebar */}
      <IssueListSidebar
        issues={issuesData}
        issueFilter={issueFilter}
        setIssueFilter={setIssueFilter}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        isFilterDropdownOpen={isFilterDropdownOpen}
        setIsFilterDropdownOpen={setIsFilterDropdownOpen}
        appliedFilterCount={appliedFilterCount}
        onFilterClick={() => {/* Filter modal - simplified for now */}}
        onIssueSelect={setSelectedIssue}
      />

      {/* Right Content Area - Issue Detail or Placeholder */}
      <div className="flex-1 backdrop-blur-[40px] bg-white/[0.12] rounded-[24px] border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.08)] relative overflow-hidden">
        {!selectedIssue ? (
          <EmptyIssueState issueCount={issuesData.length} />
        ) : (
          /* Issue Detail Panel */
          <div className="h-full flex flex-col">
            {/* Header with close button */}
            <div className="px-8 py-6 border-b border-white/20 flex items-start justify-between bg-gradient-to-b from-white/5 to-transparent">
              <div className="flex-1 pr-4">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-[16px] font-bold text-[#c9983a]">#{selectedIssue.id}</span>
                  <h2 className="text-[20px] font-bold text-[#2d2820]">{selectedIssue.title}</h2>
                </div>
                
                {/* Issue metadata */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#c9983a] to-[#d4af37] flex items-center justify-center">
                      <User className="w-3.5 h-3.5 text-white" />
                    </div>
                    <span className="text-[13px] font-semibold text-[#2d2820]">{selectedIssue.user}</span>
                  </div>
                  <span className="text-[13px] text-[#7a6b5a]">opened {selectedIssue.timeAgo}</span>
                  <button className="flex items-center gap-1.5 text-[13px] font-semibold text-[#c9983a] hover:text-[#d4af37] transition-colors">
                    View on GitHub
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {selectedIssue.tags?.map((tag: string) => (
                    <span key={tag} className="px-3 py-1.5 rounded-[8px] bg-white/20 border border-white/30 text-[12px] font-semibold text-[#2d2820]">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              
              <button
                onClick={() => setSelectedIssue(null)}
                className="w-9 h-9 rounded-[10px] bg-white/30 hover:bg-white/50 border border-white/40 hover:border-[#c9983a]/40 flex items-center justify-center transition-all group flex-shrink-0"
              >
                <X className="w-4 h-4 text-[#7a6b5a] group-hover:text-[#c9983a] transition-colors" />
              </button>
            </div>

            {/* Tabs */}
            <div className="px-8 py-4 border-b border-white/20 bg-white/5">
              <div className="flex gap-6">
                <button
                  onClick={() => setIssueDetailTab('Applications')}
                  className={`pb-2 text-[14px] font-bold border-b-2 transition-all ${
                    issueDetailTab === 'Applications'
                      ? 'border-[#c9983a] text-[#c9983a]'
                      : 'border-transparent text-[#7a6b5a] hover:text-[#c9983a]'
                  }`}
                >
                  Applications {selectedIssue.applicants > 0 && `(${selectedIssue.applicants})`}
                </button>
                <button
                  onClick={() => setIssueDetailTab('Discussions')}
                  className={`pb-2 text-[14px] font-bold border-b-2 transition-all ${
                    issueDetailTab === 'Discussions'
                      ? 'border-[#c9983a] text-[#c9983a]'
                      : 'border-transparent text-[#7a6b5a] hover:text-[#c9983a]'
                  }`}
                >
                  Discussions
                </button>
              </div>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto px-8 py-6">
              {issueDetailTab === 'Applications' && (
                <>
                  {/* No Applications State */}
                  {selectedIssue.applicationStatus === 'none' && (
                    <div className="text-center py-16">
                      <div className="relative mx-auto mb-6 w-20 h-20">
                        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#c9983a]/20 to-[#d4af37]/10 blur-xl" />
                        <div className="relative w-full h-full rounded-full bg-gradient-to-br from-[#c9983a]/15 to-[#d4af37]/10 border-2 border-[#c9983a]/30 flex items-center justify-center backdrop-blur-[20px]">
                          <div className="relative">
                            <User className="w-8 h-8 text-[#c9983a]/60" strokeWidth={1.5} />
                            <Plus className="w-4 h-4 text-[#c9983a] absolute -top-1 -right-1" strokeWidth={3} />
                          </div>
                        </div>
                      </div>
                      <h3 className="text-[18px] font-bold text-[#2d2820] mb-2">No applications yet</h3>
                      <p className="text-[14px] text-[#7a6b5a] max-w-sm mx-auto leading-relaxed">
                        This issue is open and waiting for contributors to apply.
                        Applications will appear here once submitted.
                      </p>
                    </div>
                  )}

                  {/* Assigned State */}
                  {selectedIssue.applicationStatus === 'assigned' && selectedIssue.applicant && (
                    <div className="space-y-6">
                      <div>
                        <button className="w-full flex items-center justify-between mb-4 group">
                          <h3 className="text-[15px] font-bold text-[#2d2820]">Assigned (1)</h3>
                          <ChevronDown className="w-4 h-4 text-[#7a6b5a]" />
                        </button>

                        <ApplicationCard
                          applicant={selectedIssue.applicant}
                          status="assigned"
                          onProfileClick={handleProfileClick}
                        />
                      </div>
                    </div>
                  )}

                  {/* Pending Application State */}
                  {selectedIssue.applicationStatus === 'pending' && selectedIssue.applicant && (
                    <div className="space-y-6">
                      <div>
                        <button className="w-full flex items-center justify-between mb-4 group">
                          <h3 className="text-[15px] font-bold text-[#2d2820]">Top applicants (1)</h3>
                          <ChevronDown className="w-4 h-4 text-[#7a6b5a]" />
                        </button>

                        <ApplicationCard
                          applicant={selectedIssue.applicant}
                          status="pending"
                          onProfileClick={handleProfileClick}
                        />
                      </div>
                    </div>
                  )}
                </>
              )}

              {issueDetailTab === 'Discussions' && (
                <div className="space-y-4">
                  {selectedIssue.discussions?.map((discussion) => (
                    <div
                      key={discussion.id}
                      className="backdrop-blur-[25px] bg-white/[0.15] rounded-[16px] border border-white/25 p-5"
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#c9983a]/30 to-[#d4af37]/20 border border-[#c9983a]/40 flex items-center justify-center">
                          <span className="text-[11px] font-bold text-[#c9983a]">
                            {discussion.user.substring(0, 2).toUpperCase()}
                          </span>
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-[14px] font-bold text-[#2d2820]">{discussion.user}</span>
                            {discussion.isAuthor && (
                              <span className="px-2 py-0.5 rounded-[4px] bg-[#c9983a]/20 border border-[#c9983a]/30 text-[10px] font-bold text-[#c9983a]">
                                AUTHOR
                              </span>
                            )}
                          </div>
                          <span className="text-[12px] text-[#7a6b5a]">{discussion.timeAgo}</span>
                        </div>
                      </div>
                      
                      {discussion.appliedForContribution && (
                        <div className="mb-3 px-3 py-2 rounded-[8px] bg-[#c9983a]/10 border border-[#c9983a]/20">
                          <span className="text-[12px] font-semibold text-[#c9983a]">
                            Applied for this contribution
                          </span>
                        </div>
                      )}

                      <div className="text-[14px] text-[#2d2820] leading-relaxed whitespace-pre-wrap">
                        {discussion.content}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
