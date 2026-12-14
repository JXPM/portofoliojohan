"use client";

const Avatar3D = () => {
  return (
    <div className="h-[340px] sm:h-[390px] w-full rounded-2xl overflow-hidden border border-[#a35b4b]/45 bg-gradient-to-b from-[#24161a] to-[#161019] relative">
      <div className="absolute inset-0 flex items-end justify-center pb-6">
        <div className="relative scale-[1.05] sm:scale-[1.2]">
          {/* head */}
          <div className="absolute left-1/2 -translate-x-1/2 top-2 w-[92px] h-[92px] bg-[#8b654f] rounded-[8px] border border-black/40 shadow-md" />
          {/* hair */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 w-[98px] h-[20px] bg-[#151922] rounded-[6px]" />
          <div className="absolute left-[14px] top-[18px] w-[18px] h-[34px] bg-[#171d28] rounded-[4px]" />
          <div className="absolute right-[14px] top-[18px] w-[18px] h-[34px] bg-[#171d28] rounded-[4px]" />

          {/* eyes */}
          <div className="absolute left-[34px] top-[38px] w-[12px] h-[12px] bg-white rounded-[2px]" />
          <div className="absolute right-[34px] top-[38px] w-[12px] h-[12px] bg-white rounded-[2px]" />
          <div className="absolute left-[38px] top-[42px] w-[4px] h-[4px] bg-[#141923] rounded-[1px]" />
          <div className="absolute right-[38px] top-[42px] w-[4px] h-[4px] bg-[#141923] rounded-[1px]" />

          {/* body */}
          <div className="absolute left-1/2 -translate-x-1/2 top-[102px] w-[104px] h-[126px] bg-[#161822] rounded-[8px] border border-black/40" />
          <div className="absolute left-1/2 -translate-x-1/2 top-[112px] w-[86px] h-[104px] bg-[#253046] rounded-[6px]" />

          {/* left arm */}
          <div className="absolute left-[-26px] top-[122px] w-[26px] h-[70px] bg-[#1c2230] rounded-[6px] border border-black/30" />
          <div className="absolute left-[-22px] top-[190px] w-[20px] h-[26px] bg-[#8a644f] rounded-[4px]" />

          {/* right arm waving */}
          <div className="absolute right-[-24px] top-[118px] origin-top-right animate-wave-arm">
            <div className="w-[26px] h-[70px] bg-[#1c2230] rounded-[6px] border border-black/30" />
            <div className="w-[20px] h-[26px] ml-[3px] mt-[-2px] bg-[#8a644f] rounded-[4px]" />
          </div>

          {/* legs */}
          <div className="absolute left-[26px] top-[230px] w-[30px] h-[88px] bg-[#131926] rounded-[6px] border border-black/30" />
          <div className="absolute right-[26px] top-[230px] w-[30px] h-[88px] bg-[#131926] rounded-[6px] border border-black/30" />

          {/* shoes */}
          <div className="absolute left-[22px] top-[312px] w-[38px] h-[20px] bg-[#0f1219] rounded-[4px]" />
          <div className="absolute right-[22px] top-[312px] w-[38px] h-[20px] bg-[#0f1219] rounded-[4px]" />
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-3 text-center text-[11px] text-amber-100/70 tracking-wide">
        Avatar pixel 3D style - animation en cours
      </div>

      <style jsx>{`
        @keyframes wave-arm {
          0%,
          100% {
            transform: rotate(8deg);
          }
          50% {
            transform: rotate(-26deg);
          }
        }
        .animate-wave-arm {
          animation: wave-arm 1.8s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default Avatar3D;
