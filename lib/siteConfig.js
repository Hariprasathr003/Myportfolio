const port = process.env.PORT ?? '3001'

export const SITE_URL =
  process.env.SITE_URL ??
  (process.env.NODE_ENV === 'production'
    ? 'https://hariprasath12-portfolio.vercel.app'
    : `http://localhost:${port}`)
