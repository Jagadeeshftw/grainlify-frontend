import { useState } from 'react';
import { SettingsTabType } from '../types';
import { ProfileTab } from '../components/profile/ProfileTab';
import { NotificationsTab } from '../components/notifications/NotificationsTab';
import { PayoutTab } from '../components/payout/PayoutTab';
import { BillingTab } from '../components/billing/BillingTab';
import { TermsTab } from '../components/terms/TermsTab';

export function SettingsPage() {
  const [activeTab, setActiveTab] = useState<SettingsTabType>('profile');

  const tabs: { id: SettingsTabType; label: string }[] = [
    { id: 'profile', label: 'Profile' },
    { id: 'notifications', label: 'Notifications' },
    { id: 'payout', label: 'Payout Preferences' },
    { id: 'billing', label: 'Billing Profiles' },
    { id: 'terms', label: 'Terms and Conditions' },
  ];

  return (
    <div className="space-y-6">
      {/* Tab Navigation */}
      <div className="backdrop-blur-[40px] bg-white/[0.12] rounded-[24px] border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.08)]">
        <div className="flex items-center gap-2 p-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 rounded-[16px] text-[14px] font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-[#a2792c] text-white shadow-[0_4px_16px_rgba(162,121,44,0.25)]'
                  : 'text-[#6b5d4d] hover:bg-white/[0.1]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === 'profile' && <ProfileTab />}
      {activeTab === 'notifications' && <NotificationsTab />}
      {activeTab === 'payout' && <PayoutTab />}
      {activeTab === 'billing' && <BillingTab />}
      {activeTab === 'terms' && <TermsTab />}
    </div>
  );
}
