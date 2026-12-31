/** @type {import('next').NextConfig} */
// Server rendering + ISR on Vercel: product pages generate on demand and
// cache, instead of statically exporting 3,002 pages (294MB) per deploy.
export default { trailingSlash: true, images: { unoptimized: true } };
