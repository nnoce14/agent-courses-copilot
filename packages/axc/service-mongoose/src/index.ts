/**
 * MongoDB/Mongoose adapter — extension point.
 *
 * `apps/api` (the composition root) is the only place allowed to construct
 * `createMongooseConnection` and inject the resulting `DataStorePing`
 * implementation into application-services. Domain, application-services,
 * and REST packages must never import mongoose directly.
 *
 * Local development uses `mongodb-memory-server-core` (chosen because it
 * avoids native build scripts, which are blocked by this workspace's pnpm
 * policy) so contributors don't need a real MongoDB instance running.
 */

export { createInMemoryCourseRepository } from './courses/in-memory-course.repository.ts';
export type { MongooseConnectionOptions } from './mongoose-connection.ts';
export { createMongooseConnection } from './mongoose-connection.ts';
