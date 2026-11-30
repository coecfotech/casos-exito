'use strict';

const isS3Enabled = !!process.env.AWS_BUCKET;

module.exports = ({ env }) => ({
  i18n: {
    enabled: true,
    config: {
      defaultLocale: 'es',
    },
  },
  upload: isS3Enabled
    ? {
        config: {
          provider: '@strapi/provider-upload-aws-s3',
          providerOptions: {
            s3Options: {
              region: env('AWS_REGION', 'us-east-1'),
              params: {
                Bucket: env('AWS_BUCKET'),
              },
            },
          },
          actionOptions: {
            upload: {},
            uploadStream: {},
            delete: {},
          },
        },
      }
    : {},
});
