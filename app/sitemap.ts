import type { MetadataRoute } from "next";
import { getWorks } from "@/lib/data";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = (
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ).replace(/\/$/, "");

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/tentang`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/karya`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/galeri`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/kontak`, changeFrequency: "yearly", priority: 0.7 },
  ];

  try {
    const works = await getWorks();
    return [
      ...staticRoutes,
      ...works.map((work) => ({
        url: `${base}/karya/${work.slug}`,
        lastModified: work.updated_at,
        changeFrequency: "yearly" as const,
        priority: 0.6,
      })),
    ];
  } catch (error) {
    console.error("sitemap data unavailable", error);
    return staticRoutes;
  }
}
