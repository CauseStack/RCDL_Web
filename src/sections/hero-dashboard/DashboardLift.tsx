import { useRef } from 'react';
import { useDashboardLift } from './use-dashboard-lift';

/**
 * Lifts the dashboard into place as it scrolls into view (see
 * use-dashboard-lift.ts). Renders only a hidden marker.
 */
export default function DashboardLift() {
  const ref = useRef<HTMLSpanElement>(null);
  useDashboardLift(ref);
  return <span ref={ref} hidden data-motion-anchor="" />;
}
