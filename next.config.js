const { PHASE_DEVELOPMENT_SERVER } = require("next/constants");

module.exports = (phase) => {
  const developing = phase === PHASE_DEVELOPMENT_SERVER;

  // The address of the backend. NEXT_PUBLIC_BACKEND_URL in .env, or in the settings of the host, replaces it.
  const standard = developing ? "http://localhost:4000" : "https://fazzpay-backend.vercel.app";
  const backend = (process.env.NEXT_PUBLIC_BACKEND_URL || standard).replace(/\/+$/, "");

  /** @type {import('next').NextConfig} */
  const nextConfig = {
    reactStrictMode: true,
    env: {
      // While developing, requests go to this website itself, which passes them on (see rewrites). Otherwise browsers
      // would block a backend that only allows the address of the live website.
      NEXT_PUBLIC_BACKEND_URL: developing ? "/backend" : backend,
      CLOUDINARY_LINK: "https://res.cloudinary.com/dd1uwz8eu/image/upload/v1666604839/Fazzpay/example_qx2pf0.png",
    },
    rewrites: async () => (developing ? [{ source: "/backend/:path*", destination: `${backend}/:path*` }] : []),
    images: {
      domains: ["res.cloudinary.com"],
    },
  };
  return nextConfig;
};
