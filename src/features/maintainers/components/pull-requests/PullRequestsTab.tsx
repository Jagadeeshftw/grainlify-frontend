import { useState } from 'react';
import { Search } from 'lucide-react';
import { PRFilterType } from '../../types';
import { pullRequestsData } from '../../data/pullRequestsData';
import { PRRow } from './PRRow';
import { PRFilterDropdown } from './PRFilterDropdown';

export function PullRequestsTab() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<PRFilterType>('All states');
  const [isFilterDropdownOpen, setIsFilterDropdownOpen] = useState(false);

  // Filter PRs based on search and filter
  const filteredPRs = pullRequestsData.filter(pr => {
    // Search filter
    const matchesSearch = searchQuery === '' || 
      pr.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      pr.author.name.toLowerCase().includes(searchQuery.toLowerCase());

    // Status filter
    const matchesStatus = filter === 'All states' || 
      pr.status.toLowerCase() === filter.toLowerCase();

    return matchesSearch && matchesStatus;
  });

  const handleClearFilters = () => {
    setSearchQuery('');
    setFilter('All states');
  };

  return (
    <div className="backdrop-blur-[40px] bg-white/[0.12] rounded-[24px] border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.08)] p-8">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-[28px] font-bold text-[#2d2820] mb-2">Pull Requests</h2>
        <p className="text-[14px] text-[#7a6b5a]">Review and manage pull requests with quality indicators and contributor insights.</p>
      </div>

      {/* Search and Filters */}
      <div className="flex items-center gap-3 mb-6">
        {/* Search Bar */}
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7a6b5a]" />
          <input
            type="text"
            placeholder="Search pull request by title or author name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3 rounded-[14px] backdrop-blur-[25px] bg-white/[0.15] border border-white/25 text-[14px] text-[#2d2820] placeholder:text-[#9a8b7a] focus:outline-none focus:bg-white/[0.2] focus:border-[#c9983a]/40 transition-all"
          />
        </div>

        {/* Filter Dropdown */}
        <PRFilterDropdown
          value={filter}
          onChange={setFilter}
          isOpen={isFilterDropdownOpen}
          onToggle={() => setIsFilterDropdownOpen(!isFilterDropdownOpen)}
          onClose={() => setIsFilterDropdownOpen(false)}
        />

        {/* Clear Filters Button */}
        <button 
          className="px-5 py-3 rounded-[14px] backdrop-blur-[25px] bg-white/[0.15] border border-white/25 hover:bg-white/[0.2] hover:border-[#c9983a]/30 transition-all"
          onClick={handleClearFilters}
        >
          <span className="text-[14px] font-semibold text-[#7a6b5a]">Clear filters</span>
        </button>
      </div>

      {/* Pull Requests Table */}
      <div className="space-y-4">
        {/* Table Header */}
        <div className="grid grid-cols-[2fr_1.5fr_1fr_0.5fr] gap-6 px-6 py-3 border-b-2 border-white/20">
          <div className="text-[12px] font-bold text-[#7a6b5a] uppercase tracking-wide">Pull Request</div>
          <div className="text-[12px] font-bold text-[#7a6b5a] uppercase tracking-wide">Author</div>
          <div className="text-[12px] font-bold text-[#7a6b5a] uppercase tracking-wide">Repository</div>
          <div className="text-[12px] font-bold text-[#7a6b5a] uppercase tracking-wide">Indicators</div>
        </div>

        {/* Pull Request Rows */}
        {filteredPRs.length > 0 ? (
          filteredPRs.map((pr) => (
            <PRRow key={pr.id} pr={pr} />
          ))
        ) : (
          <div className="text-center py-12">
            <p className="text-[14px] text-[#7a6b5a]">No pull requests found</p>
          </div>
        )}
      </div>
    </div>
  );
}
