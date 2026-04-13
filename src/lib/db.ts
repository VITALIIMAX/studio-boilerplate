import { createClient } from '@libsql/client';
import { drizzle } from 'drizzle-orm/libsql';
import * as schema from '../../drizzle/schema';

const TURSO_DATABASE_URL = import.meta.env.TURSO_DATABASE_URL as string | undefined;
const TURSO_AUTH_TOKEN = import.meta.env.TURSO_AUTH_TOKEN as string | undefined;

if (!TURSO_DATABASE_URL) {
  throw new Error('TURSO_DATABASE_URL is not set');
}

const client = createClient({
  url: TURSO_DATABASE_URL,
  authToken: TURSO_AUTH_TOKEN,
});

export const db = drizzle(client, { schema });
export { schema };
