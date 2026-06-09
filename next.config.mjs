/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Le navigateur charge les Google Fonts via <link> (voir app/layout.tsx).
  // On désactive l'optimisation au build pour ne pas dépendre du réseau lors du build.
  optimizeFonts: false,
};

export default nextConfig;
