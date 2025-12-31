import { Github, User, Upload, Link as LinkIcon } from 'lucide-react';

export function ProfileTab() {
  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <div className="backdrop-blur-[40px] bg-white/[0.12] rounded-[24px] border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.08)] p-8">
        <h2 className="text-[28px] font-bold text-[#2d2820] mb-2">Profile</h2>
        <p className="text-[14px] text-[#7a6b5a]">You can edit all your information here.</p>
      </div>

      {/* GitHub Account Section */}
      <div className="backdrop-blur-[40px] bg-white/[0.12] rounded-[24px] border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.08)] p-8">
        <h3 className="text-[20px] font-bold text-[#2d2820] mb-2">GitHub account</h3>
        <p className="text-[14px] text-[#7a6b5a] mb-6">
          To change your username or email, edit your account on Github, then resync your account.
        </p>

        <div className="flex items-center justify-between p-4 rounded-[16px] backdrop-blur-[30px] bg-white/[0.15] border border-white/25">
          <span className="text-[15px] text-[#2d2820] font-medium">undefined / undefined</span>
          <div className="flex items-center gap-3">
            <button className="px-5 py-2.5 rounded-[12px] backdrop-blur-[30px] bg-white/[0.2] border border-white/30 text-[#2d2820] font-medium text-[14px] hover:bg-white/[0.25] transition-all flex items-center gap-2">
              <Github className="w-4 h-4" />
              Resync
            </button>
            <button className="px-5 py-2.5 rounded-[12px] bg-gradient-to-br from-[#c9983a] to-[#a67c2e] text-white font-medium text-[14px] shadow-[0_4px_16px_rgba(162,121,44,0.3)] hover:shadow-[0_6px_20px_rgba(162,121,44,0.4)] transition-all border border-white/10">
              Edit
            </button>
          </div>
        </div>
      </div>

      {/* Profile Picture */}
      <div className="backdrop-blur-[40px] bg-white/[0.12] rounded-[24px] border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.08)] p-8">
        <h3 className="text-[16px] font-bold text-[#2d2820] mb-1">Profile Picture</h3>
        <p className="text-[13px] text-[#7a6b5a] mb-5">SVG, PNG, JPG or GIF</p>

        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#c9983a] to-[#a67c2e] flex items-center justify-center shadow-md border border-white/15">
            <User className="w-8 h-8 text-white" />
          </div>
          <button className="px-5 py-2.5 rounded-[12px] backdrop-blur-[30px] bg-white/[0.15] border border-white/25 text-[#2d2820] font-medium text-[14px] hover:bg-white/[0.2] transition-all flex items-center gap-2">
            <Upload className="w-4 h-4" />
            Update
          </button>
        </div>
      </div>

      {/* Personal Information */}
      <div className="backdrop-blur-[40px] bg-white/[0.12] rounded-[24px] border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.08)] p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* First Name */}
          <div>
            <label className="block text-[14px] font-semibold text-[#2d2820] mb-2">First Name</label>
            <input
              type="text"
              placeholder="Enter your first name"
              className="w-full px-4 py-3 rounded-[14px] backdrop-blur-[30px] bg-white/[0.15] border border-white/25 text-[#2d2820] placeholder-[#7a6b5a] focus:outline-none focus:bg-white/[0.2] focus:border-[#c9983a]/30 transition-all text-[14px]"
            />
          </div>

          {/* Last Name */}
          <div>
            <label className="block text-[14px] font-semibold text-[#2d2820] mb-2">Last Name</label>
            <input
              type="text"
              placeholder="Enter your last name"
              className="w-full px-4 py-3 rounded-[14px] backdrop-blur-[30px] bg-white/[0.15] border border-white/25 text-[#2d2820] placeholder-[#7a6b5a] focus:outline-none focus:bg-white/[0.2] focus:border-[#c9983a]/30 transition-all text-[14px]"
            />
          </div>

          {/* Location */}
          <div>
            <label className="block text-[14px] font-semibold text-[#2d2820] mb-2">Location</label>
            <input
              type="text"
              placeholder="Enter your location"
              className="w-full px-4 py-3 rounded-[14px] backdrop-blur-[30px] bg-white/[0.15] border border-white/25 text-[#2d2820] placeholder-[#7a6b5a] focus:outline-none focus:bg-white/[0.2] focus:border-[#c9983a]/30 transition-all text-[14px]"
            />
          </div>

          {/* Website */}
          <div>
            <label className="block text-[14px] font-semibold text-[#2d2820] mb-2">Website</label>
            <input
              type="text"
              placeholder="Enter your website"
              className="w-full px-4 py-3 rounded-[14px] backdrop-blur-[30px] bg-white/[0.15] border border-white/25 text-[#2d2820] placeholder-[#7a6b5a] focus:outline-none focus:bg-white/[0.2] focus:border-[#c9983a]/30 transition-all text-[14px]"
            />
          </div>
        </div>

        {/* Bio */}
        <div className="mt-6">
          <label className="block text-[14px] font-semibold text-[#2d2820] mb-2">Bio</label>
          <textarea
            placeholder="Enter your bio"
            rows={4}
            className="w-full px-4 py-3 rounded-[14px] backdrop-blur-[30px] bg-white/[0.15] border border-white/25 text-[#2d2820] placeholder-[#7a6b5a] focus:outline-none focus:bg-white/[0.2] focus:border-[#c9983a]/30 transition-all text-[14px] resize-none"
          />
        </div>
      </div>

      {/* Contact Information */}
      <div className="backdrop-blur-[40px] bg-white/[0.12] rounded-[24px] border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.08)] p-8">
        <h3 className="text-[20px] font-bold text-[#2d2820] mb-2">Contact Information</h3>
        <p className="text-[14px] text-[#7a6b5a] mb-6">
          Please enter only your social networks handle (no links, no @ needed).
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Telegram */}
          <div>
            <label className="block text-[14px] font-semibold text-[#2d2820] mb-2">Telegram</label>
            <div className="relative">
              <input
                type="text"
                placeholder="Enter your telegram handle"
                className="w-full px-4 py-3 pr-10 rounded-[14px] backdrop-blur-[30px] bg-white/[0.15] border border-white/25 text-[#2d2820] placeholder-[#7a6b5a] focus:outline-none focus:bg-white/[0.2] focus:border-[#c9983a]/30 transition-all text-[14px]"
              />
              <LinkIcon className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7a6b5a]" />
            </div>
          </div>

          {/* LinkedIn */}
          <div>
            <label className="block text-[14px] font-semibold text-[#2d2820] mb-2">LinkedIn</label>
            <div className="relative">
              <input
                type="text"
                placeholder="Enter your linkedin handle"
                className="w-full px-4 py-3 pr-10 rounded-[14px] backdrop-blur-[30px] bg-white/[0.15] border border-white/25 text-[#2d2820] placeholder-[#7a6b5a] focus:outline-none focus:bg-white/[0.2] focus:border-[#c9983a]/30 transition-all text-[14px]"
              />
              <LinkIcon className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7a6b5a]" />
            </div>
          </div>

          {/* WhatsApp */}
          <div>
            <label className="block text-[14px] font-semibold text-[#2d2820] mb-2">WhatsApp</label>
            <div className="relative">
              <input
                type="text"
                placeholder="Enter your whatsApp handle"
                className="w-full px-4 py-3 pr-10 rounded-[14px] backdrop-blur-[30px] bg-white/[0.15] border border-white/25 text-[#2d2820] placeholder-[#7a6b5a] focus:outline-none focus:bg-white/[0.2] focus:border-[#c9983a]/30 transition-all text-[14px]"
              />
              <LinkIcon className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7a6b5a]" />
            </div>
          </div>

          {/* Twitter */}
          <div>
            <label className="block text-[14px] font-semibold text-[#2d2820] mb-2">Twitter</label>
            <div className="relative">
              <input
                type="text"
                placeholder="Enter your twitter handle"
                className="w-full px-4 py-3 pr-10 rounded-[14px] backdrop-blur-[30px] bg-white/[0.15] border border-white/25 text-[#2d2820] placeholder-[#7a6b5a] focus:outline-none focus:bg-white/[0.2] focus:border-[#c9983a]/30 transition-all text-[14px]"
              />
              <LinkIcon className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7a6b5a]" />
            </div>
          </div>

          {/* Discord - Full Width */}
          <div className="md:col-span-2">
            <label className="block text-[14px] font-semibold text-[#2d2820] mb-2">Discord</label>
            <div className="relative">
              <input
                type="text"
                placeholder="Enter your discord handle"
                className="w-full px-4 py-3 pr-10 rounded-[14px] backdrop-blur-[30px] bg-white/[0.15] border border-white/25 text-[#2d2820] placeholder-[#7a6b5a] focus:outline-none focus:bg-white/[0.2] focus:border-[#c9983a]/30 transition-all text-[14px]"
              />
              <LinkIcon className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7a6b5a]" />
            </div>
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <button className="px-8 py-3 rounded-[16px] bg-gradient-to-br from-[#c9983a] to-[#a67c2e] text-white font-semibold text-[15px] shadow-[0_6px_24px_rgba(162,121,44,0.4)] hover:shadow-[0_8px_28px_rgba(162,121,44,0.5)] transition-all border border-white/10">
          Save
        </button>
      </div>
    </div>
  );
}
