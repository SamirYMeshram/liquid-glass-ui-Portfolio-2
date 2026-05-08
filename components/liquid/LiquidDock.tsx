'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navigation } from '@/data/site';
import { LiquidGlass } from './LiquidGlass';

export function LiquidDock() {
  const pathname = usePathname();

  return (
    <div className="liquid-dock-wrap">
      <LiquidGlass variant="dock" className="liquid-dock" widthHint={980} heightHint={86} profile="convexSquircle" blur={12}>
        <nav className="liquid-dock__nav" aria-label="Primary">
          {navigation.map((item) => {
            const active = pathname === item.href;
            return (
              <Link key={item.href} href={item.href} className={`liquid-dock__link ${active ? 'is-active' : ''}`}>
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </LiquidGlass>
    </div>
  );
}
