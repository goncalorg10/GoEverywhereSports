import type { Core } from '@strapi/strapi';

const config = ({ env }: Core.Config.Shared.ConfigParams): Core.Config.Plugin => ({
  'users-permissions': {
    config: {
      providers: {
        google: {
          enabled: true,
          key: env('GOOGLE_CLIENT_ID', ''),
          secret: env('GOOGLE_CLIENT_SECRET', ''),
          callback: `${env('BACKEND_URL', 'http://localhost:1337')}/api/connect/google/callback`,
          scope: ['email', 'profile'],
          redirectUri: env('BO_GOOGLE_REDIRECT', 'http://localhost:5174/auth/google/callback'),
        },
      },
    },
  },
});

export default config;
