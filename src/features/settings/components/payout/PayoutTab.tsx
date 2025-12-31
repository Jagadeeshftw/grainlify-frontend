import { useState, useEffect } from 'react';
import { Info } from 'lucide-react';
import { payoutProjectsData } from '../../data/payoutProjectsData';
import { SkeletonLoader } from '../shared/SkeletonLoader';

export function PayoutTab() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="space-y-6">
      <div className="backdrop-blur-[40px] bg-white/[0.12] rounded-[24px] border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.08)] p-8">
        <h2 className="text-[28px] font-bold text-[#2d2820] mb-2">Payout preferences</h2>
        <p className="text-[14px] text-[#7a6b5a] mb-8">
          Connect your billing profile to the projects you contribute to for receiving rewards.
        </p>

        {isLoading ? (
          // Loading State
          <div className="space-y-4">
            <SkeletonLoader className="h-[300px] w-full" />
          </div>
        ) : (
          <>
            {/* Project List */}
            <div className="space-y-4 mb-6">
              {/* Header Row */}
              <div className="grid grid-cols-2 gap-4 pb-3 border-b border-white/10">
                <div className="text-[13px] font-semibold text-[#2d2820]">Project</div>
                <div className="text-[13px] font-semibold text-[#2d2820]">Billing profile</div>
              </div>

              {/* Project Rows */}
              {payoutProjectsData.map((project) => (
                <div key={project.id} className="grid grid-cols-2 gap-4 items-center py-4 border-b border-white/5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#c9983a]/20 to-[#a67c2e]/20 flex items-center justify-center border border-[#c9983a]/30">
                      <span className="text-[14px] font-bold text-[#2d2820]">{project.initial}</span>
                    </div>
                    <span className="text-[15px] text-[#2d2820] font-medium">{project.name}</span>
                  </div>
                  <div className="flex items-center">
                    <select className="w-full max-w-[300px] px-4 py-2.5 rounded-[12px] backdrop-blur-[30px] bg-white/[0.15] border border-white/25 text-[#2d2820] text-[14px] focus:outline-none focus:bg-white/[0.2] focus:border-[#c9983a]/30 transition-all">
                      <option value="">Select billing profile</option>
                      <option value="default">Default Profile</option>
                      <option value="personal">Personal Profile</option>
                      <option value="business">Business Profile</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>

            {/* Info Message */}
            <div className="flex items-start gap-2 p-4 rounded-[14px] backdrop-blur-[30px] bg-white/[0.08] border border-white/15">
              <Info className="w-5 h-5 text-[#7a6b5a] flex-shrink-0 mt-0.5" />
              <p className="text-[13px] text-[#7a6b5a]">
                Only projects for which you have already received rewards will appear here.
              </p>
            </div>
          </>
        )}
      </div>

      {/* Save Button */}
      {!isLoading && (
        <div className="flex justify-end">
          <button className="px-8 py-3 rounded-[16px] bg-gradient-to-br from-[#c9983a] to-[#a67c2e] text-white font-semibold text-[15px] shadow-[0_6px_24px_rgba(162,121,44,0.4)] hover:shadow-[0_8px_28px_rgba(162,121,44,0.5)] transition-all border border-white/10">
            Save
          </button>
        </div>
      )}
    </div>
  );
}
