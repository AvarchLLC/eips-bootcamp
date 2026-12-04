import React from 'react';
import { ArrowRight, CalendarDays, Globe2, Gem, Users } from 'lucide-react';

const highlights = [
  {
    title: 'Impact booth at Devcon',
    description: 'Reaching out to students and developers & meeting the Campus Ambassadors.',
    image: '/events/devcon/Booth.webp',
  },
  // {
  //   title: 'Exclusive swag',
  //   description: 'Limited-edition stickers, badges and merch for our community.',
  //   image: '/events/event_images/IMG_4203.webp',
  //   featured: true,
  // },
  {
    title: 'EIP Hub',
    description: 'Four days of Understanding EIPs, Protocol & Core Ethereum, Applications & ERC Standards,Enterprise & Adoption',
    image: '/events/devcon/EIPHub.webp',
  },
];

export function DevconSection() {
  return (
    <div className="relative w-full">
      <div className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: 'linear-gradient(#61d9b9 1px, transparent 1px), linear-gradient(90deg, #61d9b9 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative z-10 grid items-center gap-12 lg:grid-cols-[minmax(0,0.88fr)_minmax(390px,1.12fr)] lg:gap-16">
        <div>
          <div className="mb-4 flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#61d9b9]/30 bg-[#075945]/40 text-[#61d9b9]">
              <Gem size={15} />
            </span>
            <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#61d9b9]">
              DEVCON 2026
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#f8bd36]" />
          </div>

          <h2 className="font-sans max-w-xl text-[clamp(2.5rem,5vw,4.25rem)] font-black leading-[1.02] tracking-tight text-white">
            Devcon{' '}
            <span className="relative inline-block text-[#61d9b9]">
              Highlights
              <svg
                aria-hidden="true"
                viewBox="0 0 240 18"
                className="absolute -bottom-4 left-0 w-full overflow-visible"
                fill="none"
              >
                <path
                  d="M4 12C50 4 153 4 236 8M20 16C91 8 159 7 215 10"
                  stroke="#48d6b2"
                  strokeLinecap="round"
                  strokeWidth="4"
                />
              </svg>
            </span>
          </h2>

          <p className="mt-7 max-w-lg text-[17px] font-medium leading-[1.5] text-white/70 sm:text-[18px]">
            Four days of builders, thinkers and community at Devcon Mumbai.
          </p>

          {/* <a
            href="#gallery"
            className="group mt-7 inline-flex min-h-[50px] items-center gap-3 rounded-lg bg-[#064a3a] px-6 text-[15px] font-semibold text-white shadow-[5px_5px_0px_rgba(97,217,185,0.18)] transition-all hover:-translate-y-0.5 hover:bg-[#043328]"
          >
            Our Devcon Journey
            <ArrowRight size={18} className="text-[#61d9b9] transition-transform group-hover:translate-x-1" />
          </a> */}
        </div>

        <div className="relative mx-auto w-full max-w-[600px] px-3 sm:px-6">
          <div className="absolute -right-1 top-12 h-24 w-24 rotate-12 rounded-sm border border-[#61d9b9]/25" />
          <div className="absolute -left-2 bottom-16 h-20 w-20 -rotate-12 rounded-sm border border-[#f8bd36]/20" />
          <div className="relative rotate-[1.5deg] border-[8px] border-white bg-[#091b16] shadow-[12px_12px_0_rgba(97,217,185,0.12)]">
            <div className="absolute -top-5 left-[28%] z-20 h-9 w-28 rotate-[-4deg] bg-white/55 shadow-sm mix-blend-screen" />
            <img
              src="/events/devcon/Team.webp"
              alt="ETHShala presentation at an Ethereum community event"
              className="h-[260px] w-full object-cover object-center sm:h-[350px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#071511]/90 via-[#071511]/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-[#0d1f1a]/85">
                  <svg aria-hidden="true" viewBox="0 0 32 52" className="h-8 w-6" fill="none">
                    <path d="M16 0 0 26.5 16 19.4 32 26.5 16 0Z" fill="#F6F8F7" fillOpacity=".95" />
                    <path d="M16 19.4 32 26.5 16 34.2 16 19.4Z" fill="#8E9C99" />
                    <path d="M16 19.4 0 26.5 16 34.2V19.4Z" fill="#C9D0CE" />
                    <path d="M16 52 32 29.6 16 37.4 16 52Z" fill="#AAB5B2" />
                    <path d="M16 52 0 29.6 16 37.4V52Z" fill="#E2E6E5" />
                  </svg>
                </div>
                <div>
                  <p className="text-lg font-black tracking-[0.12em] text-white sm:text-xl">DEVCON 8</p>
                  <p className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#61d9b9]">
                    Avarch Team
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 mt-12 grid grid-cols-1 gap-4 border-y border-white/10 py-6 sm:grid-cols-3">
        <div className="flex items-center gap-3 border-b border-white/10 pb-4 sm:border-b-0 sm:border-r sm:pb-0">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#61d9b9]/20 bg-[#075945]/30">
            <Users size={19} className="text-[#61d9b9]" />
          </span>
          <div>
            <p className="text-sm font-black text-white">Global Community</p>
            <p className="text-xs font-medium text-white/60">6K+ attendees</p>
          </div>
        </div>
        <div className="flex items-center gap-3 border-b border-white/10 pb-4 sm:border-b-0 sm:border-r sm:px-4 sm:pb-0">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#61d9b9]/20 bg-[#075945]/30">
            <CalendarDays size={19} className="text-[#61d9b9]" />
          </span>
          <div>
            <p className="text-sm font-black text-white">4 Days(3-6 Nov)</p>
            <p className="text-xs font-medium text-white/60">of innovation</p>
          </div>
        </div>
        <div className="flex items-center gap-3 sm:px-4">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#61d9b9]/20 bg-[#075945]/30">
            <Globe2 size={19} className="text-[#61d9b9]" />
          </span>
          <div>
            <p className="text-sm font-black text-white">EIP Hub</p>
            <p className="text-xs font-medium text-white/60">ETHShala as Education Partner</p>
          </div>
        </div>
      </div>

      <div className="relative z-10 mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {highlights.map((item) => (
          <article
            key={item.title}
            className="group overflow-hidden rounded-2xl border border-white/10 bg-[#0a1a16] shadow-[5px_5px_0px_rgba(97,217,185,0.10)] transition-transform duration-200 hover:-translate-y-1"
          >
            <div className="relative aspect-[16/10] overflow-hidden border-b border-white/10 bg-black/40">
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              {item.featured && (
                <div className="absolute inset-0 flex items-center justify-center">
                  {/* <div
                    className="relative -rotate-6 bg-[#f8e099] px-5 py-4 text-center text-[21px] font-bold leading-[1.05] text-[#222] shadow-[4px_8px_16px_rgba(0,0,0,0.18)]"
                    style={{ fontFamily: '"Caveat", cursive' }}
                  >
                    <span className="absolute -top-3 left-[28%] h-5 w-14 -rotate-12 bg-[#93cba3]/90 shadow-sm" />
                    EIPtheFuture
                  </div> */}
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#06100e]/75 via-transparent to-transparent" />
            </div>
            <div className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-[17px] font-black leading-tight text-white transition-colors group-hover:text-[#61d9b9]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">{item.description}</p>
                </div>
                {/* <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/20 text-[#61d9b9] transition-colors group-hover:border-[#61d9b9] group-hover:bg-[#61d9b9] group-hover:text-[#091a14]">
                  <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
                </span> */}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
