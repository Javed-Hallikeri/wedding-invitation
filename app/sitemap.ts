import type { MetadataRoute } from "next";
import { wedding } from "@/data/wedding";
export default function sitemap(): MetadataRoute.Sitemap { return [{ url: wedding.siteUrl, lastModified: new Date() }]; }
