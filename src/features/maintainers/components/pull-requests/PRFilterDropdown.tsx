import { ChevronDown } from 'lucide-react';
import { PRFilterType } from '../../types';

interface PRFilterDropdownProps {
  value: PRFilterType;
  onChange: (value: PRFilterType) => void;
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
}

const filterOptions: PRFilterType[] = ['All states', 'Open', 'Merged', 'Closed', 'Draft'];

export function PRFilterDropdown({ value, onChange, isOpen, onToggle, onClose }: PRFilterDropdownProps) {
  const handleSelect = (option: PRFilterType) => {
    onChange(option);
    onClose();
  };

  return (
    <div className="relative">
      <button 
        className="flex items-center gap-2 px-5 py-3 rounded-[14px] backdrop-blur-[25px] bg-white/[0.15] border border-white/25 hover:bg-white/[0.2] hover:border-[#c9983a]/30 transition-all"
        onClick={onToggle}
      >
        <span className="text-[14px] font-semibold text-[#2d2820]">{value}</span>
        <ChevronDown className={`w-4 h-4 text-[#7a6b5a] transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      
      {/* Dropdown Menu */}
      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-40" 
            onClick={onClose}
          />
          
          <div className="absolute top-full right-0 mt-2 w-48 bg-[#d4c5b0] rounded-[16px] border-2 border-white/40 shadow-[0_12px_48px_rgba(0,0,0,0.25)] z-50 overflow-hidden">
            <div className="py-2">
              {filterOptions.map((state) => (
                <button
                  key={state}
                  className="w-full px-5 py-2.5 text-left text-[13px] font-semibold text-[#2d2820] hover:bg-[#c9983a]/20 transition-colors"
                  onClick={() => handleSelect(state)}
                >
                  {state}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
