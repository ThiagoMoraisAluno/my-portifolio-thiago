import { PHASE_DEVELOPMENT_SERVER, PHASE_PRODUCTION_BUILD } from 'next/constants.js';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin();

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
};

export default async function config(phase) {
  const isDev = phase === PHASE_DEVELOPMENT_SERVER;
  if (!process.env.VELITE_STARTED && (isDev || phase === PHASE_PRODUCTION_BUILD)) {
    process.env.VELITE_STARTED = '1';
    if (isDev) process.env.VELITE_DEV = '1';
    const { build } = await import('velite');
    await build({ watch: isDev, clean: !isDev });
  }
  return withNextIntl(nextConfig);
}
