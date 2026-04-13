import { defineMiddleware } from 'astro:middleware';

// Routes that require authentication
const PROTECTED_PREFIXES = ['/admin', '/dashboard'];

export const onRequest = defineMiddleware((context, next) => {
  const { pathname } = context.url;

  // Check if route requires auth
  const isProtected = PROTECTED_PREFIXES.some((prefix) =>
    pathname === prefix || pathname.startsWith(prefix + '/')
  );

  if (!isProtected) {
    return next();
  }

  // Check for session cookie (better-auth sets these)
  const cookieHeader = context.request.headers.get('cookie') ?? '';
  const hasSession =
    cookieHeader.includes('studio.session_token=') ||
    cookieHeader.includes('better-auth.session_token=');

  if (!hasSession) {
    const loginUrl = new URL('/login', context.url.origin);
    loginUrl.searchParams.set('next', pathname);
    return context.redirect(loginUrl.toString(), 302);
  }

  return next();
});
