import { ReactNode } from 'react';

interface NotificationSectionProps {
  title: string;
  children: ReactNode;
}

export function NotificationSection({ title, children }: NotificationSectionProps) {
  return (
    <div className="backdrop-blur-[40px] bg-white/[0.12] rounded-[24px] border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.08)] p-8">
      <h3 className="text-[20px] font-bold text-[#2d2820] mb-6">{title}</h3>
      {children}
    </div>
  );
}
