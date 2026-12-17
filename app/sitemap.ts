import type { MetadataRoute } from "next";
import { origin } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/privacidade", "/termos", "/suporte"].map((path) => ({ url: origin + path }));
}
