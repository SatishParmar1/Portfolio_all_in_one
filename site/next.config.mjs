import { fileURLToPath } from 'node:url'

export default {
  output: 'export',
  allowedDevOrigins: ['127.0.0.1', '192.168.*.*', '10.*.*.*'],
  outputFileTracingRoot: fileURLToPath(new URL('.', import.meta.url)),
  images: { unoptimized: true },
  trailingSlash: true,
}
