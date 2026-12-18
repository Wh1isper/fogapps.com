import type { SVGProps } from 'react';

/** Crisp 16x16 pixel fog cloud emblem for the yellow navbar */
export function PixelCloudLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      aria-hidden="true"
      {...props}
    >
      <rect x="0" y="0" width="16" height="16" fill="#111111" />
      <rect x="1" y="1" width="14" height="14" fill="#FFFDF5" />
      {/* Cloud outline */}
      <rect x="6" y="3" width="4" height="1" fill="#111111" />
      <rect x="4" y="4" width="2" height="1" fill="#111111" />
      <rect x="10" y="4" width="2" height="1" fill="#111111" />
      <rect x="3" y="5" width="1" height="4" fill="#111111" />
      <rect x="12" y="5" width="1" height="4" fill="#111111" />
      <rect x="4" y="9" width="8" height="1" fill="#111111" />
      {/* Cloud highlight */}
      <rect x="6" y="4" width="4" height="1" fill="#E3F2FD" />
      <rect x="4" y="5" width="8" height="4" fill="#FFFFFF" />
      {/* Eyes */}
      <rect x="6" y="6" width="1" height="2" fill="#111111" />
      <rect x="9" y="6" width="1" height="2" fill="#111111" />
      {/* Mist bar */}
      <rect x="5" y="11" width="6" height="1" fill="#111111" />
      <rect x="6" y="13" width="4" height="1" fill="#78756C" />
    </svg>
  );
}

/** Sticker 1 (Top-left): Sky-blue 8-bit puffy pixel cloud buddy */
export function StickerFogCloud(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      aria-hidden="true"
      {...props}
    >
      {/* Frame & sky backdrop */}
      <rect x="0" y="0" width="16" height="16" fill="#111111" />
      <rect x="1" y="1" width="14" height="14" fill="#59C8F5" />
      <rect x="2" y="2" width="12" height="1" fill="#9AE3FF" />
      {/* Puffy asymmetric cloud outline */}
      <rect x="7" y="4" width="4" height="1" fill="#111111" />
      <rect x="6" y="5" width="1" height="1" fill="#111111" />
      <rect x="11" y="5" width="1" height="1" fill="#111111" />
      <rect x="4" y="6" width="2" height="1" fill="#111111" />
      <rect x="12" y="6" width="1" height="2" fill="#111111" />
      <rect x="3" y="7" width="1" height="1" fill="#111111" />
      <rect x="2" y="8" width="1" height="3" fill="#111111" />
      <rect x="13" y="8" width="1" height="3" fill="#111111" />
      <rect x="3" y="11" width="10" height="1" fill="#111111" />
      {/* Fluffy white cloud interior */}
      <rect x="7" y="5" width="4" height="1" fill="#FFFFFF" />
      <rect x="6" y="6" width="6" height="1" fill="#FFFFFF" />
      <rect x="4" y="7" width="8" height="1" fill="#FFFFFF" />
      <rect x="3" y="8" width="10" height="2" fill="#FFFFFF" />
      {/* Soft misty cloud underside */}
      <rect x="3" y="10" width="10" height="1" fill="#D8F3FF" />
      {/* Cute pixel eyes & cheeks */}
      <rect x="6" y="8" width="1" height="1" fill="#111111" />
      <rect x="9" y="8" width="1" height="1" fill="#111111" />
      <rect x="5" y="9" width="1" height="1" fill="#FF78A4" />
      <rect x="10" y="9" width="1" height="1" fill="#FF78A4" />
    </svg>
  );
}

/** Sticker 2 (Bottom-left): Lavender pixel Sisyphus pushing a tiny pixel boulder */
export function StickerSisyphus(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      aria-hidden="true"
      {...props}
    >
      <rect x="0" y="0" width="16" height="16" fill="#111111" />
      <rect x="1" y="1" width="14" height="14" fill="#C4A5FF" />
      {/* Slope */}
      <rect x="2" y="13" width="12" height="1" fill="#111111" />
      <rect x="5" y="12" width="9" height="1" fill="#111111" />
      <rect x="8" y="11" width="6" height="1" fill="#111111" />
      <rect x="11" y="10" width="3" height="1" fill="#111111" />
      {/* Boulder */}
      <rect x="9" y="4" width="3" height="1" fill="#111111" />
      <rect x="8" y="5" width="1" height="4" fill="#111111" />
      <rect x="12" y="5" width="1" height="4" fill="#111111" />
      <rect x="9" y="9" width="3" height="1" fill="#111111" />
      <rect x="9" y="5" width="3" height="4" fill="#E8E4D9" />
      <rect x="9" y="5" width="1" height="2" fill="#FFFFFF" />
      <rect x="11" y="7" width="1" height="2" fill="#B5AFA2" />
      {/* Tiny pixel climber pushing */}
      <rect x="4" y="6" width="2" height="2" fill="#111111" />
      <rect x="5" y="8" width="2" height="2" fill="#111111" />
      <rect x="7" y="7" width="1" height="1" fill="#111111" />
      <rect x="4" y="10" width="1" height="2" fill="#111111" />
      <rect x="6" y="10" width="1" height="2" fill="#111111" />
    </svg>
  );
}

/** Sticker 3 (Bottom-right): Warm amber pixel terminal spark */
export function StickerTerminalSpark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      aria-hidden="true"
      {...props}
    >
      <rect x="0" y="0" width="16" height="16" fill="#111111" />
      <rect x="1" y="1" width="14" height="14" fill="#FF9E5E" />
      <rect x="2" y="2" width="12" height="12" fill="#1E1E1E" />
      {/* Pixel >_ prompt */}
      <rect x="4" y="5" width="1" height="1" fill="#FFD633" />
      <rect x="5" y="6" width="1" height="1" fill="#FFD633" />
      <rect x="6" y="7" width="1" height="1" fill="#FFD633" />
      <rect x="5" y="8" width="1" height="1" fill="#FFD633" />
      <rect x="4" y="9" width="1" height="1" fill="#FFD633" />
      <rect x="8" y="9" width="4" height="1" fill="#FF78A4" />
      {/* Tiny spark dot */}
      <rect x="11" y="4" width="1" height="1" fill="#59C8F5" />
    </svg>
  );
}

/** Compact 14x14 pixel avatars for the 4 channel messages */
export function PixelAvatarBot(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 14 14" shapeRendering="crispEdges" aria-hidden="true" {...props}>
      <rect x="0" y="0" width="14" height="14" fill="#111111" />
      <rect x="1" y="1" width="12" height="12" fill="#FFD633" />
      <rect x="6" y="2" width="2" height="1" fill="#111111" />
      <rect x="3" y="4" width="8" height="7" fill="#111111" />
      <rect x="4" y="5" width="6" height="5" fill="#FFFDF5" />
      <rect x="5" y="6" width="1" height="2" fill="#111111" />
      <rect x="8" y="6" width="1" height="2" fill="#111111" />
      <rect x="5" y="9" width="4" height="1" fill="#FF78A4" />
    </svg>
  );
}

export function PixelAvatarWeb(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 14 14" shapeRendering="crispEdges" aria-hidden="true" {...props}>
      <rect x="0" y="0" width="14" height="14" fill="#111111" />
      <rect x="1" y="1" width="12" height="12" fill="#FF78A4" />
      <rect x="3" y="3" width="8" height="8" fill="#111111" />
      <rect x="4" y="4" width="6" height="2" fill="#FFD633" />
      <rect x="4" y="7" width="6" height="3" fill="#FFFDF5" />
      <rect x="5" y="8" width="2" height="1" fill="#111111" />
    </svg>
  );
}

export function PixelAvatarSystem(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 14 14" shapeRendering="crispEdges" aria-hidden="true" {...props}>
      <rect x="0" y="0" width="14" height="14" fill="#111111" />
      <rect x="1" y="1" width="12" height="12" fill="#59C8F5" />
      <rect x="3" y="3" width="3" height="3" fill="#111111" />
      <rect x="8" y="3" width="3" height="3" fill="#111111" />
      <rect x="3" y="8" width="3" height="3" fill="#111111" />
      <rect x="8" y="8" width="3" height="3" fill="#111111" />
      <rect x="4" y="4" width="1" height="1" fill="#FFFDF5" />
      <rect x="9" y="9" width="1" height="1" fill="#FFD633" />
      <rect x="6" y="4" width="2" height="1" fill="#111111" />
      <rect x="4" y="6" width="1" height="2" fill="#111111" />
      <rect x="6" y="9" width="2" height="1" fill="#111111" />
    </svg>
  );
}

export function PixelAvatarWh1isper(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 14 14" shapeRendering="crispEdges" aria-hidden="true" {...props}>
      <rect x="0" y="0" width="14" height="14" fill="#111111" />
      <rect x="1" y="1" width="12" height="12" fill="#111111" />
      <rect x="2" y="2" width="10" height="10" fill="#FFFBF2" />
      {/* Crisp pixel W */}
      <rect x="3" y="4" width="1" height="6" fill="#111111" />
      <rect x="10" y="4" width="1" height="6" fill="#111111" />
      <rect x="4" y="9" width="1" height="1" fill="#111111" />
      <rect x="9" y="9" width="1" height="1" fill="#111111" />
      <rect x="5" y="7" width="1" height="2" fill="#111111" />
      <rect x="8" y="7" width="1" height="2" fill="#111111" />
      <rect x="6" y="6" width="2" height="2" fill="#FF78A4" />
    </svg>
  );
}

export function MailIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      {...props}
    >
      <rect x="2.5" y="4.5" width="15" height="11" />
      <path d="M3 5.5 10 11l7-5.5" />
    </svg>
  );
}

export function CopyIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      {...props}
    >
      <rect x="7" y="7" width="9.5" height="9.5" />
      <path d="M13 7V3.5H3.5V13H7" />
    </svg>
  );
}

export function CheckIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      {...props}
    >
      <path d="m4.5 10.5 3.5 3.5 7.5-8" />
    </svg>
  );
}

export function GitHubIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
      />
    </svg>
  );
}

export function ArrowRightIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      {...props}
    >
      <path d="M4.5 10h10.5" />
      <path d="m10.5 5 5 5-5 5" />
    </svg>
  );
}
