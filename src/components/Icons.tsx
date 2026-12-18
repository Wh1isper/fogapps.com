import type { SVGProps } from 'react';

/** 16x16 mint-framed puffy pixel fog cloud emblem for the header */
export function PixelFogEmblem(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      aria-hidden="true"
      {...props}
    >
      <rect x="0" y="0" width="16" height="16" fill="#111111" />
      <rect x="1" y="1" width="14" height="14" fill="#6EE7B7" />
      <rect x="2" y="2" width="12" height="1" fill="#A7F3D0" />
      {/* Asymmetric puffy cloud outline */}
      <rect x="7" y="4" width="4" height="1" fill="#111111" />
      <rect x="6" y="5" width="1" height="1" fill="#111111" />
      <rect x="11" y="5" width="1" height="1" fill="#111111" />
      <rect x="4" y="6" width="2" height="1" fill="#111111" />
      <rect x="12" y="6" width="1" height="2" fill="#111111" />
      <rect x="3" y="7" width="1" height="1" fill="#111111" />
      <rect x="2" y="8" width="1" height="3" fill="#111111" />
      <rect x="13" y="8" width="1" height="3" fill="#111111" />
      <rect x="3" y="11" width="10" height="1" fill="#111111" />
      {/* Cloud interior */}
      <rect x="7" y="5" width="4" height="1" fill="#FFFFFF" />
      <rect x="6" y="6" width="6" height="1" fill="#FFFFFF" />
      <rect x="4" y="7" width="8" height="1" fill="#FFFFFF" />
      <rect x="3" y="8" width="10" height="2" fill="#FFFFFF" />
      <rect x="3" y="10" width="10" height="1" fill="#E2F8F0" />
      {/* Pixel eyes */}
      <rect x="6" y="8" width="1" height="1" fill="#111111" />
      <rect x="9" y="8" width="1" height="1" fill="#111111" />
    </svg>
  );
}

/** Pixel Stamp Scene 1 (24x16): Puffy fog cloud drifting over misty sage hills */
export function StampSceneFog(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 16"
      shapeRendering="crispEdges"
      aria-hidden="true"
      {...props}
    >
      {/* Cool mint-sky backdrop */}
      <rect x="0" y="0" width="24" height="16" fill="#DCFCE7" />
      <rect x="0" y="0" width="24" height="6" fill="#E0F2FE" />
      {/* Tiny pixel sun dot */}
      <rect x="19" y="2" width="2" height="2" fill="#FFB067" />
      {/* Distant mist hills */}
      <rect x="0" y="13" width="24" height="3" fill="#6EE7B7" />
      <rect x="2" y="12" width="7" height="1" fill="#6EE7B7" />
      <rect x="14" y="12" width="8" height="1" fill="#6EE7B7" />
      <rect x="0" y="14" width="24" height="2" fill="#34D399" />
      {/* Mist wisps */}
      <rect x="2" y="11" width="5" height="1" fill="#FFFFFF" />
      <rect x="16" y="11" width="6" height="1" fill="#FFFFFF" />
      {/* Centerpiece puffy pixel cloud */}
      <rect x="10" y="3" width="5" height="1" fill="#111111" />
      <rect x="9" y="4" width="1" height="1" fill="#111111" />
      <rect x="15" y="4" width="1" height="1" fill="#111111" />
      <rect x="7" y="5" width="2" height="1" fill="#111111" />
      <rect x="16" y="5" width="1" height="2" fill="#111111" />
      <rect x="6" y="6" width="1" height="1" fill="#111111" />
      <rect x="5" y="7" width="1" height="3" fill="#111111" />
      <rect x="17" y="7" width="1" height="3" fill="#111111" />
      <rect x="6" y="10" width="11" height="1" fill="#111111" />
      {/* Fluffy white body */}
      <rect x="10" y="4" width="5" height="1" fill="#FFFFFF" />
      <rect x="9" y="5" width="7" height="1" fill="#FFFFFF" />
      <rect x="7" y="6" width="9" height="1" fill="#FFFFFF" />
      <rect x="6" y="7" width="11" height="2" fill="#FFFFFF" />
      <rect x="6" y="9" width="11" height="1" fill="#DFF7EE" />
      {/* Cute pixel face */}
      <rect x="9" y="7" width="1" height="1" fill="#111111" />
      <rect x="13" y="7" width="1" height="1" fill="#111111" />
      <rect x="8" y="8" width="1" height="1" fill="#FFB067" />
      <rect x="14" y="8" width="1" height="1" fill="#FFB067" />
      <rect x="11" y="8" width="1" height="1" fill="#111111" />
    </svg>
  );
}

/** Pixel Stamp Scene 2 (24x16): Sisyphus pushing a pixel boulder up a lavender hill */
export function StampSceneSisyphus(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 16"
      shapeRendering="crispEdges"
      aria-hidden="true"
      {...props}
    >
      {/* Soft lavender sky */}
      <rect x="0" y="0" width="24" height="16" fill="#EDE9FE" />
      <rect x="0" y="0" width="24" height="5" fill="#DDD6FE" />
      {/* Tiny pixel stars */}
      <rect x="3" y="2" width="1" height="1" fill="#FFFFFF" />
      <rect x="8" y="3" width="1" height="1" fill="#FFFFFF" />
      <rect x="20" y="2" width="1" height="1" fill="#FFFFFF" />
      {/* Stepped pixel mountain slope */}
      <rect x="0" y="15" width="24" height="1" fill="#111111" />
      <rect x="4" y="14" width="20" height="1" fill="#111111" />
      <rect x="8" y="13" width="16" height="1" fill="#111111" />
      <rect x="12" y="12" width="12" height="1" fill="#111111" />
      <rect x="16" y="11" width="8" height="1" fill="#111111" />
      <rect x="20" y="10" width="4" height="1" fill="#111111" />
      {/* Slope inner shading */}
      <rect x="6" y="15" width="18" height="1" fill="#7C6AA6" />
      <rect x="10" y="14" width="14" height="1" fill="#7C6AA6" />
      <rect x="14" y="13" width="10" height="1" fill="#7C6AA6" />
      <rect x="18" y="12" width="6" height="1" fill="#7C6AA6" />
      {/* Pixel boulder */}
      <rect x="13" y="4" width="4" height="1" fill="#111111" />
      <rect x="12" y="5" width="1" height="5" fill="#111111" />
      <rect x="17" y="5" width="1" height="5" fill="#111111" />
      <rect x="13" y="10" width="4" height="1" fill="#111111" />
      <rect x="13" y="5" width="4" height="5" fill="#E5E7EB" />
      <rect x="13" y="5" width="2" height="2" fill="#FFFFFF" />
      <rect x="15" y="8" width="2" height="2" fill="#9CA3AF" />
      {/* Determined tiny pixel climber */}
      <rect x="7" y="6" width="2" height="2" fill="#111111" />
      <rect x="8" y="8" width="2" height="3" fill="#111111" />
      <rect x="10" y="8" width="2" height="1" fill="#111111" />
      <rect x="10" y="7" width="2" height="1" fill="#111111" />
      <rect x="7" y="11" width="1" height="2" fill="#111111" />
      <rect x="9" y="11" width="1" height="2" fill="#111111" />
      {/* Little happy spark above head */}
      <rect x="7" y="4" width="1" height="1" fill="#FFB067" />
    </svg>
  );
}

/** Pixel Stamp Scene 3 (24x16): Retro dev terminal with py / ts / rs color bars */
export function StampSceneTerminal(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 16"
      shapeRendering="crispEdges"
      aria-hidden="true"
      {...props}
    >
      {/* Deep charcoal terminal screen */}
      <rect x="0" y="0" width="24" height="16" fill="#181C20" />
      {/* Subtle top title strip */}
      <rect x="0" y="0" width="24" height="3" fill="#252B31" />
      <rect x="2" y="1" width="1" height="1" fill="#FFB067" />
      <rect x="4" y="1" width="1" height="1" fill="#6EE7B7" />
      <rect x="6" y="1" width="1" height="1" fill="#7DD3FC" />
      {/* Line 1: prompt + mint code bar (Python) */}
      <rect x="2" y="5" width="1" height="1" fill="#6EE7B7" />
      <rect x="3" y="6" width="1" height="1" fill="#6EE7B7" />
      <rect x="2" y="7" width="1" height="1" fill="#6EE7B7" />
      <rect x="6" y="6" width="7" height="1" fill="#6EE7B7" />
      <rect x="14" y="6" width="4" height="1" fill="#4B5563" />
      {/* Line 2: sky code bar (TypeScript) */}
      <rect x="6" y="9" width="5" height="1" fill="#7DD3FC" />
      <rect x="12" y="9" width="8" height="1" fill="#E5E7EB" />
      {/* Line 3: tangerine code bar (Rust) + blinking block cursor */}
      <rect x="6" y="12" width="6" height="1" fill="#FFB067" />
      <rect x="13" y="12" width="3" height="1" fill="#C4B5FD" />
      <rect x="17" y="11" width="2" height="2" fill="#6EE7B7" className="pixel-cursor" />
    </svg>
  );
}

/** Crisp 14x14 pixel cartridge icons for the 3 capability cards */
export function PixelCardAI(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 14 14" shapeRendering="crispEdges" aria-hidden="true" {...props}>
      <rect x="6" y="1" width="2" height="2" fill="#111111" />
      <rect x="2" y="3" width="10" height="8" fill="#111111" />
      <rect x="3" y="4" width="8" height="6" fill="#FFFFFF" />
      <rect x="4" y="5" width="2" height="2" fill="#111111" />
      <rect x="8" y="5" width="2" height="2" fill="#111111" />
      <rect x="5" y="8" width="4" height="1" fill="#111111" />
      <rect x="1" y="6" width="1" height="2" fill="#111111" />
      <rect x="12" y="6" width="1" height="2" fill="#111111" />
      <rect x="4" y="11" width="2" height="2" fill="#111111" />
      <rect x="8" y="11" width="2" height="2" fill="#111111" />
    </svg>
  );
}

export function PixelCardWeb(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 14 14" shapeRendering="crispEdges" aria-hidden="true" {...props}>
      <rect x="1" y="2" width="12" height="10" fill="#111111" />
      <rect x="2" y="3" width="10" height="2" fill="#FFFFFF" />
      <rect x="2" y="6" width="10" height="5" fill="#FFFFFF" />
      <rect x="3" y="3" width="1" height="1" fill="#111111" />
      <rect x="5" y="3" width="1" height="1" fill="#111111" />
      <rect x="3" y="7" width="4" height="3" fill="#111111" />
      <rect x="8" y="7" width="3" height="1" fill="#111111" />
      <rect x="8" y="9" width="2" height="1" fill="#111111" />
    </svg>
  );
}

export function PixelCardSystems(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 14 14" shapeRendering="crispEdges" aria-hidden="true" {...props}>
      <rect x="1" y="2" width="4" height="4" fill="#111111" />
      <rect x="2" y="3" width="2" height="2" fill="#FFFFFF" />
      <rect x="9" y="2" width="4" height="4" fill="#111111" />
      <rect x="10" y="3" width="2" height="2" fill="#FFFFFF" />
      <rect x="1" y="8" width="4" height="4" fill="#111111" />
      <rect x="2" y="9" width="2" height="2" fill="#FFFFFF" />
      <rect x="9" y="8" width="4" height="4" fill="#111111" />
      <rect x="10" y="9" width="2" height="2" fill="#FFFFFF" />
      <rect x="5" y="3" width="4" height="2" fill="#111111" />
      <rect x="2" y="6" width="2" height="2" fill="#111111" />
      <rect x="5" y="9" width="4" height="2" fill="#111111" />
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
