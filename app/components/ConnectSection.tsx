'use client'

import { useEffect, useState } from 'react'

export default function ConnectSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="w-full max-w-[1200px] mx-auto px-4 sm:px-8 xl:px-0">
      <div className={`mb-10 md:mb-16 max-w-2xl mx-auto text-center transition-all duration-700 ease-out transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <p className="text-[1.45rem] sm:text-[1.75rem] md:text-[2.1rem] leading-[1.38] font-medium">
          <span className="font-semibold text-white">Connect to existing systems.</span>{' '}
          <span className="text-[#7ab8f5]">
            Orchestrate payments across multiple processors, build custom workflows, and connect to
            third parties using APIs, partner apps or pre-built integrations.
          </span>
        </p>
      </div>

      <div className="hidden md:block">
        <DiagramFull isVisible={isVisible} />
      </div>

      <div className="block md:hidden">
        <DiagramMobile isVisible={isVisible} />
      </div>
    </section>
  )
}

function DiagramFull({ isVisible }: { isVisible: boolean }) {
  return (
    <div
      className="relative rounded-2xl overflow-hidden transition-all duration-1000 delay-200 ease-out transform"
      style={{ background: 'radial-gradient(ellipse at 50% 0%, #0f2347 0%, #08162b 60%)' }}
    >
      <DotGrid />
      <div className="relative z-10 py-12 px-8 lg:px-14 flex flex-col items-center gap-0">

        <div className="flex items-center justify-center gap-2 lg:gap-3 transition-all duration-700 delay-300 transform">
          {['ERP', 'CRM', 'Subscriptions', 'Legacy billing', 'Booking system'].map((l, i) => (
            <div
              key={l}
              className="transition-all duration-500 ease-out transform"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(-20px)',
                transitionDelay: `${400 + i * 100}ms`,
              }}
            >
              <Chip>{l}</Chip>
            </div>
          ))}
        </div>

        <div className="w-full flex items-stretch mt-0">
          <div className="flex flex-col items-center" style={{ width: 110 }}>
            <VLine h={32} />
            <div
              className="transition-all duration-500 ease-out transform"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'scale(1)' : 'scale(0.8)',
                transitionDelay: '600ms',
              }}
            >
              <Chip>SDK</Chip>
            </div>
            <VLine h={32} />
          </div>

          <div className="flex-1 flex items-center" style={{ paddingBottom: 4, marginTop: 32 + 18 }}>
            <HLine />
          </div>

          <div className="flex flex-col items-center flex-shrink-0">
            <VLine h={32} />
            <div
              className="transition-all duration-700 ease-out transform"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'scale(1)' : 'scale(0.5)',
                transitionDelay: '700ms',
              }}
            >
              <StripeBox />
            </div>
            <VLine h={32} />
          </div>

          <div className="flex-1 flex items-center" style={{ paddingBottom: 4, marginTop: 32 + 18 }}>
            <HLine />
          </div>

          <div className="flex flex-col items-center" style={{ width: 155 }}>
            <VLine h={32} />
            <div
              className="transition-all duration-500 ease-out transform"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(-20px)',
                transitionDelay: '800ms',
              }}
            >
              <Chip>Event Destinations</Chip>
            </div>
            <VLine h={32} />
          </div>
        </div>

        <div className="w-full flex items-center -mt-[38px]">
          <div className="flex items-center gap-2">
            <div
              className="transition-all duration-500 ease-out transform"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateX(0)' : 'translateX(-30px)',
                transitionDelay: '900ms',
              }}
            >
              <AppIcons />
            </div>
            <HLineFixed w={20} />
            <div
              className="transition-all duration-500 ease-out transform"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(-20px)',
                transitionDelay: '1000ms',
              }}
            >
              <Chip>
                <span className="flex items-center gap-1.5">
                  App Marketplace <ExtIcon />
                </span>
              </Chip>
            </div>
            <HLine />
          </div>

          <div style={{ width: 108 }} className="flex-shrink-0" />

          <div className="flex items-center gap-2">
            <HLine />
            <div
              className="transition-all duration-500 ease-out transform"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(-20px)',
                transitionDelay: '1100ms',
              }}
            >
              <Chip>Data Pipeline</Chip>
            </div>
            <HLineFixed w={20} />
            <div
              className="transition-all duration-500 ease-out transform"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateX(0)' : 'translateX(30px)',
                transitionDelay: '1200ms',
              }}
            >
              <Snowflake />
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center mt-0">
          <div
            className="transition-all duration-500 ease-out transform"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? 'scale(1)' : 'scale(0.8)',
              transitionDelay: '1300ms',
            }}
          >
            <Chip className="px-8">Orchestration</Chip>
          </div>
          <FanSVG />
        </div>

        <div className="flex gap-3 -mt-1">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className="transition-all duration-500 ease-out transform"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                transitionDelay: `${1400 + i * 100}ms`,
              }}
            >
              <Chip>PSP</Chip>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function DiagramMobile({ isVisible }: { isVisible: boolean }) {
  return (
    <div
      className="relative rounded-2xl overflow-hidden transition-all duration-1000 delay-200 ease-out transform"
      style={{ background: 'radial-gradient(ellipse at 50% 0%, #0f2347 0%, #08162b 60%)' }}
    >
      <DotGrid />
      <div className="relative z-10 py-8 px-4 flex flex-col items-center gap-3">
        <div className="flex flex-wrap justify-center gap-2">
          {['ERP', 'CRM', 'Subscriptions', 'Legacy billing', 'Booking system'].map((l, i) => (
            <div
              key={l}
              className="transition-all duration-500 ease-out transform"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(-10px)',
                transitionDelay: `${300 + i * 80}ms`,
              }}
            >
              <Chip>{l}</Chip>
            </div>
          ))}
        </div>
        <VLine h={20} />
        <div
          className="transition-all duration-500 ease-out transform"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'scale(1)' : 'scale(0.8)',
            transitionDelay: '500ms',
          }}
        >
          <Chip>SDK</Chip>
        </div>
        <VLine h={20} />
        <div
          className="transition-all duration-500 ease-out transform"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'scale(1)' : 'scale(0.5)',
            transitionDelay: '600ms',
          }}
        >
          <StripeBox />
        </div>
        <VLine h={20} />
        <div className="flex flex-wrap justify-center gap-2">
          {[
            { name: 'App Marketplace', icon: true, delay: 700 },
            { name: 'Event Destinations', icon: false, delay: 800 },
            { name: 'Data Pipeline', icon: false, delay: 900 },
          ].map((item) => (
            <div
              key={item.name}
              className="transition-all duration-500 ease-out transform"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(-10px)',
                transitionDelay: `${item.delay}ms`,
              }}
            >
              <Chip>{item.icon ? <span className="flex items-center gap-1">App Marketplace<ExtIcon /></span> : item.name}</Chip>
            </div>
          ))}
        </div>
        <VLine h={20} />
        <div
          className="transition-all duration-500 ease-out transform"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'scale(1)' : 'scale(0.8)',
            transitionDelay: '1000ms',
          }}
        >
          <Chip className="px-8">Orchestration</Chip>
        </div>
        <VLine h={20} />
        <div className="flex gap-2">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className="transition-all duration-500 ease-out transform"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(10px)',
                transitionDelay: `${1100 + i * 80}ms`,
              }}
            >
              <Chip>PSP</Chip>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function Chip({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`inline-flex items-center justify-center rounded-[6px] text-[13px] font-medium text-[#c8d8f0] px-[14px] py-[7px] whitespace-nowrap flex-shrink-0 ${className}`}
      style={{
        background: 'rgba(78,107,162,0.22)',
        border: '1px solid rgba(99,121,200,0.38)',
      }}
    >
      {children}
    </div>
  )
}

function StripeBox() {
  return (
    <div
      className="inline-flex items-center justify-center rounded-xl font-semibold text-white text-[22px] px-8 py-[14px] flex-shrink-0"
      style={{
        background: 'linear-gradient(145deg, #635bff 0%, #4a43c9 100%)',
        border: '1px solid rgba(99,91,255,0.65)',
        boxShadow: '0 0 36px rgba(99,91,255,0.22), inset 0 1px 0 rgba(255,255,255,0.08)',
        minWidth: 108,
      }}
    >
      stripe
    </div>
  )
}

function VLine({ h }: { h: number }) {
  return (
    <div style={{ width: 0, height: h, borderLeft: '1.5px dashed rgba(99,121,200,0.45)' }} />
  )
}

function HLine() {
  return (
    <div
      className="flex-1"
      style={{ height: 0, borderTop: '1.5px dashed rgba(99,121,200,0.45)', minWidth: 12 }}
    />
  )
}

function HLineFixed({ w }: { w: number }) {
  return (
    <div style={{ width: w, height: 0, borderTop: '1.5px dashed rgba(99,121,200,0.45)', flexShrink: 0 }} />
  )
}

function FanSVG() {
  return (
    <svg width="260" height="46" viewBox="0 0 260 46" fill="none">
      <line x1="130" y1="0" x2="30" y2="46" stroke="rgba(99,121,200,0.45)" strokeWidth="1.5" strokeDasharray="5 3" />
      <line x1="130" y1="0" x2="95" y2="46" stroke="rgba(99,121,200,0.45)" strokeWidth="1.5" strokeDasharray="5 3" />
      <line x1="130" y1="0" x2="165" y2="46" stroke="rgba(99,121,200,0.45)" strokeWidth="1.5" strokeDasharray="5 3" />
      <line x1="130" y1="0" x2="230" y2="46" stroke="rgba(99,121,200,0.45)" strokeWidth="1.5" strokeDasharray="5 3" />
    </svg>
  )
}

function AppIcons() {
  return (
    <div
      className="grid grid-cols-2 gap-[6px] p-[7px] rounded-xl flex-shrink-0"
      style={{ border: '1px dashed rgba(99,121,200,0.35)', background: 'rgba(10,22,40,0.55)' }}
    >
      <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: '#00a1e0' }}>
        <svg width="22" height="16" viewBox="0 0 50 35" fill="white">
          <path d="M20.9 5.3a8.4 8.4 0 0 1 6-2.5c3.3 0 6.2 1.8 7.7 4.6a6.3 6.3 0 0 1 2.4-.5 6.4 6.4 0 0 1 0 12.8H14a7 7 0 1 1 0-14 7 7 0 0 1 6.9-5.4z" />
        </svg>
      </div>
      <div className="w-9 h-9 rounded-lg flex items-center justify-center bg-white">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <rect width="24" height="24" fill="white" rx="2" />
          <path d="M6 18V6l2 .2 8 10.5V6.5h2V18l-2-.2L8 7.5V18H6z" fill="#1B1B1B" />
        </svg>
      </div>
      <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: '#0073be' }}>
        <span className="text-white font-bold text-[11px] tracking-tight">SAP</span>
      </div>
      <div className="w-9 h-9 rounded-lg flex items-center justify-center bg-[#ec1c24]">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="white">
          <path d="M13.966 22.624l-1.69-4.281H8.122l3.892-9.144 5.662 13.425zM.966 22.624L7.694 1.376h4.828L5.794 22.624zM18.306 1.376h4.828l-6.732 21.248h-4.828z" />
        </svg>
      </div>
    </div>
  )
}

function Snowflake() {
  return (
    <div
      className="w-10 h-10 lg:w-11 lg:h-11 rounded-xl flex items-center justify-center flex-shrink-0"
      style={{ background: '#29b5e8' }}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="2" x2="12" y2="22" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <line x1="5.64" y1="5.64" x2="18.36" y2="18.36" />
        <line x1="18.36" y1="5.64" x2="5.64" y2="18.36" />
        <polyline points="9 5 12 2 15 5" />
        <polyline points="9 19 12 22 15 19" />
        <polyline points="5 9 2 12 5 15" />
        <polyline points="19 9 22 12 19 15" />
      </svg>
    </div>
  )
}

function ExtIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
      <path d="M9 3L3 9M9 3H5.5M9 3V6.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function DotGrid() {
  return (
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        backgroundImage: 'radial-gradient(circle, rgba(100,116,139,0.22) 1px, transparent 1px)',
        backgroundSize: '24px 24px',
      }}
    />
  )
}
