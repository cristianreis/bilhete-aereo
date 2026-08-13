import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{
    url: "https://bilhete-aereo.cristian-tunico80.chatgpt.site",
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 1,
  }];
}
