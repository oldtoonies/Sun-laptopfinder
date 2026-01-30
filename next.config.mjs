/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      // Redirect all keyword variations to canonical URL
      {
        source: '/best-laptop-for-students',
        destination: '/laptops-for-students',
        permanent: true,
      },
      {
        source: '/good-laptops-for-students',
        destination: '/laptops-for-students',
        permanent: true,
      },
      {
        source: '/top-rated-laptops-for-students',
        destination: '/laptops-for-students',
        permanent: true,
      },
      {
        source: '/recommended-laptops-for-students',
        destination: '/laptops-for-students',
        permanent: true,
      },
      {
        source: '/great-laptops-for-students',
        destination: '/laptops-for-students',
        permanent: true,
      },
      {
        source: '/best-notebook-for-students',
        destination: '/laptops-for-students',
        permanent: true,
      },
      {
        source: '/laptops-for-college',
        destination: '/laptops-for-students',
        permanent: true,
      },
      {
        source: '/best-laptop-for-college',
        destination: '/laptops-for-students',
        permanent: true,
      },
      {
        source: '/best-laptop-for-college-students',
        destination: '/laptops-for-students',
        permanent: true,
      },
    ]
  },
}

export default nextConfig
