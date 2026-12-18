const host = process.env.NEXT_PUBLIC_SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl = host ? (host.startsWith("http") ? host : `https://${host}`) : null;
