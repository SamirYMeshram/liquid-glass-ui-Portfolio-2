import { ReactNode } from 'react';
import { LiquidGlass } from '@/components/liquid/LiquidGlass';

export function Badge({ children }: { children: ReactNode }) {
  return (
    <LiquidGlass variant="chip" className="badge-chip" widthHint={160} heightHint={46} blur={5} specularOpacity={0.34}>
      {children}
    </LiquidGlass>
  );
}
