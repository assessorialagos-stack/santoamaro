import type { MetadataRoute } from "next";
import { SITE_URL } from "./lib/contact";
import { REVISAO } from "./lib/site";

export default function robots(): MetadataRoute.Robots {
  // Links de preview (modo revisão) ficam fora do Google.
  if (REVISAO) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
