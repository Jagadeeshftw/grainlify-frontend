import { ToggleSwitch } from '../shared/ToggleSwitch';

interface NotificationRowProps {
  title: string;
  description: string;
  emailEnabled: boolean;
  weeklyEnabled: boolean;
  onEmailChange: (value: boolean) => void;
  onWeeklyChange: (value: boolean) => void;
  showBorder?: boolean;
}

export function NotificationRow({
  title,
  description,
  emailEnabled,
  weeklyEnabled,
  onEmailChange,
  onWeeklyChange,
  showBorder = true,
}: NotificationRowProps) {
  return (
    <div className={`grid grid-cols-[1fr_200px_220px] gap-4 items-center py-5 ${showBorder ? 'border-b border-white/10' : ''}`}>
      <div>
        <div className="text-[15px] font-semibold text-[#2d2820] mb-1">{title}</div>
        <div className="text-[13px] text-[#7a6b5a]">{description}</div>
      </div>
      <div className="flex justify-center">
        <ToggleSwitch enabled={emailEnabled} onChange={onEmailChange} />
      </div>
      <div className="flex justify-center">
        <ToggleSwitch enabled={weeklyEnabled} onChange={onWeeklyChange} />
      </div>
    </div>
  );
}
