export default () => ({
  nodeEnv: process.env.NODE_ENV ?? 'development',
  port: parseInt(process.env.PORT ?? '3000', 10),
  apiPrefix: process.env.API_PREFIX ?? 'api',
  http: {
    timeout: parseInt(process.env.HTTP_TIMEOUT ?? '5000', 10),
    maxRedirects: parseInt(process.env.HTTP_MAX_REDIRECTS ?? '5', 10),
  },
});
