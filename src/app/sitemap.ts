import type { MetadataRoute } from "next";

const SITE_URL = "https://bytelearn17.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return [`${SITE_URL}/`, `${SITE_URL}/sign-in`, `${SITE_URL}/sign-up`].map((url) => ({ url }));
}
