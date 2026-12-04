import React from 'react';
import { Wifi } from 'lucide-react';

interface IPhoneFrameProps {
  variant?: 'full' | 'half';
  compact?: boolean;
  className?: string;
  screenClassName?: string;
  children: React.ReactNode;
}

/**
 * Shared iPhone Pro hardware shell (machined titanium side buttons, obsidian
 * glass bezel, Dynamic Island, and iOS status bar) used across hero & showcase stages.
 */
export const IPhoneFrame: React.FC<IPhoneFrameProps> = ({
  variant = 'full',
  compact = false,
  className = '',
  screenClassName = '',
  children,
}) => {
  const isHalf = variant === 'half';

  const sideButtons =
    isHalf || compact
      ? [
          { side: 'left', top: 'top-[86px]', height: 'h-6' },
          { side: 'left', top: 'top-[122px]', height: 'h-10' },
          { side: 'left', top: 'top-[174px]', height: 'h-10' },
          { side: 'right', top: 'top-[136px]', height: 'h-14' },
        ]
      : [
          { side: 'left', top: 'top-[112px]', height: 'h-7' },
          { side: 'left', top: 'top-[154px]', height: 'h-12' },
          { side: 'left', top: 'top-[214px]', height: 'h-12' },
          { side: 'right', top: 'top-[172px]', height: 'h-16' },
        ];

  const outerFrameClass = isHalf
    ? 'w-[320px] sm:w-[364px] rounded-t-[52px] rounded-b-[40px] bg-gradient-to-b from-[#47598F] via-[#1B254A] to-[#0B1026] p-[4px] shadow-[0_36px_90px_-16px_rgba(9,15,46,0.44),0_0_45px_-18px_rgba(56,189,248,0.22)]'
    : compact
      ? 'w-[276px] sm:w-[298px] rounded-[46px] bg-gradient-to-b from-[#47598F] via-[#1B254A] to-[#0B1026] p-[3.5px] shadow-[0_34px_80px_-18px_rgba(9,15,46,0.48),0_0_48px_-18px_rgba(0,102,255,0.28)]'
      : 'w-[312px] sm:w-[356px] rounded-[54px] bg-gradient-to-b from-[#47598F] via-[#1B254A] to-[#0B1026] p-[4px] shadow-[0_44px_120px_-14px_rgba(0,0,0,0.92),0_0_65px_-18px_rgba(56,189,248,0.28)]';

  const bezelClass = isHalf
    ? 'rounded-t-[48px] rounded-b-[36px] bg-[#040610] p-[9px]'
    : compact
      ? 'rounded-[42px] bg-[#040610] p-[8px]'
      : 'rounded-[50px] bg-[#040610] p-[10px]';

  const screenClass = isHalf
    ? 'relative rounded-t-[40px] rounded-b-[28px] bg-gradient-to-b from-[#F8FAFF] via-[#FFFFFF] to-[#F3F6FF] text-[#090F2E] overflow-hidden flex flex-col'
    : compact
      ? 'relative rounded-[34px] bg-gradient-to-b from-[#F8FAFF] via-[#FFFFFF] to-[#F3F6FF] text-[#090F2E] overflow-hidden flex flex-col min-h-[420px]'
      : 'relative rounded-[41px] bg-gradient-to-b from-[#F8FAFF] via-[#FFFFFF] to-[#F3F6FF] text-[#090F2E] overflow-hidden flex flex-col min-h-[586px] sm:min-h-[636px]';

  return (
    <div className={`relative shrink-0 ${className}`}>
      {/* Machined Titanium Side Hardware Buttons */}
      {sideButtons.map((btn, idx) => (
        <div
          key={`${btn.side}-${idx}`}
          aria-hidden="true"
          className={`absolute ${
            btn.side === 'left'
              ? '-left-[3px] rounded-l-sm'
              : '-right-[3px] rounded-r-sm'
          } ${btn.top} w-[3px] ${btn.height} bg-gradient-to-b from-[#64748B] to-[#334155]`}
        />
      ))}

      {/* Outer Brushed Titanium-Sapphire Frame */}
      <div className={outerFrameClass}>
        {/* Deep Obsidian Inner Glass Bezel */}
        <div className={bezelClass}>
          {/* Crisp High-DPI iOS Screen */}
          <div className={`${screenClass} ${screenClassName}`}>
            {/* Authentic iOS Status Bar + Dynamic Island */}
            <div className="relative px-6 pt-3 pb-2 flex items-center justify-between text-[11px] font-bold text-[#090F2E] bg-white/90">
              <span className="font-mono-nums tracking-tight">9:41</span>

              {/* Dynamic Island Pill */}
              <div
                aria-hidden="true"
                className="absolute left-1/2 -translate-x-1/2 top-2.5 w-[94px] h-[25px] rounded-full bg-[#050712] flex items-center justify-end pr-2.5 shadow-inner"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-[#0F1B44] border border-[#2B428A]/60" />
              </div>

              {/* Signal, Wi-Fi & Battery */}
              <div className="flex items-center gap-1.5 text-[#090F2E]">
                <div className="flex items-end gap-[1.5px] h-2.5">
                  <span className="w-[2.5px] h-1 rounded-[1px] bg-[#090F2E]" />
                  <span className="w-[2.5px] h-1.5 rounded-[1px] bg-[#090F2E]" />
                  <span className="w-[2.5px] h-2 rounded-[1px] bg-[#090F2E]" />
                  <span className="w-[2.5px] h-2.5 rounded-[1px] bg-[#090F2E]" />
                </div>
                <Wifi className="w-3 h-3 stroke-[2.6]" />
                <div className="w-[20px] h-[10px] rounded-[3px] border border-[#090F2E]/70 p-[1.5px] flex items-center">
                  <div className="w-full h-full rounded-[1.5px] bg-[#090F2E]" />
                </div>
              </div>
            </div>

            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

