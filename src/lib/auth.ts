import { betterAuth } from 'better-auth';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { createClient } from '@libsql/client';
import { drizzle } from 'drizzle-orm/libsql';
import * as schema from '../../drizzle/schema';

const client = createClient({
  url: (import.meta.env.TURSO_DATABASE_URL as string | undefined) ?? 'file:local.db',
  authToken: import.meta.env.TURSO_AUTH_TOKEN as string | undefined,
});

const db = drizzle(client, { schema });

export const auth = betterAuth({
  baseURL: (import.meta.env.BETTER_AUTH_URL as string | undefined) ?? 'http://localhost:4321',
  secret: (import.meta.env.BETTER_AUTH_SECRET as string | undefined) ?? 'dev-secret-change-in-production',
  database: drizzleAdapter(db, {
    provider: 'sqlite',
    schema: {
      user: schema.users,
      session: schema.sessions,
    },
  }),
  emailAndPassword: {
    enabled: true,
  },
  session: {
    cookieCache: {
      enabled: true,
      maxAge: 60 * 60 * 24 * 7, // 7 days
    },
  },
  advanced: {
    cookiePrefix: 'studio',
    defaultCookieAttributes: {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
    },
  },
});

export type Auth = typeof auth;
