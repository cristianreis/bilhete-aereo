import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://bilhete-aereo.cristian-tunico80.chatgpt.site/sitemap.xml",
  };
}
