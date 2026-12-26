import { type ReactNode } from 'react';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  liftY?: number;
}

/**
 * Calm Material Design 3 elevation wrapper (subtle hover lift using standard M3 easing).
 */
export function TiltCard({
  children,
  className = '',
}: TiltCardProps) {
  return (
    <div className={`tilt-card-inner hover:-translate-y-1 ${className}`}>
      {children}
    </div>
  );
}
