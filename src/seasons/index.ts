import winter from './winter';
import type { Season, SeasonMonth } from './types';

export const SEASONS: readonly Season[] = [winter];

export function getActiveSeason(month = new Date().getMonth()): Season | null {
  return SEASONS.find((season) => season.months.includes(month as SeasonMonth)) ?? null;
}

export function getSeasonById(id: string): Season | null {
  return SEASONS.find((season) => season.id === id) ?? null;
}
