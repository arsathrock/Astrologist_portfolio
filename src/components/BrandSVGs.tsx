import React from 'react';

export function DefaultBrandLogo({ className = 'w-11 h-11' }: { className?: string }) {
  return (
    <div
      className={`${className} rounded-lg bg-[#6A1B29] flex items-center justify-center shadow-sm border border-[#A66E2E]/50 shrink-0 overflow-hidden`}
    >
      <svg viewBox="0 0 48 48" className="w-8 h-8" fill="none" aria-hidden="true">
        <circle cx="24" cy="24" r="16" stroke="#D9AE73" strokeWidth="1.2" strokeOpacity="0.7" />
        <path
          d="M24 6L26.8 18.2L38 24L26.8 29.8L24 42L21.2 29.8L10 24L21.2 18.2L24 6Z"
          fill="#A66E2E"
          stroke="#F4ECE2"
          strokeWidth="1.2"
        />
        <circle cx="24" cy="24" r="5.5" fill="#6A1B29" stroke="#F4ECE2" strokeWidth="1.3" />
        <path
          d="M24 20.5C25.9 20.5 27.5 22.1 27.5 24C27.5 25.9 25.9 27.5 24 27.5C22.4 27.5 21.2 26.3 21.2 24.8C21.2 23.6 22.1 22.7 23.3 22.7C24.2 22.7 24.9 23.4 24.9 24.2"
          stroke="#FDE68A"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export function RotatingZodiacWheel({ className = '' }: { className?: string }) {
  const symbols = ['♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓'];
  return (
    <svg
      viewBox="0 0 420 420"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <circle cx="210" cy="210" r="200" stroke="#F6C868" strokeWidth="1.2" strokeOpacity="0.4" />
      <circle cx="210" cy="210" r="186" stroke="#F6C868" strokeWidth="0.8" strokeOpacity="0.3" strokeDasharray="3 5" />
      <circle cx="210" cy="210" r="142" stroke="#F6C868" strokeWidth="1.1" strokeOpacity="0.35" />
      <circle cx="210" cy="210" r="95" stroke="#F6C868" strokeWidth="0.9" strokeOpacity="0.25" />
      {symbols.map((sym, i) => {
        const angleDeg = i * 30;
        const rad = (angleDeg * Math.PI) / 180;
        const x1 = 210 + 95 * Math.cos(rad);
        const y1 = 210 + 95 * Math.sin(rad);
        const x2 = 210 + 200 * Math.cos(rad);
        const y2 = 210 + 200 * Math.sin(rad);

        const midRad = ((angleDeg + 15) * Math.PI) / 180;
        const tx = 210 + 164 * Math.cos(midRad);
        const ty = 210 + 164 * Math.sin(midRad);

        return (
          <g key={sym}>
            <line
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#F6C868"
              strokeWidth="0.9"
              strokeOpacity="0.3"
            />
            <text
              x={tx}
              y={ty}
              fill="#F6C868"
              fillOpacity="0.72"
              fontSize="16"
              textAnchor="middle"
              dominantBaseline="central"
              fontFamily="serif"
            >
              {sym}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function StylizedQRCode({ className = 'w-24 h-24' }: { className?: string }) {
  return (
    <div
      className={`${className} bg-white p-1.5 rounded-lg border border-slate-200 shadow-sm shrink-0`}
      aria-label="Scan QR code to book consultation"
    >
      <svg viewBox="0 0 100 100" className="w-full h-full" fill="#0B132B">
        {/* Top-left finder */}
        <rect x="4" y="4" width="26" height="26" rx="2" fill="none" stroke="#0B132B" strokeWidth="5" />
        <rect x="11" y="11" width="12" height="12" rx="1" />
        {/* Top-right finder */}
        <rect x="70" y="4" width="26" height="26" rx="2" fill="none" stroke="#0B132B" strokeWidth="5" />
        <rect x="77" y="11" width="12" height="12" rx="1" />
        {/* Bottom-left finder */}
        <rect x="4" y="70" width="26" height="26" rx="2" fill="none" stroke="#0B132B" strokeWidth="5" />
        <rect x="11" y="77" width="12" height="12" rx="1" />
        {/* Data modules */}
        <rect x="38" y="6" width="6" height="6" />
        <rect x="48" y="6" width="6" height="12" />
        <rect x="58" y="12" width="6" height="6" />
        <rect x="38" y="20" width="12" height="6" />
        <rect x="56" y="24" width="8" height="6" />
        <rect x="6" y="38" width="12" height="6" />
        <rect x="24" y="38" width="6" height="12" />
        <rect x="36" y="36" width="10" height="10" />
        <rect x="52" y="36" width="12" height="6" />
        <rect x="70" y="38" width="6" height="12" />
        <rect x="82" y="38" width="14" height="6" />
        <rect x="6" y="50" width="6" height="12" />
        <rect x="16" y="54" width="12" height="6" />
        <rect x="36" y="52" width="6" height="14" />
        <rect x="46" y="48" width="12" height="10" />
        <rect x="62" y="50" width="6" height="12" />
        <rect x="76" y="54" width="10" height="8" />
        <rect x="90" y="50" width="6" height="14" />
        <rect x="38" y="70" width="12" height="6" />
        <rect x="54" y="68" width="8" height="12" />
        <rect x="68" y="68" width="10" height="10" />
        <rect x="84" y="70" width="12" height="6" />
        <rect x="38" y="82" width="6" height="14" />
        <rect x="48" y="84" width="14" height="6" />
        <rect x="66" y="84" width="6" height="12" />
        <rect x="78" y="82" width="18" height="14" rx="1" />
      </svg>
    </div>
  );
}

export function MediaLogoMark({ index, customSrc, name }: { index: number; customSrc: string | null; name: string }) {
  if (customSrc) {
    return (
      <img
        src={customSrc}
        alt={name}
        referrerPolicy="no-referrer"
        className="max-h-12 max-w-[140px] object-contain mx-auto"
      />
    );
  }

  switch (index) {
    case 0:
      return (
        <div className="flex items-center gap-1.5 select-none">
          <span className="text-2xl font-black italic tracking-tighter text-[#EA580C]">e</span>
          <span className="text-lg font-extrabold text-[#1E3A8A] -ml-1">TV</span>
          <span className="px-2 py-0.5 bg-[#1D4ED8] text-white text-xs font-bold rounded-sm tracking-wide">
            राजस्थान
          </span>
        </div>
      );
    case 1:
      return (
        <div className="flex flex-col items-center select-none">
          <div className="w-5 h-5 rounded-full bg-gradient-to-tr from-[#EA580C] to-[#FACC15] mb-0.5 shadow-xs" />
          <span className="text-[17px] font-black tracking-tight text-[#111827] leading-none">
            दैनिक भास्कर
          </span>
        </div>
      );
    case 2:
      return (
        <div className="flex flex-col items-center select-none">
          <span className="text-[16px] font-extrabold text-[#1F2937] tracking-tight leading-none">
            राजस्थान पत्रिका
          </span>
          <span className="w-full h-[2.5px] bg-[#DC2626] mt-1 rounded-full" />
        </div>
      );
    case 3:
      return (
        <div className="flex items-center select-none">
          <span className="bg-[#0F2C59] text-white font-black text-sm px-2 py-1 tracking-wider">
            NEWS
          </span>
          <span className="bg-[#DC2626] text-white font-black text-sm px-1.5 py-1 -ml-0.5">
            18
          </span>
        </div>
      );
    case 4:
      return (
        <div className="flex items-center gap-1 select-none">
          <span className="w-10 h-10 rounded-full bg-[#FACC15] text-[#0B3B8C] font-black text-sm flex items-center justify-center tracking-tighter shadow-xs">
            big
          </span>
          <span className="bg-[#0284C7] text-white font-black text-lg px-2 py-0.5 rounded-sm leading-tight">
            fm
          </span>
        </div>
      );
    default:
      return (
        <div className="flex items-center gap-1 select-none">
          <span className="w-9 h-9 rounded-full bg-gradient-to-br from-[#F59E0B] via-[#D97706] to-[#B45309] text-white font-black text-xs flex items-center justify-center shadow-xs">
            ZEE
          </span>
          <span className="text-sm font-extrabold text-[#B45309]">ਪੰਜਾਬੀ</span>
        </div>
      );
  }
}

export function AsSeenOnMark({ index, customSrc, name }: { index: number; customSrc: string | null; name: string }) {
  if (customSrc) {
    return (
      <img
        src={customSrc}
        alt={name}
        referrerPolicy="no-referrer"
        className="max-h-7 max-w-[82px] object-contain"
      />
    );
  }

  switch (index) {
    case 0:
      return (
        <span className="px-2 py-0.5 rounded-full bg-[#EA580C] text-white text-[10px] font-extrabold tracking-tight whitespace-nowrap">
          Zee Tamil
        </span>
      );
    case 1:
      return (
        <span className="px-2 py-0.5 rounded bg-[#B91C1C] text-[#FEF08A] text-[10px] font-black tracking-tight whitespace-nowrap">
          Vijay TV
        </span>
      );
    case 2:
      return (
        <span className="px-2 py-0.5 rounded bg-[#F59E0B] text-[#7C2D12] text-[10px] font-black tracking-tight whitespace-nowrap">
          Sun TV
        </span>
      );
    case 3:
      return (
        <span className="px-1.5 py-0.5 rounded-xs bg-[#991B1B] text-white text-[10px] font-extrabold tracking-tight whitespace-nowrap">
          Kalaignar TV
        </span>
      );
    case 4:
      return (
        <span className="px-2 py-0.5 rounded-xs bg-[#DC2626] text-white text-[10px] font-extrabold tracking-tight whitespace-nowrap">
          YouTube
        </span>
      );
    default:
      return (
        <span className="px-1.5 py-0.5 rounded-xs bg-[#1E3A8A] text-white text-[10px] font-extrabold tracking-tight whitespace-nowrap">
          Local TV
        </span>
      );
  }
}

export function QuickAccessIconTile({
  kind,
}: {
  kind: 'reports' | 'life' | 'pooja' | 'bandhu' | 'gurukull';
}) {
  switch (kind) {
    case 'reports':
      return (
        <div className="w-16 h-16 rounded-2xl bg-white shadow-sm border border-[#F3DFC8] flex items-center justify-center group-hover:scale-105 transition-transform">
          <svg viewBox="0 0 48 48" className="w-11 h-11" fill="none">
            <path d="M8 14L24 10L40 14V36L24 32L8 36V14Z" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.5" />
            <path d="M24 10V32" stroke="#CBD5E1" strokeWidth="1.5" />
            <rect x="27" y="15" width="9" height="14" rx="1" fill="#5C3A21" />
            <circle cx="31.5" cy="21" r="2.5" fill="#F6C868" />
            <path d="M11 18H20M11 22H20M11 26H18" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>
      );
    case 'life':
      return (
        <div className="w-16 h-16 rounded-2xl bg-white shadow-sm border border-[#F3DFC8] flex items-center justify-center group-hover:scale-105 transition-transform">
          <svg viewBox="0 0 48 48" className="w-11 h-11" fill="none">
            <rect x="14" y="28" width="4" height="10" rx="1.5" fill="#9E1B1B" />
            <rect x="21" y="23" width="4" height="15" rx="1.5" fill="#B91C1C" />
            <rect x="28" y="18" width="4" height="20" rx="1.5" fill="#9E1B1B" />
            <circle cx="24" cy="14" r="3.5" fill="#9E1B1B" />
            <path d="M16 22C19 18 27 17 33 12" stroke="#F97316" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M34 9L35.4 12.2L38.8 12.6L36.2 14.8L37 18.2L34 16.4L31 18.2L31.8 14.8L29.2 12.6L32.6 12.2L34 9Z" fill="#DC2626" />
          </svg>
        </div>
      );
    case 'pooja':
      return (
        <div className="w-16 h-16 rounded-2xl bg-white shadow-sm border border-[#F3DFC8] flex items-center justify-center group-hover:scale-105 transition-transform">
          <svg viewBox="0 0 48 48" className="w-11 h-11" fill="none">
            <path d="M24 9C24 9 31 17 31 23C31 27.4 27.9 31 24 31C20.1 31 17 27.4 17 23C17 17 24 9 24 9Z" fill="url(#poojaFlame)" />
            <path d="M24 16C24 16 28 21 28 24.5C28 27 26.2 29 24 29C21.8 29 20 27 20 24.5C20 21 24 16 24 16Z" fill="#FEF08A" />
            <path d="M12 28C15 35 33 35 36 28C32 31 28 32 24 32C20 32 16 31 12 28Z" fill="#EA580C" />
            <path d="M14 33C18 37.5 30 37.5 34 33" stroke="#9E1B1B" strokeWidth="2.2" strokeLinecap="round" />
            <defs>
              <linearGradient id="poojaFlame" x1="24" y1="9" x2="24" y2="31" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FACC15" />
                <stop offset="1" stopColor="#EA580C" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      );
    case 'bandhu':
      return (
        <div className="w-16 h-16 rounded-2xl bg-[#071226] shadow-sm border border-[#1E3A5F] flex items-center justify-center group-hover:scale-105 transition-transform">
          <svg viewBox="0 0 48 48" className="w-11 h-11" fill="none">
            <circle cx="24" cy="24" r="9" fill="#F6C868" />
            <circle cx="27" cy="22" r="8.5" fill="#071226" />
            {Array.from({ length: 12 }).map((_, i) => {
              const rad = (i * 30 * Math.PI) / 180;
              return (
                <line
                  key={i}
                  x1={24 + 12 * Math.cos(rad)}
                  y1={24 + 12 * Math.sin(rad)}
                  x2={24 + 18 * Math.cos(rad)}
                  y2={24 + 18 * Math.sin(rad)}
                  stroke="#F6C868"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              );
            })}
          </svg>
        </div>
      );
    default:
      return (
        <div className="w-16 h-16 rounded-2xl bg-white shadow-sm border border-[#F3DFC8] flex items-center justify-center group-hover:scale-105 transition-transform">
          <svg viewBox="0 0 48 48" className="w-11 h-11" fill="none">
            <rect x="11" y="11" width="26" height="26" transform="rotate(45 24 24)" fill="#7F1D1D" stroke="#D97706" strokeWidth="1.5" />
            <rect x="13" y="13" width="22" height="22" fill="#DC2626" stroke="#FDE68A" strokeWidth="1.2" />
            <polygon points="24,15 32,29 16,29" fill="none" stroke="#FDE68A" strokeWidth="1.4" />
            <polygon points="24,33 32,19 16,19" fill="none" stroke="#86EFAC" strokeWidth="1.4" />
            <circle cx="24" cy="24" r="2.5" fill="#FDE047" />
          </svg>
        </div>
      );
  }
}
