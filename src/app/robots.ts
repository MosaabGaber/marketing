import type { MetadataRoute } from "next";
import { site } from "@/content/site";

// مفتوح لكل محركات البحث والـ AI (GPTBot و ClaudeBot و PerplexityBot وغيرهم).
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
