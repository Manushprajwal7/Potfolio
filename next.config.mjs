/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/achivements",
        destination: "/achievements",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
