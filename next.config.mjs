/** @type {import('next').NextConfig} */
const remoteHostname = (() => {
  try {
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
      // Avoid throwing from new URL(undefined)
      if (process.env.NODE_ENV === 'development') {
        // eslint-disable-next-line no-console
        console.warn('[next.config.mjs] NEXT_PUBLIC_SUPABASE_URL is not set. Remote image hostname will be omitted.');
      }
      return undefined;
    }
    // This becomes "[your-project-id].supabase.co"
    return new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).hostname;
  } catch (err) {
    if (process.env.NODE_ENV === 'development') {
      // eslint-disable-next-line no-console
      console.warn('[next.config.mjs] Failed to parse NEXT_PUBLIC_SUPABASE_URL:', err.message);
    }
    return undefined;
  }
})();

const nextConfig = {
  images: {
    remotePatterns: remoteHostname
      ? [
          {
            protocol: 'https',
            hostname: remoteHostname,
            pathname: '**',
          },
        ]
      : [],
  },
};

export default nextConfig;