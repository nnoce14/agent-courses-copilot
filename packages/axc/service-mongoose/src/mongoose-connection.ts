import type { DataStorePing } from '@axc/persistence';
import mongoose, { type Connection } from 'mongoose';

export interface MongooseConnectionOptions {
	readonly uri: string;
}

class MongooseDataStorePing implements DataStorePing {
	public constructor(private readonly connection: Connection) {}

	public async ping(): Promise<boolean> {
		if (!this.connection.db) {
			return false;
		}
		const result = await this.connection.db.admin().ping();
		return result['ok'] === 1;
	}
}

/**
 * Creates a Mongoose connection and its `DataStorePing` adapter. The
 * composition root (`apps/api`) owns the connection lifecycle and passes the
 * returned ping port down to application-services when a readiness use case
 * is added.
 */
export async function createMongooseConnection(options: MongooseConnectionOptions): Promise<{ connection: Connection; ping: DataStorePing }> {
	const connection = await mongoose.createConnection(options.uri).asPromise();
	return { connection, ping: new MongooseDataStorePing(connection) };
}
