import type { ComponentType } from 'react';
import type { LucideIcon } from 'lucide-react';

export type SeasonMonth = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11;

export interface SeasonToggleLabel {
  ariaLabel: string;
  enabled: string;
  disabled: string;
}

export interface Season {
  id: string;
  months: readonly SeasonMonth[];
  toggleLabel: SeasonToggleLabel;
  icon: LucideIcon;
  Effect: ComponentType;
  requiresCanvas?: boolean;
}
