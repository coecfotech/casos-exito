import nextConfig from 'eslint-config-next';

export default [
  ...nextConfig,
  {
    rules: {
      // Allow <img> alongside next/image during migration
      '@next/next/no-img-element': 'warn',
    },
  },
];
