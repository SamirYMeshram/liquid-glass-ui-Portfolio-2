'use client';

import { CSSProperties, ReactNode, useEffect, useId, useMemo, useState } from 'react';
import { buildLiquidMaps, type GlassOptions, type SurfaceProfile } from '@/lib/liquidGlass';

type LiquidGlassProps = {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  profile?: SurfaceProfile;
  variant?: 'panel' | 'dock' | 'chip' | 'card' | 'hero';
  radius?: number;
  bezel?: number;
  thickness?: number;
  blur?: number;
  specularOpacity?: number;
  specularSaturation?: number;
  progressiveBlur?: number;
  scaleRatio?: number;
  widthHint?: number;
  heightHint?: number;
};


export function LiquidGlass({
  children,
  className = '',
  style,
  variant = 'panel',
  profile = 'convexSquircle',
  radius,
  bezel,
  thickness,
  blur = 8,
  specularOpacity = 0.42,
  specularSaturation = 1.4,
  progressiveBlur = 0.9,
  scaleRatio = 1,
  widthHint = 420,
  heightHint = 220
}: LiquidGlassProps) {
  const reactId = useId();
  const filterId = useMemo(() => `liquid-filter-${reactId.replace(/[^a-zA-Z0-9_-]/g, '')}`, [reactId]);
  const [maps, setMaps] = useState<null | { displacementMap: string; specularMap: string; scale: number }>(null);
  const computed = useMemo(() => {
    const presets: Record<string, Partial<GlassOptions>> = {
      hero: { radius: 52, bezel: 38, thickness: 30, scaleRatio: 1.05, blur: 10 },
      panel: { radius: 34, bezel: 28, thickness: 22, scaleRatio: 1.0, blur: 8 },
      card: { radius: 32, bezel: 24, thickness: 20, scaleRatio: 0.95, blur: 7 },
      dock: { radius: 999, bezel: 32, thickness: 24, scaleRatio: 1.05, blur: 10 },
      chip: { radius: 999, bezel: 18, thickness: 14, scaleRatio: 0.85, blur: 6 }
    };

    const base = presets[variant];
    return {
      width: widthHint,
      height: heightHint,
      radius: radius ?? base.radius ?? 34,
      bezel: bezel ?? base.bezel ?? 24,
      thickness: thickness ?? base.thickness ?? 20,
      profile,
      blur,
      specularOpacity,
      specularSaturation,
      progressiveBlur,
      scaleRatio: scaleRatio ?? base.scaleRatio ?? 1
    } satisfies GlassOptions;
  }, [variant, profile, radius, bezel, thickness, blur, specularOpacity, specularSaturation, progressiveBlur, scaleRatio, widthHint, heightHint]);

  useEffect(() => {
    setMaps(buildLiquidMaps(computed));
  }, [computed]);

  const effectiveBlur = Math.max(3, Math.round(blur * 0.58));

  const combinedStyle: CSSProperties = {
    ...style,
    '--liquid-radius': `${computed.radius}px`,
    '--liquid-blur': `${blur}px`,
    '--liquid-scale': `${maps?.scale ?? 18}`,
    borderRadius: `${computed.radius}px`
  } as CSSProperties;

  return (
    <>
      {maps ? (
        <svg className="liquid-filter-bank" aria-hidden="true" focusable="false">
          <filter id={filterId} x="-8%" y="-8%" width="116%" height="116%" colorInterpolationFilters="sRGB">
            <feGaussianBlur in="SourceGraphic" stdDeviation="0.42" result="soft_backdrop" />
            <feImage href={maps.displacementMap} x="0" y="0" width="100%" height="100%" result="displacement_map" preserveAspectRatio="none" />
            <feDisplacementMap
              in="soft_backdrop"
              in2="displacement_map"
              scale={maps.scale}
              xChannelSelector="R"
              yChannelSelector="G"
              result="refracted"
            />
            <feColorMatrix in="refracted" type="saturate" values="1.32" result="saturated" />
            <feTurbulence type="fractalNoise" baseFrequency="0.018 0.032" numOctaves="2" seed="8" result="noise" />
            <feDisplacementMap in="saturated" in2="noise" scale="1.6" xChannelSelector="R" yChannelSelector="G" result="microRipple" />
            <feImage href={maps.specularMap} x="0" y="0" width="100%" height="100%" result="specular_map" preserveAspectRatio="none" />
            <feBlend in="microRipple" in2="specular_map" mode="screen" />
          </filter>
        </svg>
      ) : null}
      <div
        className={`liquid-glass liquid-glass--${variant} ${className}`.trim()}
        style={{
          ...combinedStyle,
          backdropFilter: `url(#${filterId}) blur(${effectiveBlur}px) saturate(1.42) contrast(1.04) brightness(1.05)`,
          WebkitBackdropFilter: `url(#${filterId}) blur(${effectiveBlur}px) saturate(1.42) contrast(1.04) brightness(1.05)`
        }}
      >
        <div className="liquid-glass__specular" />
        <div className="liquid-glass__border" />
        <div className="liquid-glass__content">{children}</div>
      </div>
    </>
  );
}
