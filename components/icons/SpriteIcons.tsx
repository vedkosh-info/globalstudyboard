/**
 * Shared inline-sprite icons for the icons a page repeats many times.
 *
 * lucide-react writes the full `<svg …9 attributes…><path/></svg>` for every
 * use (~330 bytes), and in a server component every byte is paid twice: once
 * in the HTML and once in the RSC payload. The home page alone repeated the
 * arrow 58 times. Here the artwork lives once in <IconSprite /> (mounted at the
 * top of the root layout) and each use is a tiny `<svg><use href="#…"/></svg>`.
 *
 * Same lucide artwork (24×24 grid, round 2px stroke in `currentColor`), so the
 * icon looks identical and still follows text colour / hover classes. The
 * sprite is in the page HTML itself — no extra request, nothing to wait for.
 * Decorative only (always aria-hidden), exactly like the lucide defaults.
 *
 * Works in server and client components (no hooks). Only icons used many times
 * per page belong here; one-off icons stay on lucide-react.
 */

const ICONS = {
  'arrow-up-right': ['M7 7h10v10', 'M7 17 17 7'],
  'chevron-right': ['m9 18 6-6-6-6'],
  plus: ['M5 12h14', 'M12 5v14'],
  minus: ['M5 12h14'],
} as const;

type IconName = keyof typeof ICONS;

const idFor = (name: IconName) => `gsb-i-${name}`;

/** The one copy of each icon's artwork. Mount once, at the top of <body>. */
export function IconSprite() {
  return (
    <svg aria-hidden="true" focusable="false" className="absolute h-0 w-0 overflow-hidden">
      {(Object.keys(ICONS) as IconName[]).map((name) => (
        <symbol key={name} id={idFor(name)} viewBox="0 0 24 24">
          <g fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            {ICONS[name].map((d) => (
              <path key={d} d={d} />
            ))}
          </g>
        </symbol>
      ))}
    </svg>
  );
}

type IconProps = { className?: string; 'aria-hidden'?: boolean | 'true' | 'false' };

function spriteIcon(name: IconName) {
  function SpriteIcon({ className }: IconProps) {
    return (
      <svg width={24} height={24} viewBox="0 0 24 24" aria-hidden="true" className={className}>
        <use href={`#${idFor(name)}`} />
      </svg>
    );
  }
  SpriteIcon.displayName = `SpriteIcon(${name})`;
  return SpriteIcon;
}

export const ArrowUpRight = spriteIcon('arrow-up-right');
export const ChevronRight = spriteIcon('chevron-right');
export const Plus = spriteIcon('plus');
export const Minus = spriteIcon('minus');
