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
      // Student laptop redirects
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
      // Gaming laptop redirects
      {
        source: '/best-gaming-laptop',
        destination: '/laptops-for-gaming',
        permanent: true,
      },
      {
        source: '/good-gaming-laptops',
        destination: '/laptops-for-gaming',
        permanent: true,
      },
      {
        source: '/best-gaming-notebook',
        destination: '/laptops-for-gaming',
        permanent: true,
      },
      {
        source: '/gaming-computer-laptop',
        destination: '/laptops-for-gaming',
        permanent: true,
      },
      {
        source: '/laptop-for-gaming',
        destination: '/laptops-for-gaming',
        permanent: true,
      },
      {
        source: '/gaming-laptop-deals',
        destination: '/laptops-for-gaming',
        permanent: true,
      },
      // Business laptop redirects
      {
        source: '/best-business-laptop',
        destination: '/laptops-for-business',
        permanent: true,
      },
      {
        source: '/best-laptop-for-business',
        destination: '/laptops-for-business',
        permanent: true,
      },
      {
        source: '/good-business-laptop',
        destination: '/laptops-for-business',
        permanent: true,
      },
      {
        source: '/best-work-laptop',
        destination: '/laptops-for-business',
        permanent: true,
      },
      {
        source: '/work-laptop',
        destination: '/laptops-for-business',
        permanent: true,
      },
      {
        source: '/laptop-for-remote-work',
        destination: '/laptops-for-business',
        permanent: true,
      },
      {
        source: '/best-enterprise-laptops',
        destination: '/laptops-for-business',
        permanent: true,
      },
      {
        source: '/best-corporate-laptops',
        destination: '/laptops-for-business',
        permanent: true,
      },
      // Budget laptop redirects
      {
        source: '/best-budget-laptop',
        destination: '/budget-laptops',
        permanent: true,
      },
      {
        source: '/best-affordable-laptops',
        destination: '/budget-laptops',
        permanent: true,
      },
      {
        source: '/good-budget-laptops',
        destination: '/budget-laptops',
        permanent: true,
      },
      {
        source: '/cheap-laptop-computers',
        destination: '/budget-laptops',
        permanent: true,
      },
      {
        source: '/cheap-notebook-laptop',
        destination: '/budget-laptops',
        permanent: true,
      },
      {
        source: '/best-bargain-laptops',
        destination: '/budget-laptops',
        permanent: true,
      },
      {
        source: '/best-economical-laptop',
        destination: '/budget-laptops',
        permanent: true,
      },
    ]
  },
}

export default nextConfig
