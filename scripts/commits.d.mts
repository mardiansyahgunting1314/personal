/** Types for the pure helpers of scripts/commits.mjs, so the unit tests can import them. */
export const SINCE: string;
export function countPushed(events: unknown[]): number;
export function nextLink(header: string | null | undefined): string | null;
export function dayBefore(date: string): string;
