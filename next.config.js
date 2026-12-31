/** @type {import("next").NextConfig} */

const { join: pathJoin, dirname: pathDirname } = require("path");
const fs = require("fs");

const isDev = process.env.NODE_ENV === "development";

// copy manually pdf worker from node_modules (bug nextjs 14.1.0)
const pdfjsDistPath = pathDirname(require.resolve("pdfjs-dist/package.json"));
const pdfWorker = pathJoin(pdfjsDistPath, "build", "pdf.worker.min.js");

const publicDir = "./public/dist/js/";
fs.mkdirSync(publicDir, { recursive: true });
fs.copyFileSync(pdfWorker, pathJoin(publicDir, "pdf.worker.min.js"));

// react-pdf loads these by URL, so they must be served from public/
for (const dir of ["cmaps", "standard_fonts"]) {
  fs.cpSync(pathJoin(pdfjsDistPath, dir), pathJoin("./public", dir), {
    recursive: true,
  });
}

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  {
    key: "Content-Security-Policy",
    value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'",
  },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

const nextConfig = {
  poweredByHeader: false,
  rewrites: async () => {
    return [
      {
        source: "/cv-file",
        destination: "/data/cv_muhammad_aryo_muzakki.pdf",
      },
    ];
  },
  headers: async () => [{ source: "/(.*)", headers: securityHeaders }],
  // next/image is not used, so keep its public endpoint disabled
  images: { unoptimized: true },
  eslint: { dirs: ["src"], ignoreDuringBuilds: true },
  typescript: { ignoreBuildErrors: true },
  compiler: {
    ...(isDev
      ? {}
      : {
          removeConsole: {
            exclude: ["error"],
          },
        }),
  },
  webpack: (config, options) => {
    // for react-pdf to work
    config.resolve.alias.canvas = false;

    return config;
  },
};

module.exports = nextConfig;
