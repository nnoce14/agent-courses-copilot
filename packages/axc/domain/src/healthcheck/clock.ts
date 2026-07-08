/**
 * Domain-level abstraction over "now". Injected so the Healthcheck aggregate
 * stays pure and deterministic in tests, instead of calling `Date.now()`
 * directly.
 */
export type Clock = () => Date;

export const systemClock: Clock = () => new Date();
