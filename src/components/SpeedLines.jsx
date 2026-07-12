/**
 * SpeedLines.jsx
 * Pure CSS speed-line burst used in the Hero section.
 * Uses repeating-conic-gradient + radial mask to create
 * manga action lines radiating from the center.
 *
 * Usage: <SpeedLines /> inside a relative-positioned container.
 */
export default function SpeedLines() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
    >
      {/* Speed line burst — thin black rays from center */}
      <div
        style={{
          position: 'absolute',
          inset: '-20%',          /* extend beyond container to avoid hard edges */
          background: `repeating-conic-gradient(
            from 0deg at 50% 50%,
            var(--color-ink) 0deg 0.6deg,
            transparent 0.6deg 4.5deg
          )`,
          /* Mask: transparent center (text readable), fades at edges */
          maskImage: `radial-gradient(
            ellipse 55% 55% at 50% 50%,
            transparent 18%,
            rgba(0,0,0,0.08) 35%,
            rgba(0,0,0,0.45) 60%,
            transparent 100%
          )`,
          WebkitMaskImage: `radial-gradient(
            ellipse 55% 55% at 50% 50%,
            transparent 18%,
            rgba(0,0,0,0.08) 35%,
            rgba(0,0,0,0.45) 60%,
            transparent 100%
          )`,
        }}
      />
    </div>
  )
}
