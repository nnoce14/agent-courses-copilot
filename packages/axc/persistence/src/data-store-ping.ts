/**
 * Storage-agnostic port for verifying connectivity to the backing data store.
 * Implemented by `@axc/service-mongoose` and injected by the composition
 * root. Not yet wired into `GET /health`; reserved for a future readiness
 * probe.
 */
export interface DataStorePing {
	ping(): Promise<boolean>;
}
