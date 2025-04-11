/** @type {import('next').NextConfig} */
import withPWA from 'next-pwa'

const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    domains: ['xqdegjaizdstbpzkvvlt.supabase.co'], // 👈 tu dominio de Supabase
  },
}

export default withPWA({
  dest: 'public',
  register: true,
  skipWaiting: true,
})(nextConfig)
