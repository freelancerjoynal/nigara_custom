import type { MetadataRoute } from "next";
import { en } from "@/content";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: en.site.name,
    short_name: en.site.shortName,
    description: en.meta.manifestDescription,
    start_url: "/",
    display: "standalone",
    background_color: "#04121f",
    theme_color: "#04121f",
    lang: "en",
  };
}
