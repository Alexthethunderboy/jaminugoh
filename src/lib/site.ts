const host = process.env.VERCEL_PROJECT_PRODUCTION_URL || 'jaminugoh.vercel.app';

/** Vercel switches the host to the custom domain once one is added. */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || `https://${host}`;
