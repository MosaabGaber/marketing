import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  // حدّث التاريخ لما المحتوى يتغير فعلاً
  return [{ url: site.url, lastModified: "2026-12-30" }];
}
