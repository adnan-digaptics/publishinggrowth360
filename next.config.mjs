const basePath = process.env.PAGES_BASE_PATH || '';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  basePath,
  images: {
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    NEXT_PUBLIC_LEAD_FORM_ENDPOINT: process.env.NEXT_PUBLIC_LEAD_FORM_ENDPOINT || '',
  },
};

export default nextConfig;
