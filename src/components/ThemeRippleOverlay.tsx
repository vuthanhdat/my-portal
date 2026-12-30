interface ThemeRippleOverlayProps {
  rgb: string | null
}

export function ThemeRippleOverlay({ rgb }: ThemeRippleOverlayProps) {
  if (!rgb) return null

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 w-[320px] h-[320px]"
        style={{
          viewTransitionName: 'theme-ripple-1',
          background: `radial-gradient(circle, transparent 62%, rgba(${rgb}, 0.22) 66.5%, rgba(255, 255, 255, 0.78) 69.2%, rgba(${rgb}, 0.62) 70.4%, rgba(15, 23, 42, 0.12) 71.8%, transparent 74.5%)`,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 w-[320px] h-[320px]"
        style={{
          viewTransitionName: 'theme-ripple-2',
          background: `radial-gradient(circle, transparent 64.5%, rgba(${rgb}, 0.42) 68.5%, rgba(255, 255, 255, 0.58) 69.8%, rgba(${rgb}, 0.25) 71%, transparent 73.5%)`,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 w-[320px] h-[320px]"
        style={{
          viewTransitionName: 'theme-ripple-3',
          background: `radial-gradient(circle, transparent 65.5%, rgba(${rgb}, 0.34) 69%, rgba(255, 255, 255, 0.42) 70%, transparent 72.5%)`,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 w-[320px] h-[320px]"
        style={{
          viewTransitionName: 'theme-ripple-4',
          background: `radial-gradient(circle, transparent 66.5%, rgba(${rgb}, 0.28) 69.2%, rgba(255, 255, 255, 0.3) 70.1%, transparent 72%)`,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 w-[320px] h-[320px]"
        style={{
          viewTransitionName: 'theme-ripple-5',
          background: `radial-gradient(circle, transparent 67%, rgba(${rgb}, 0.22) 69.5%, transparent 71.5%)`,
        }}
      />
    </>
  )
}
