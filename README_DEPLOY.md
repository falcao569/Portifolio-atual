## Deploy suggestions and optimizations

- Use Vercel or Netlify for automatic deploys from GitHub.
- Enable Brotli/Gzip on CDN and set proper cache headers for /assets.
- For large 3D assets, host them on an object storage (S3) and stream or use low-res LOD placeholders.
- Use `vite build` to generate optimized bundles. Consider `esbuild` options if needed.
- Add `robots.txt` and `sitemap.xml` for SEO.
